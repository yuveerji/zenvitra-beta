import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { zenithEmailProvider } from "@/lib/resend";
import { renderZenithEmail, renderZenithEmailText } from "@/lib/email-renderer";
import { SAMPLE_PREVIEW_RECIPIENTS } from "@/lib/personalisation";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";

const testSchema = z.object({
  testEmail: z.string().email(),
  subject: z.string().default("Zenith MUN 2026 Test Email"),
  preheader: z.string().optional(),
  design: z.object({
    version: z.literal(1),
    background: z.string().default("#FFFFFF"),
    width: z.number().default(600),
    blocks: z.array(z.any()),
  }),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.CAMPAIGNS_CREATE);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const body = await req.json();
    const parsed = testSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid test payload", details: parsed.error.issues }, { status: 400 });
    }

    const { testEmail, subject, preheader, design } = parsed.data;

    // Use primary sample recipient for interpolation but send to testEmail
    const sampleRecipient = {
      ...SAMPLE_PREVIEW_RECIPIENTS[0],
      email: testEmail,
    };

    const testSubject = `[TEST] ${subject}`;
    const html = renderZenithEmail(design as any, sampleRecipient, preheader || "");
    const text = renderZenithEmailText(design as any, sampleRecipient);

    const result = await zenithEmailProvider.sendStandard({
      to: testEmail,
      subject: testSubject,
      html,
      text,
      tags: [{ name: "type", value: "test_preview" }],
    });

    return NextResponse.json({
      success: true,
      message: `Test email dispatched to ${testEmail}`,
      providerId: result.id,
    });
  } catch (err: any) {
    console.error("[Zenith Mail Test] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to send test email" }, { status: 500 });
  }
}
