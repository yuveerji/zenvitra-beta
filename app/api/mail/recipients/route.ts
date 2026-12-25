import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireMailPermission, MAIL_PERMISSIONS } from "@/lib/mail-permissions";

const addRecipientSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  firstName: z.string().optional(),
  applicationId: z.string().optional(),
  designation: z.string().optional(),
  department: z.string().optional(),
  committee: z.string().optional(),
  audienceType: z.enum(["secretariat", "eb", "delegate", "department_head", "general"]).default("delegate"),
  appointmentStatus: z.string().optional(),
  appointmentUrl: z.string().optional(),
  certificateUrl: z.string().optional(),
  benefitsUrl: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.RECIPIENTS_MANAGE);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const { searchParams } = new URL(req.url);
    const audienceType = searchParams.get("audienceType");
    const department = searchParams.get("department");
    const query = searchParams.get("q");

    const where: any = { isActive: true };
    if (audienceType && audienceType !== "all") {
      where.audienceType = audienceType;
    }
    if (department && department !== "all") {
      where.department = department;
    }
    if (query) {
      where.OR = [
        { name: { contains: query } },
        { email: { contains: query } },
        { designation: { contains: query } },
      ];
    }

    const recipients = await db.emailRecipient.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    const count = await db.emailRecipient.count({ where });

    return NextResponse.json({ recipients, count });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to fetch recipients" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireMailPermission(req, MAIL_PERMISSIONS.RECIPIENTS_MANAGE);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
    }

    const body = await req.json();
    const parsed = addRecipientSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid recipient data", details: parsed.error.issues }, { status: 400 });
    }

    const d = parsed.data;
    const recipient = await db.emailRecipient.upsert({
      where: { email: d.email.toLowerCase().trim() },
      update: {
        name: d.name,
        firstName: d.firstName || d.name.split(" ")[0],
        applicationId: d.applicationId || null,
        designation: d.designation || null,
        department: d.department || null,
        committee: d.committee || null,
        audienceType: d.audienceType,
        appointmentStatus: d.appointmentStatus || "confirmed",
        appointmentUrl: d.appointmentUrl || null,
        certificateUrl: d.certificateUrl || null,
        benefitsUrl: d.benefitsUrl || null,
        isActive: true,
      },
      create: {
        email: d.email.toLowerCase().trim(),
        name: d.name,
        firstName: d.firstName || d.name.split(" ")[0],
        applicationId: d.applicationId || null,
        designation: d.designation || null,
        department: d.department || null,
        committee: d.committee || null,
        audienceType: d.audienceType,
        appointmentStatus: d.appointmentStatus || "confirmed",
        appointmentUrl: d.appointmentUrl || null,
        certificateUrl: d.certificateUrl || null,
        benefitsUrl: d.benefitsUrl || null,
        isActive: true,
      },
    });

    return NextResponse.json({ success: true, recipient });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to save recipient" }, { status: 500 });
  }
}
