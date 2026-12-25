"use client";

import React, { useState, useEffect } from "react";
import type { EmailAttachment } from "@/types/email";
import {
  Paperclip,
  Upload,
  FileText,
  Trash2,
  Lock,
  Download,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export function AttachmentManager({
  campaignId,
  onSelectAttachment,
  selectedAttachmentIds,
}: {
  campaignId?: string;
  onSelectAttachment?: (ids: string[]) => void;
  selectedAttachmentIds?: string[];
}) {
  const [attachments, setAttachments] = useState<EmailAttachment[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [filename, setFilename] = useState("");
  const [category, setCategory] = useState("appointments");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchAttachments();
  }, [campaignId]);

  async function fetchAttachments() {
    setLoading(true);
    try {
      const url = campaignId
        ? `/api/mail/attachments?campaignId=${campaignId}`
        : "/api/mail/attachments";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setAttachments(data.attachments || []);
      }
    } catch (err) {
      console.error("Failed to load attachments:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleRegisterAttachment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!filename) return;

    setUploading(true);
    setStatusMsg(null);
    try {
      const storagePath = `zenith-email-files/${category}/${filename.replace(/\s+/g, "_")}`;
      const res = await fetch("/api/mail/attachments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId,
          filename: filename.endsWith(".pdf") ? filename : `${filename}.pdf`,
          storagePath,
          contentType: "application/pdf",
          fileSize: 1024 * 512, // simulated size 512 KB
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatusMsg("✅ Document registered in private storage vault");
        setFilename("");
        fetchAttachments();
      } else {
        setStatusMsg(`❌ ${data.error || "Failed to register attachment"}`);
      }
    } catch (err: any) {
      setStatusMsg(`❌ ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const toggleAttachmentSelect = (id: string) => {
    if (!onSelectAttachment || !selectedAttachmentIds) return;
    if (selectedAttachmentIds.includes(id)) {
      onSelectAttachment(selectedAttachmentIds.filter((item) => item !== id));
    } else {
      if (selectedAttachmentIds.length >= 5) {
        alert("Maximum 5 attachments permitted per Resend guidelines.");
        return;
      }
      onSelectAttachment([...selectedAttachmentIds, id]);
    }
  };

  return (
    <div className="bg-[#171821] border border-[#2B2C37] rounded-xl p-6 space-y-6 text-xs text-[#DDD8CE]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#242531]">
        <div>
          <h3 className="text-sm font-bold text-[#F4EAD8] font-serif flex items-center gap-2">
            <Paperclip className="w-4 h-4 text-[#D8BD83]" />
            Personalised PDF & Attachment Vault
          </h3>
          <p className="text-[11px] text-[#8A857D] mt-0.5">
            Private, authenticated storage for appointment letters, recommendation dossiers (LOR/LOA), and verified certificates.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-[#D8BD83] bg-[#21222D] px-3 py-1.5 rounded-lg border border-[#343545]">
          <ShieldCheck className="w-4 h-4 text-[#D8BD83]" />
          <span>Private Vault · Server Authenticated</span>
        </div>
      </div>

      {/* Upload/Register Form */}
      <form onSubmit={handleRegisterAttachment} className="bg-[#121318] p-4 rounded-lg border border-[#262734] space-y-3">
        <h4 className="text-[11px] font-bold text-[#F4EAD8] uppercase tracking-wider flex items-center gap-1.5">
          <Upload className="w-3.5 h-3.5 text-[#D8BD83]" />
          Register Conference Document
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] text-[#8E8A81] mb-1">Document Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded bg-[#171820] border border-[#2F303B] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
            >
              <option value="appointments">Appointment Letters (appointments/)</option>
              <option value="recommendation">Letters of Recommendation (recommendation/)</option>
              <option value="appreciation">Letters of Appreciation (appreciation/)</option>
              <option value="certificates">Award & Merit Certificates (certificates/)</option>
              <option value="general">General Guides & Schedules (general/)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] text-[#8E8A81] mb-1">Filename (.pdf format)</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. Zenith_Secretariat_Appointment_Letter.pdf"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                className="flex-1 px-3 py-2 rounded bg-[#171820] border border-[#2F303B] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
              <button
                type="submit"
                disabled={uploading || !filename}
                className="px-4 py-2 rounded bg-[#D8BD83] hover:bg-[#C8AD73] text-black font-bold disabled:opacity-50 transition-colors"
              >
                {uploading ? "Saving..." : "Add to Vault"}
              </button>
            </div>
          </div>
        </div>

        {statusMsg && (
          <div className="text-[11px] p-2 rounded bg-[#1E1F29] border border-[#313240] text-[#E0DCD3]">
            {statusMsg}
          </div>
        )}
      </form>

      {/* Attachments List */}
      <div className="border border-[#262733] rounded-lg overflow-hidden bg-[#121319]">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#242531] bg-[#181921] text-[10px] text-[#8E8A81] uppercase tracking-wider">
              {onSelectAttachment && <th className="py-2.5 px-4 w-10">Attach</th>}
              <th className="py-2.5 px-4">Filename</th>
              <th className="py-2.5 px-4">Storage Path</th>
              <th className="py-2.5 px-4">Type</th>
              <th className="py-2.5 px-4">Security</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1D1E27]">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#7E7A73]">
                  Loading vault attachments...
                </td>
              </tr>
            ) : attachments.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#7E7A73]">
                  No files registered yet. Upload official appointment templates and conference guides above.
                </td>
              </tr>
            ) : (
              attachments.map((att) => {
                const isSelected = selectedAttachmentIds?.includes(att.id);
                return (
                  <tr
                    key={att.id}
                    onClick={() => toggleAttachmentSelect(att.id)}
                    className={`hover:bg-[#1C1D27] transition-colors ${
                      isSelected ? "bg-[#22232E]" : ""
                    } ${onSelectAttachment ? "cursor-pointer" : ""}`}
                  >
                    {onSelectAttachment && (
                      <td className="py-2.5 px-4">
                        <input
                          type="checkbox"
                          checked={Boolean(isSelected)}
                          onChange={() => {}}
                          className="rounded border-[#3E3F4E] text-[#D8BD83] focus:ring-0"
                        />
                      </td>
                    )}
                    <td className="py-2.5 px-4 font-medium text-[#F4EAD8] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#D8BD83] shrink-0" />
                      <span className="truncate">{att.filename}</span>
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-[#8A857D] truncate">
                      {att.storage_path || (att as any).storagePath}
                    </td>
                    <td className="py-2.5 px-4 text-[#A6A196]">
                      {att.content_type || (att as any).contentType || "application/pdf"}
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded">
                        <Lock className="w-3 h-3" />
                        Private
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
