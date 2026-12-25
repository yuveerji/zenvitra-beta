"use client";

import React, { useState } from "react";
import type { EmailDesign, EmailBlock, EmailRecipient } from "@/types/email";
import { renderBlock } from "@/lib/email-renderer";
import { validatePersonalisation, SAMPLE_PREVIEW_RECIPIENTS } from "@/lib/personalisation";
import {
  Smartphone,
  Monitor,
  AlertTriangle,
  CheckCircle2,
  Users,
  Eye,
  FileCode,
  ZoomIn,
} from "lucide-react";

export function EmailCanvas({
  design,
  selectedBlockId,
  recipient,
  onSelectBlock,
  onChangeRecipient,
}: {
  design: EmailDesign;
  selectedBlockId: string | null;
  recipient: EmailRecipient;
  onSelectBlock: (id: string) => void;
  onChangeRecipient: (r: EmailRecipient) => void;
}) {
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");
  const [showRawHtml, setShowRawHtml] = useState(false);

  // Run validation
  const validation = validatePersonalisation(design, recipient);

  return (
    <div className="flex flex-col h-full bg-[#17181F] rounded-xl border border-[#2B2C36] overflow-hidden shadow-2xl">
      {/* Canvas Top Bar */}
      <div className="px-5 py-3 border-b border-[#252630] bg-[#121318] flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-[#1B1C22] p-1 rounded-lg border border-[#2F303B]">
          <button
            onClick={() => setDeviceMode("desktop")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-colors ${
              deviceMode === "desktop"
                ? "bg-[#D8BD83] text-black font-bold"
                : "text-[#88847C] hover:text-[#F4EAD8]"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop (600px)</span>
          </button>
          <button
            onClick={() => setDeviceMode("mobile")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-colors ${
              deviceMode === "mobile"
                ? "bg-[#D8BD83] text-black font-bold"
                : "text-[#88847C] hover:text-[#F4EAD8]"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile (380px)</span>
          </button>
        </div>

        {/* Sample Recipient Selector */}
        <div className="flex items-center gap-2">
          <span className="text-[#86827B] text-[11px] flex items-center gap-1">
            <Users className="w-3 h-3 text-[#D8BD83]" />
            Preview Recipient:
          </span>
          <select
            value={recipient.email}
            onChange={(e) => {
              const found = SAMPLE_PREVIEW_RECIPIENTS.find((r) => r.email === e.target.value);
              if (found) onChangeRecipient(found);
            }}
            className="px-2.5 py-1 bg-[#1B1C22] border border-[#2F303B] rounded-md text-[#E8E4DA] focus:border-[#D8BD83] outline-none text-xs"
          >
            {SAMPLE_PREVIEW_RECIPIENTS.map((r) => (
              <option key={r.email} value={r.email}>
                {r.name} ({r.designation || r.audience_type})
              </option>
            ))}
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRawHtml(!showRawHtml)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded border transition-colors ${
              showRawHtml
                ? "bg-[#2E2F3A] border-[#D8BD83] text-[#D8BD83]"
                : "border-[#2A2B35] text-[#8A867E] hover:text-[#F4EAD8]"
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>{showRawHtml ? "Visual Canvas" : "Inspect HTML"}</span>
          </button>
        </div>
      </div>

      {/* Missing Variables Warning Banner */}
      {!validation.valid && (
        <div className="bg-amber-950/40 border-b border-amber-800/40 px-5 py-2 flex items-center justify-between text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Personalisation Warning:</strong> {validation.errors.join("; ")}
            </span>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-900/60 border border-amber-700/50">
            Action Required
          </span>
        </div>
      )}

      {/* Canvas Area */}
      <div className="flex-1 overflow-y-auto p-6 flex justify-center bg-[#131419] bg-[radial-gradient(#24252F_1px,transparent_1px)] [background-size:16px_16px]">
        {showRawHtml ? (
          <div className="w-full max-w-[800px] bg-[#0E0F14] border border-[#2C2D38] rounded-lg p-4 font-mono text-xs text-[#A8C8E8] overflow-x-auto select-text">
            <pre className="whitespace-pre-wrap">
              {design.blocks.map((b) => renderBlock(b, recipient)).join("\n\n")}
            </pre>
          </div>
        ) : (
          <div
            style={{ width: deviceMode === "desktop" ? "600px" : "380px" }}
            className="transition-all duration-300 bg-white shadow-2xl rounded-lg overflow-hidden border border-[#D5D0C5] self-start"
          >
            <table
              role="presentation"
              width="100%"
              cellPadding={0}
              cellSpacing={0}
              border={0}
              style={{
                backgroundColor: design.background || "#FFFFFF",
                fontFamily: "Arial, sans-serif",
              }}
            >
              <tbody>
                {design.blocks.map((block) => {
                  const isSelected = selectedBlockId === block.id;
                  const blockHtml = renderBlock(block, recipient);

                  return (
                    <tr
                      key={block.id}
                      onClick={() => onSelectBlock(block.id)}
                      className={`relative cursor-pointer transition-all duration-150 group`}
                      style={{
                        outline: isSelected ? "2px solid #D8BD83" : "none",
                        outlineOffset: "-2px",
                      }}
                    >
                      <td className="relative">
                        {/* Selected Indicator Badge */}
                        {isSelected && (
                          <div className="absolute top-1 right-2 z-10 px-2 py-0.5 rounded bg-[#111216] border border-[#D8BD83] text-[#D8BD83] text-[9px] font-bold uppercase tracking-wider shadow">
                            Editing {block.type}
                          </div>
                        )}

                        {/* Hover Outline */}
                        <div className="group-hover:ring-1 group-hover:ring-[#D8BD83]/40 transition-all">
                          <table
                            role="presentation"
                            width="100%"
                            cellPadding={0}
                            cellSpacing={0}
                            dangerouslySetInnerHTML={{ __html: blockHtml }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
