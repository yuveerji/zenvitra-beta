import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getEmailCampaigns } from "@/lib/mail-storage";
import { calculateCampaignStats } from "@/lib/mail-analytics";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";

const createCampaignSchema = z.object({
  name: z.string().min(1),
  templateId: z.string().optional(),
  subject: z.string().min(1),
  preheader: z.string().optional(),
  design: z.record(z.string(), z.any()).optional(),
  targetFilter: z.record(z.string(), z.any()).optional(),
  scheduledAt: z.string().datetime().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.DASHBOARD_VIEW);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const campaigns = await getEmailCampaigns();

    // Attach real-time computed delivery stats for each campaign
    const withStats = await Promise.all(
      campaigns.map(async (c) => {
        const deliveries = await db.emailDelivery.findMany({
          where: { campaignId: c.id },
        });
        const stats = calculateCampaignStats(
          deliveries.map((d) => ({
            id: d.id,
            recipient_email: d.recipientEmail,
            status: d.status as any,
            sent_at: d.sentAt?.toISOString(),
            delivered_at: d.deliveredAt?.toISOString(),
            opened_at: d.openedAt?.toISOString(),
            clicked_at: d.clickedAt?.toISOString(),
            created_at: d.createdAt.toISOString(),
          }))
        );
        return { ...c, stats, totalDeliveries: deliveries.length };
      })
    );

    return NextResponse.json({ campaigns: withStats });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to fetch campaigns" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.CAMPAIGNS_CREATE);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const body = await req.json();
    const parsed = createCampaignSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid campaign payload", details: parsed.error.issues }, { status: 400 });
    }

    const { name, templateId, subject, preheader, design, targetFilter, scheduledAt } = parsed.data;

    const campaign = await db.emailCampaign.create({
      data: {
        name,
        templateId: templateId || null,
        subject,
        preheader: preheader || null,
        design: design ? JSON.stringify(design) : null,
        targetFilter: targetFilter ? JSON.stringify(targetFilter) : null,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        status: scheduledAt ? "scheduled" : "draft",
        createdBy: auth.session.userId || null,
      },
    });

    return NextResponse.json({ success: true, campaign });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to create campaign" }, { status: 500 });
  }
}
