import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getEmailTemplates, saveEmailTemplate, getEmailTemplateById } from "@/lib/mail-storage";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";

const saveSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  category: z.string().min(1),
  subject: z.string().min(1),
  preheader: z.string().optional(),
  design: z.object({
    version: z.literal(1),
    background: z.string(),
    width: z.number(),
    blocks: z.array(z.any()),
  }),
  htmlSnapshot: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.TEMPLATES_READ);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id) {
      const template = await getEmailTemplateById(id);
      if (!template) {
        return NextResponse.json({ error: "Template not found" }, { status: 404 });
      }
      return NextResponse.json({ template });
    }

    const templates = await getEmailTemplates();
    return NextResponse.json({ templates });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to fetch templates" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.TEMPLATES_WRITE);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const body = await req.json();
    const parsed = saveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid template payload", details: parsed.error.issues }, { status: 400 });
    }

    const template = await saveEmailTemplate({
      ...parsed.data,
      createdBy: auth.session.userId || undefined,
    });

    return NextResponse.json({ success: true, template });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to save template" }, { status: 500 });
  }
}
