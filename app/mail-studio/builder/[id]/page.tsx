import React from "react";
import EmailBuilder from "@/components/mail-studio/EmailBuilder";
import { getEmailTemplateById } from "@/lib/mail-storage";
import { BLOCK_DEFAULTS } from "@/components/mail-studio/BlockLibrary";
import type { EmailDesign } from "@/types/email";

export const metadata = {
  title: "Email Builder Workspace | Zenith Mail Studio",
  description: "Card-based visual email editor for Zenith MUN 2026.",
};

export default async function BuilderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === "new") {
    const blankDesign: EmailDesign = {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: `hero-${Date.now()}`,
          type: "hero",
          content: { ...BLOCK_DEFAULTS.hero },
        },
        {
          id: `text-${Date.now()}`,
          type: "text",
          content: { ...BLOCK_DEFAULTS.text },
        },
        {
          id: `footer-${Date.now()}`,
          type: "footer",
          content: { ...BLOCK_DEFAULTS.footer },
        },
      ],
    };

    return (
      <EmailBuilder
        initialDesign={blankDesign}
        templateName="New Zenith Campaign"
        templateSubject="Zenith MUN 2026: Official Announcement"
        templateCategory="Announcements"
      />
    );
  }

  const template = await getEmailTemplateById(id);

  return (
    <EmailBuilder
      templateId={template?.id || id}
      initialDesign={template?.design}
      templateName={template?.name || "Zenith Custom Design"}
      templateSubject={template?.subject}
      templateCategory={template?.category}
    />
  );
}
