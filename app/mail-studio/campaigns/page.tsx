"use client";

import React, { useState, useEffect } from "react";
import ZenithNavHeader from "@/components/mail-studio/ZenithNavHeader";
import { RecipientSelector } from "@/components/mail-studio/RecipientSelector";
import { AttachmentManager } from "@/components/mail-studio/AttachmentManager";
import { EmailPreviewModal } from "@/components/mail-studio/EmailPreviewModal";
import type { EmailTemplate, EmailRecipient, EmailDesign } from "@/types/email";
import {
  SendHorizontal,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Paperclip,
  Users,
  ShieldCheck,
  Clock,
  Send,
} from "lucide-react";

export default function CampaignsPage() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
  const [selectedRecipients, setSelectedRecipients] = useState<EmailRecipient[]>([]);
  const [selectedAttachmentIds, setSelectedAttachmentIds] = useState<string[]>([]);
  const [subject, setSubject] = useState("");
  const [preheader, setPreheader] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    async function loadTemplates() {
      try {
        const res = await fetch("/api/mail/templates");
        if (res.ok) {
          const data = await res.json();
          setTemplates(data.templates || []);
          if (data.templates?.length > 0) {
            const first = data.templates[0];
            setSelectedTemplateId(first.id);
            setSubject(first.subject);
            setPreheader(first.preheader || "");
          }
        }
      } catch (err) {
        console.error("Failed to load templates:", err);
      }
    }
    loadTemplates();
  }, []);

  const activeTemplate = templates.find((t) => t.id === selectedTemplateId) || templates[0];

  const handleTemplateChange = (id: string) => {
    setSelectedTemplateId(id);
    const found = templates.find((t) => t.id === id);
    if (found) {
      setSubject(found.subject);
      setPreheader(found.preheader || "");
    }
  };

  const handleDispatchCampaign = async () => {
    if (selectedRecipients.length === 0) {
      alert("Please select at least one recipient.");
      return;
    }
    if (!activeTemplate) {
      alert("Please select an email template.");
      return;
    }

    const confirmSend = window.confirm(
      `Are you sure you want to dispatch this campaign to ${selectedRecipients.length} recipients?\n\nSubject: ${subject}`
    );
    if (!confirmSend) return;

    setIsSending(true);
    setSendStatus(`Dispatching to ${selectedRecipients.length} recipients...`);

    let successCount = 0;
    let failCount = 0;

    for (const recipient of selectedRecipients) {
      try {
        const res = await fetch("/api/mail/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            recipient,
            subject,
            preheader,
            design: activeTemplate.design,
            attachmentIds: selectedAttachmentIds,
          }),
        });

        if (res.ok) {
          successCount++;
        } else {
          failCount++;
        }
      } catch {
        failCount++;
      }
    }

    setIsSending(false);
    setSendStatus(
      `✅ Campaign completed: ${successCount} sent successfully${
        failCount > 0 ? `, ${failCount} failed` : ""
      }.`
    );
  };

  return (
    <div className="min-h-screen bg-[#111216] text-[#F4EAD8] flex flex-col">
      <ZenithNavHeader activeTab="campaigns" />

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D8BD83] mb-1">
            <SendHorizontal className="w-4 h-4" />
            Campaign Dispatch Console
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#F4EAD8]">
            Zenith MUN 2026 Campaign Manager
          </h2>
          <p className="text-xs text-[#9E9A92] mt-1 max-w-2xl">
            Target specific Secretariat departments, Executive Board members, or verified delegates with personalised dispatches and verified PDF credentials.
          </p>
        </div>

        {/* Step 1: Template Selection */}
        <div className="bg-[#171821] border border-[#2B2C37] rounded-xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#242531]">
            <h3 className="text-sm font-bold text-[#F4EAD8] font-serif flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#D8BD83] text-black font-sans font-bold flex items-center justify-center text-xs">
                1
              </span>
              Select Email Template
            </h3>
            {activeTemplate && (
              <button
                onClick={() => setIsPreviewOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#20212B] hover:bg-[#2B2C38] border border-[#343545] text-xs text-[#D8BD83] transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview Template</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] text-[#8E8A81] mb-1">Chosen Template</label>
              <select
                value={selectedTemplateId}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#111216] border border-[#2F303B] focus:border-[#D8BD83] outline-none text-[#F4EAD8] text-xs"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-[#8E8A81] mb-1">Subject Line</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#111216] border border-[#2F303B] focus:border-[#D8BD83] outline-none text-[#F4EAD8] text-xs"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Target Audience */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#F4EAD8] font-serif">
            <span className="w-6 h-6 rounded-full bg-[#D8BD83] text-black font-sans font-bold flex items-center justify-center text-xs">
              2
            </span>
            Target Audience Filtering
          </div>
          <RecipientSelector
            selectedRecipients={selectedRecipients}
            onSelectAudience={(r) => setSelectedRecipients(r)}
          />
        </div>

        {/* Step 3: Attachments */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#F4EAD8] font-serif">
            <span className="w-6 h-6 rounded-full bg-[#D8BD83] text-black font-sans font-bold flex items-center justify-center text-xs">
              3
            </span>
            Select PDF Attachments (Optional)
          </div>
          <AttachmentManager
            selectedAttachmentIds={selectedAttachmentIds}
            onSelectAttachment={(ids) => setSelectedAttachmentIds(ids)}
          />
        </div>

        {/* Step 4: Final Confirmation & Send */}
        <div className="bg-[#171821] border border-[#2B2C37] rounded-xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-[#F4EAD8] font-serif flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#D8BD83] text-black font-sans font-bold flex items-center justify-center text-xs">
              4
            </span>
            Review & Dispatch
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-lg bg-[#121319] border border-[#232430] text-xs">
            <div>
              <span className="text-[#86827B]">Audience Size:</span>
              <div className="text-base font-bold text-[#F4EAD8]">
                {selectedRecipients.length} Recipients
              </div>
            </div>
            <div>
              <span className="text-[#86827B]">Attachments:</span>
              <div className="text-base font-bold text-[#D8BD83]">
                {selectedAttachmentIds.length} Document(s)
              </div>
            </div>
            <div>
              <span className="text-[#86827B]">Sender Address:</span>
              <div className="text-xs font-mono text-[#F4EAD8] truncate">
                events@zenvitra.xyz
              </div>
            </div>
            <div>
              <span className="text-[#86827B]">Security Check:</span>
              <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Suppression Enforced
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {sendStatus && (
              <span className="text-xs text-[#D8BD83] font-semibold">{sendStatus}</span>
            )}

            <button
              onClick={handleDispatchCampaign}
              disabled={isSending || selectedRecipients.length === 0}
              className="ml-auto flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D8BD83] hover:bg-[#C9AE73] text-black font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-50 shadow-xl"
            >
              <Send className="w-4 h-4" />
              <span>{isSending ? "Dispatching..." : `Send to ${selectedRecipients.length} Recipients`}</span>
            </button>
          </div>
        </div>
      </main>

      {/* Preview Modal */}
      {activeTemplate && (
        <EmailPreviewModal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          design={activeTemplate.design}
          recipient={selectedRecipients[0] || ({} as any)}
          subject={subject}
        />
      )}
    </div>
  );
}
