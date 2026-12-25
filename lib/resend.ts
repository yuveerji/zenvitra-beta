import { Resend } from "resend";
import type { EmailProvider, EmailProviderAttachment } from "@/types/email";

export const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
export const RESEND_FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Zenith MUN 2026 <events@zenvitra.xyz>";

export const isResendConfigured = Boolean(RESEND_API_KEY && RESEND_API_KEY.length > 5);

let resendInstance: Resend | null = null;
if (isResendConfigured) {
  try {
    resendInstance = new Resend(RESEND_API_KEY);
  } catch (err) {
    console.warn("[Resend] Failed to initialize Resend instance:", err);
  }
}

export const resend = resendInstance;

/**
 * Standard Zenith Resend Provider Adapter
 */
export const zenithEmailProvider: EmailProvider = {
  async sendStandard(input: {
    to: string;
    subject: string;
    html: string;
    text?: string;
    from?: string;
    attachments?: EmailProviderAttachment[];
    tags?: Array<{ name: string; value: string }>;
  }): Promise<{ id: string }> {
    if (!RESEND_API_KEY) {
      // In development/test mode without API key, log and return simulated delivery
      console.warn(
        `[Zenith Mail Studio] RESEND_API_KEY not configured. Simulating delivery to: ${input.to}`
      );
      return { id: `sim_${Date.now()}_${Math.random().toString(36).substring(2, 9)}` };
    }

    const fromAddress = input.from || RESEND_FROM_EMAIL;

    // Format attachments for Resend
    const resendAttachments = (input.attachments || []).map((att) => ({
      filename: att.filename,
      content: Buffer.isBuffer(att.content) ? att.content : Buffer.from(att.content),
    }));

    if (resend) {
      const { data, error } = await resend.emails.send({
        from: fromAddress,
        to: [input.to],
        subject: input.subject,
        html: input.html,
        text: input.text,
        attachments: resendAttachments.length > 0 ? resendAttachments : undefined,
        tags: input.tags,
      });

      if (error || !data) {
        throw new Error(error?.message || "Failed to dispatch email via Resend SDK");
      }

      return { id: data.id };
    }

    // Direct REST API fallback
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [input.to],
        subject: input.subject,
        html: input.html,
        text: input.text,
        attachments: resendAttachments.length > 0
          ? resendAttachments.map((a) => ({
              filename: a.filename,
              content: a.content.toString("base64"),
            }))
          : undefined,
        tags: input.tags,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Resend REST API error (${res.status}): ${errorText}`);
    }

    const data = await res.json();
    return { id: data.id };
  },

  async sendDynamic(input: {
    to: string;
    subject: string;
    html: string;
    text?: string;
    ampHtml: string;
    from?: string;
    attachments?: EmailProviderAttachment[];
    tags?: Array<{ name: string; value: string }>;
  }): Promise<{ id: string }> {
    // If provider doesn't support direct AMP mime parts yet, fall back to standard HTML
    console.info(`[Zenith Mail Studio] Dispatching dynamic/AMP email with standard fallback for: ${input.to}`);
    return this.sendStandard({
      to: input.to,
      subject: input.subject,
      html: input.html,
      text: input.text,
      from: input.from,
      attachments: input.attachments,
      tags: input.tags,
    });
  },
};
