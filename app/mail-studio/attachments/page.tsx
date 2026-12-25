import React from "react";
import ZenithNavHeader from "@/components/mail-studio/ZenithNavHeader";
import { AttachmentManager } from "@/components/mail-studio/AttachmentManager";
import { Paperclip, ShieldCheck, FileText, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Attachment Vault | Zenith Mail Studio",
  description: "Secure PDF attachment manager for Zenith MUN 2026.",
};

export default function AttachmentsPage() {
  return (
    <div className="min-h-screen bg-[#111216] text-[#F4EAD8] flex flex-col">
      <ZenithNavHeader activeTab="attachments" />

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D8BD83] mb-1">
            <Paperclip className="w-4 h-4" />
            Document Logistics
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#F4EAD8]">
            PDF Attachment Manager
          </h2>
          <p className="text-xs text-[#9E9A92] mt-1 max-w-2xl">
            Store and manage verified conference credentials: Letter of Appointment (LOA), Letter of Recommendation (LOR), committee study guides, and certificates.
          </p>
        </div>

        <AttachmentManager />
      </main>
    </div>
  );
}
