import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";

const attachmentSchema = z.object({
  campaignId: z.string().optional(),
  filename: z.string().min(1),
  storagePath: z.string().min(1),
  contentType: z.string().default("application/pdf"),
  fileSize: z.number().max(5 * 1024 * 1024), // 5MB limit per Resend guidelines
});

export async function GET(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.DASHBOARD_VIEW);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const { searchParams } = new URL(req.url);
    const campaignId = searchParams.get("campaignId");

    const where: any = {};
    if (campaignId) where.campaignId = campaignId;

    const attachments = await db.emailAttachment.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ attachments });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to fetch attachments" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.ATTACHMENTS_UPLOAD);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const body = await req.json();
    const parsed = attachmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid attachment metadata", details: parsed.error.issues }, { status: 400 });
    }

    const rec = await db.emailAttachment.create({
      data: {
        campaignId: parsed.data.campaignId || null,
        filename: parsed.data.filename,
        storagePath: parsed.data.storagePath,
        contentType: parsed.data.contentType,
        fileSize: parsed.data.fileSize,
        isPrivate: true,
      },
    });

    return NextResponse.json({ success: true, attachment: rec });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to register attachment" }, { status: 500 });
  }
}
