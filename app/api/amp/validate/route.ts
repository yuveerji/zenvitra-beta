import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { validateAmpEmail } from "@/lib/amp-renderer";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";

const ampValidateSchema = z.object({
  ampHtml: z.string().min(10),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.AMP_MANAGE);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const body = await req.json();
    const parsed = ampValidateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid AMP payload", details: parsed.error.issues }, { status: 400 });
    }

    const result = validateAmpEmail(parsed.data.ampHtml);
    return NextResponse.json({ success: true, ...result });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Validation failed" }, { status: 500 });
  }
}
