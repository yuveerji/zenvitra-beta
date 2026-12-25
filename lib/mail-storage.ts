import { db } from "@/lib/db";
import { ZENITH_TEMPLATES } from "@/lib/templates/zenith-templates";
import type {
  EmailTemplate,
  EmailCampaign,
  EmailRecipient,
  EmailDelivery,
  EmailAttachment,
  EmailDesign,
} from "@/types/email";

/**
 * Ensures built-in Zenith MUN 2026 templates are populated in the database if empty.
 */
export async function ensureDefaultTemplates(): Promise<void> {
  try {
    for (const t of ZENITH_TEMPLATES) {
      await db.emailTemplate.upsert({
        where: { id: t.id },
        update: {
          name: t.name,
          category: t.category,
          subject: t.subject,
          preheader: t.preheader || "",
          design: JSON.stringify(t.design),
        },
        create: {
          id: t.id,
          name: t.name,
          category: t.category,
          subject: t.subject,
          preheader: t.preheader || "",
          design: JSON.stringify(t.design),
          htmlSnapshot: t.html_snapshot || null,
        },
      });
    }
  } catch (err) {
    console.warn("[Mail Storage] Warning during ensureDefaultTemplates:", err);
  }
}

/**
 * Fetches all templates from database or built-ins.
 */
export async function getEmailTemplates(): Promise<EmailTemplate[]> {
  try {
    await ensureDefaultTemplates();
    const rows = await db.emailTemplate.findMany({
      orderBy: { createdAt: "asc" },
    });

    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      subject: r.subject,
      preheader: r.preheader || undefined,
      design: typeof r.design === "string" ? JSON.parse(r.design) : (r.design as unknown as EmailDesign),
      html_snapshot: r.htmlSnapshot || undefined,
      created_by: r.createdBy || undefined,
      created_at: r.createdAt.toISOString(),
      updated_at: r.updatedAt.toISOString(),
    }));
  } catch (err) {
    console.error("[Mail Storage] getEmailTemplates error, falling back to built-ins:", err);
    return ZENITH_TEMPLATES;
  }
}

/**
 * Fetches a single template by ID.
 */
export async function getEmailTemplateById(id: string): Promise<EmailTemplate | null> {
  try {
    const row = await db.emailTemplate.findUnique({ where: { id } });
    if (!row) {
      // Check built-ins
      const builtin = ZENITH_TEMPLATES.find((t) => t.id === id);
      return builtin || null;
    }

    return {
      id: row.id,
      name: row.name,
      category: row.category,
      subject: row.subject,
      preheader: row.preheader || undefined,
      design: typeof row.design === "string" ? JSON.parse(row.design) : (row.design as unknown as EmailDesign),
      html_snapshot: row.htmlSnapshot || undefined,
      created_by: row.createdBy || undefined,
      created_at: row.createdAt.toISOString(),
      updated_at: row.updatedAt.toISOString(),
    };
  } catch (err) {
    const builtin = ZENITH_TEMPLATES.find((t) => t.id === id);
    return builtin || null;
  }
}

/**
 * Upserts an email template.
 */
export async function saveEmailTemplate(data: {
  id?: string;
  name: string;
  category: string;
  subject: string;
  preheader?: string;
  design: EmailDesign;
  htmlSnapshot?: string;
  createdBy?: string;
}): Promise<EmailTemplate> {
  const designStr = JSON.stringify(data.design);

  if (data.id) {
    const existing = await db.emailTemplate.findUnique({ where: { id: data.id } });
    if (existing) {
      const updated = await db.emailTemplate.update({
        where: { id: data.id },
        data: {
          name: data.name,
          category: data.category,
          subject: data.subject,
          preheader: data.preheader || null,
          design: designStr,
          htmlSnapshot: data.htmlSnapshot || null,
        },
      });
      return {
        id: updated.id,
        name: updated.name,
        category: updated.category,
        subject: updated.subject,
        preheader: updated.preheader || undefined,
        design: data.design,
        html_snapshot: updated.htmlSnapshot || undefined,
        created_at: updated.createdAt.toISOString(),
        updated_at: updated.updatedAt.toISOString(),
      };
    }
  }

  const created = await db.emailTemplate.create({
    data: {
      name: data.name,
      category: data.category,
      subject: data.subject,
      preheader: data.preheader || null,
      design: designStr,
      htmlSnapshot: data.htmlSnapshot || null,
      createdBy: data.createdBy || null,
    },
  });

  return {
    id: created.id,
    name: created.name,
    category: created.category,
    subject: created.subject,
    preheader: created.preheader || undefined,
    design: data.design,
    html_snapshot: created.htmlSnapshot || undefined,
    created_at: created.createdAt.toISOString(),
    updated_at: created.updatedAt.toISOString(),
  };
}

/**
 * Fetches all campaigns.
 */
export async function getEmailCampaigns(): Promise<EmailCampaign[]> {
  const rows = await db.emailCampaign.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      deliveries: true,
    },
  });

  return rows.map((r) => {
    let design: EmailDesign = { version: 1, background: "#FFFFFF", width: 600, blocks: [] };
    if (r.design) {
      try {
        design = JSON.parse(r.design);
      } catch {}
    }

    let targetFilter = {};
    if (r.targetFilter) {
      try {
        targetFilter = JSON.parse(r.targetFilter);
      } catch {}
    }

    return {
      id: r.id,
      name: r.name,
      template_id: r.templateId || undefined,
      status: r.status as any,
      subject: r.subject,
      preheader: r.preheader || undefined,
      design,
      target_filter: targetFilter,
      scheduled_at: r.scheduledAt ? r.scheduledAt.toISOString() : undefined,
      created_by: r.createdBy || undefined,
      created_at: r.createdAt.toISOString(),
      updated_at: r.updatedAt.toISOString(),
    };
  });
}

/**
 * Checks suppression table.
 */
export async function isEmailSuppressed(email: string): Promise<boolean> {
  const count = await db.emailSuppression.count({
    where: { email: email.toLowerCase().trim() },
  });
  return count > 0;
}
