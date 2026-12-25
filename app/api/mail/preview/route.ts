import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { renderZenithEmail, renderZenithEmailText } from "@/lib/email-renderer";
import { validatePersonalisation, SAMPLE_PREVIEW_RECIPIENTS } from "@/lib/personalisation";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";
import type { EmailRecipient } from "@/types/email";

const previewSchema = z.object({
  design: z.object({
    version: z.literal(1),
    background: z.string().default("#FFFFFF"),
    width: z.number().default(600),
    blocks: z.array(
      z.object({
        id: z.string(),
        type: z.string(),
        content: z.record(z.string(), z.any()).default({}),
        style: z.record(z.string(), z.any()).optional(),
      })
    ),
  }),
  recipient: z
    .object({
      name: z.string().default("Advait Sharma"),
      first_name: z.string().default("Advait"),
      email: z.string().default("advait.sharma@zenithmun.org"),
      application_id: z.string().optional(),
      designation: z.string().optional(),
      department: z.string().optional(),
      committee: z.string().optional(),
      appointment_status: z.string().optional(),
      conference_name: z.string().optional(),
      appointment_url: z.string().optional(),
      certificate_url: z.string().optional(),
      benefits_url: z.string().optional(),
    })
    .optional(),
  preheader: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.DASHBOARD_VIEW);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const json = await req.json();
    const parsed = previewSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid preview payload", details: parsed.error.issues }, { status: 400 });
    }

    const { design, recipient: customRecipient, preheader } = parsed.data;
    const recipient: EmailRecipient = customRecipient || SAMPLE_PREVIEW_RECIPIENTS[0];

    // Personalisation validation
    const validation = validatePersonalisation(design as any, recipient);

    // Render HTML & Plain text
    const html = renderZenithEmail(design as any, recipient, preheader || "");
    const text = renderZenithEmailText(design as any, recipient);

    return NextResponse.json({
      success: true,
      html,
      text,
      validation,
      recipient,
    });
  } catch (error: any) {
    console.error("[Zenith Mail Preview] Error:", error);
    return NextResponse.json({ error: error?.message || "Failed to generate preview" }, { status: 500 });
  }
}
