"use client";

import React, { useState } from "react";
import type { EmailDesign, EmailRecipient } from "@/types/email";
import { renderZenithEmail, renderZenithEmailText } from "@/lib/email-renderer";
import { renderZenithAmpEmail } from "@/lib/amp-renderer";
import { X, Send, Download, Copy, Check, Smartphone, Monitor, Code } from "lucide-react";

export function EmailPreviewModal({
  isOpen,
  onClose,
  design,
  recipient,
  subject,
  preheader,
}: {
  isOpen: boolean;
  onClose: () => void;
  design: EmailDesign;
  recipient: EmailRecipient;
  subject: string;
  preheader?: string;
}) {
  const [tab, setTab] = useState<"html" | "text" | "amp">("html");
  const [copied, setCopied] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [testEmail, setTestEmail] = useState("");
  const [sendingTest, setSendingTest] = useState(false);
  const [testStatus, setTestStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const html = renderZenithEmail(design, recipient, preheader || "");
  const text = renderZenithEmailText(design, recipient);
  const ampHtml = renderZenithAmpEmail(design, recipient);

  const handleCopy = () => {
    const payload = tab === "html" ? html : tab === "amp" ? ampHtml : text;
    navigator.clipboard.writeText(payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([tab === "html" ? html : tab === "amp" ? ampHtml : text], {
      type: tab === "text" ? "text/plain" : "text/html",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zenith_email_${tab}_${Date.now()}.${tab === "text" ? "txt" : "html"}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendTest = async () => {
    if (!testEmail || !testEmail.includes("@")) {
      setTestStatus("Please enter a valid email address.");
      return;
    }
    setSendingTest(true);
    setTestStatus(null);
    try {
      const res = await fetch("/api/mail/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testEmail,
          subject,
          preheader,
          design,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setTestStatus("✅ Test email sent successfully!");
      } else {
        setTestStatus(`❌ ${data.error || "Failed to send test email"}`);
      }
    } catch (e: any) {
      setTestStatus(`❌ ${e.message}`);
    } finally {
      setSendingTest(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-5xl h-[90vh] bg-[#14151B] border border-[#30313E] rounded-xl flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#282935] flex items-center justify-between bg-[#111216]">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-bold text-[#F4EAD8] font-serif">
              Full Sandboxed Preview
            </h3>
            <div className="flex items-center gap-1 bg-[#1E1F27] p-1 rounded-md border border-[#323340] text-xs">
              <button
                onClick={() => setTab("html")}
                className={`px-3 py-1 rounded transition-colors ${
                  tab === "html" ? "bg-[#D8BD83] text-black font-bold" : "text-[#88837A]"
                }`}
              >
                HTML Email
              </button>
              <button
                onClick={() => setTab("amp")}
                className={`px-3 py-1 rounded transition-colors ${
                  tab === "amp" ? "bg-[#D8BD83] text-black font-bold" : "text-[#88837A]"
                }`}
              >
                AMP Dynamic
              </button>
              <button
                onClick={() => setTab("text")}
                className={`px-3 py-1 rounded transition-colors ${
                  tab === "text" ? "bg-[#D8BD83] text-black font-bold" : "text-[#88837A]"
                }`}
              >
                Plain Text
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDevice(device === "desktop" ? "mobile" : "desktop")}
              className="p-2 rounded bg-[#1D1E25] hover:bg-[#282933] text-[#A6A196] border border-[#2F303C]"
              title={`Switch to ${device === "desktop" ? "mobile" : "desktop"}`}
            >
              {device === "desktop" ? <Smartphone className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1D1E25] hover:bg-[#282933] text-xs text-[#A6A196] border border-[#2F303C]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy Source"}</span>
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1D1E25] hover:bg-[#282933] text-xs text-[#A6A196] border border-[#2F303C]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#88847C] hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Main Preview */}
          <div className="flex-1 overflow-auto p-6 flex justify-center bg-[#0D0E12]">
            {tab === "html" && (
              <iframe
                title="Zenith HTML Email"
                srcDoc={html}
                style={{ width: device === "desktop" ? "640px" : "390px" }}
                className="h-full border border-[#2E2F3A] bg-white rounded-lg shadow-xl transition-all"
              />
            )}
            {tab === "amp" && (
              <iframe
                title="Zenith AMP Email"
                srcDoc={ampHtml}
                style={{ width: device === "desktop" ? "640px" : "390px" }}
                className="h-full border border-[#2E2F3A] bg-[#111216] rounded-lg shadow-xl transition-all"
              />
            )}
            {tab === "text" && (
              <div className="w-full max-w-2xl bg-[#14151B] p-6 rounded-lg border border-[#2B2C37] font-mono text-xs text-[#D8D4CC] whitespace-pre-wrap overflow-y-auto">
                {text}
              </div>
            )}
          </div>

          {/* Sidebar: Test Dispatch */}
          <div className="w-full md:w-72 bg-[#171820] border-l border-[#272833] p-5 flex flex-col justify-between text-xs">
            <div className="space-y-4">
              <h4 className="font-bold text-[#F4EAD8] text-sm">Send Live Test</h4>
              <p className="text-[#8E8A81] text-[11px] leading-relaxed">
                Dispatch an immediate test email with your design to verify inbox rendering in Gmail, Outlook, or Apple Mail.
              </p>

              <div>
                <label className="block text-[11px] text-[#A6A196] mb-1">Test Recipient Email</label>
                <input
                  type="email"
                  placeholder="your.email@domain.com"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-[#101116] border border-[#2F303B] focus:border-[#D8BD83] text-[#F4EAD8] outline-none"
                />
              </div>

              <button
                onClick={handleSendTest}
                disabled={sendingTest}
                className="w-full py-2.5 rounded bg-[#D8BD83] hover:bg-[#C9AE73] text-black font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sendingTest ? "Sending..." : "Dispatch Test Email"}</span>
              </button>

              {testStatus && (
                <div className="p-2.5 rounded bg-[#20212B] border border-[#30313E] text-[11px] text-[#E0DCD3]">
                  {testStatus}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#262732] text-[10px] text-[#6E6A62]">
              Zenith MUN 2026 Sandbox Preview Engine
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
