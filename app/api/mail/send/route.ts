import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { zenithEmailProvider } from "@/lib/resend";
import { renderZenithEmail, renderZenithEmailText } from "@/lib/email-renderer";
import { validatePersonalisation, getPersonalisedSubject } from "@/lib/personalisation";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";

const sendSchema = z.object({
  campaignId: z.string().optional(),
  recipient: z.object({
    name: z.string().min(1),
    first_name: z.string().optional(),
    email: z.string().email(),
    application_id: z.string().optional(),
    designation: z.string().optional(),
    department: z.string().optional(),
    committee: z.string().optional(),
    appointment_status: z.string().optional(),
    conference_name: z.string().optional(),
    appointment_url: z.string().optional(),
    certificate_url: z.string().optional(),
    benefits_url: z.string().optional(),
  }),
  subject: z.string().min(1).max(250),
  preheader: z.string().optional(),
  design: z.object({
    version: z.literal(1),
    background: z.string().default("#FFFFFF"),
    width: z.number().default(600),
    blocks: z.array(z.any()),
  }),
  attachmentIds: z.array(z.string()).max(5).default([]),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.CAMPAIGNS_SEND);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const body = await req.json();
    const parsed = sendSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid send request", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { campaignId, recipient, subject, preheader, design, attachmentIds } = parsed.data;
    const recipientEmail = recipient.email.toLowerCase().trim();

    // 1. Check suppression list (unsubscribes / bounces)
    const suppression = await db.emailSuppression.findUnique({
      where: { email: recipientEmail },
    });
    if (suppression) {
      return NextResponse.json(
        { error: `Recipient ${recipientEmail} is in suppression list (${suppression.reason})` },
        { status: 409 }
      );
    }

    // 2. Normalize recipient names
    const resolvedRecipient = {
      ...recipient,
      first_name: recipient.first_name || recipient.name.split(" ")[0] || recipient.name,
      email: recipientEmail,
    };

    // 3. Personalisation validation
    const validation = validatePersonalisation(design as any, resolvedRecipient);
    if (!validation.valid) {
      return NextResponse.json(
        {
          error: "Personalisation validation failed: missing required recipient fields",
          errors: validation.errors,
          missingVariables: validation.missingVariables,
        },
        { status: 422 }
      );
    }

    // 4. Render HTML, Plaintext, and dynamic subject
    const finalSubject = getPersonalisedSubject(subject, resolvedRecipient);
    const html = renderZenithEmail(design as any, resolvedRecipient, preheader || "");
    const text = renderZenithEmailText(design as any, resolvedRecipient);

    // 5. Create delivery record in database
    const delivery = await db.emailDelivery.create({
      data: {
        campaignId: campaignId || null,
        recipientEmail,
        recipientName: resolvedRecipient.name,
        status: "queued",
      },
    });

    // 6. Fetch attachments if requested
    const attachments: Array<{ filename: string; content: Buffer }> = [];
    if (attachmentIds.length > 0) {
      const records = await db.emailAttachment.findMany({
        where: { id: { in: attachmentIds } },
      });
      for (const rec of records) {
        // Safe placeholder buffer or file retrieval
        attachments.push({
          filename: rec.filename,
          content: Buffer.from(`Zenith MUN 2026 Official Document: ${rec.filename}`),
        });
      }
    }

    // 7. Dispatch via Resend provider adapter
    let sendResult: { id: string };
    try {
      sendResult = await zenithEmailProvider.sendStandard({
        to: recipientEmail,
        subject: finalSubject,
        html,
        text,
        attachments,
        tags: [
          { name: "campaign_id", value: campaignId || "direct_send" },
          { name: "delivery_id", value: delivery.id },
        ],
      });
    } catch (sendError: any) {
      await db.emailDelivery.update({
        where: { id: delivery.id },
        data: {
          status: "failed",
          errorDetails: sendError?.message || "Delivery provider error",
        },
      });

      return NextResponse.json(
        { error: "Dispatch failed", details: sendError?.message },
        { status: 502 }
      );
    }

    // 8. Update delivery record to sent
    const updatedDelivery = await db.emailDelivery.update({
      where: { id: delivery.id },
      data: {
        status: "sent",
        providerId: sendResult.id,
        sentAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      deliveryId: updatedDelivery.id,
      providerId: sendResult.id,
      recipient: recipientEmail,
      subject: finalSubject,
    });
  } catch (error: any) {
    console.error("[Zenith Mail Send] Internal error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
