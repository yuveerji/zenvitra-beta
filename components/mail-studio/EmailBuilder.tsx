"use client";

import React, { useState, useEffect } from "react";
import type { EmailDesign, EmailBlock, EmailBlockType, EmailRecipient } from "@/types/email";
import { SortableEmailBlocks } from "./SortableEmailBlocks";
import { BlockLibrary, BLOCK_DEFAULTS } from "./BlockLibrary";
import { PropertiesPanel } from "./PropertiesPanel";
import { EmailCanvas } from "./EmailCanvas";
import { EmailPreviewModal } from "./EmailPreviewModal";
import { SAMPLE_PREVIEW_RECIPIENTS } from "@/lib/personalisation";
import {
  Save,
  Eye,
  Undo2,
  Redo2,
  Download,
  Send,
  Layers,
  Sparkles,
  ChevronLeft,
} from "lucide-react";
import Link from "next/link";

const INITIAL_DESIGN: EmailDesign = {
  version: 1,
  background: "#FFFFFF",
  width: 600,
  blocks: [
    {
      id: "hero-init",
      type: "hero",
      content: { ...BLOCK_DEFAULTS.hero },
    },
    {
      id: "greet-init",
      type: "greeting",
      content: { ...BLOCK_DEFAULTS.greeting },
    },
    {
      id: "appt-init",
      type: "appointment",
      content: { ...BLOCK_DEFAULTS.appointment },
    },
    {
      id: "footer-init",
      type: "footer",
      content: { ...BLOCK_DEFAULTS.footer },
    },
  ],
};

export default function EmailBuilder({
  initialDesign,
  templateId,
  templateName,
  templateSubject,
  templateCategory,
}: {
  initialDesign?: EmailDesign;
  templateId?: string;
  templateName?: string;
  templateSubject?: string;
  templateCategory?: string;
}) {
  const [design, setDesign] = useState<EmailDesign>(initialDesign || INITIAL_DESIGN);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(
    (initialDesign || INITIAL_DESIGN).blocks[0]?.id || null
  );
  const [activeLeftTab, setActiveLeftTab] = useState<"library" | "layers">("layers");
  const [recipient, setRecipient] = useState<EmailRecipient>(SAMPLE_PREVIEW_RECIPIENTS[0]);
  const [name, setName] = useState(templateName || "Untitled Zenith Campaign");
  const [subject, setSubject] = useState(
    templateSubject || "Official Appointment: {{name}} — Zenith MUN 2026"
  );
  const [category, setCategory] = useState(templateCategory || "Appointment");
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Undo / Redo history
  const [history, setHistory] = useState<EmailDesign[]>([initialDesign || INITIAL_DESIGN]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const pushHistory = (newDesign: EmailDesign) => {
    const updated = history.slice(0, historyIndex + 1);
    updated.push(newDesign);
    setHistory(updated);
    setHistoryIndex(updated.length - 1);
    setDesign(newDesign);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setDesign(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setDesign(history[historyIndex + 1]);
    }
  };

  // Block Actions
  const handleAddBlock = (type: EmailBlockType) => {
    const newBlock: EmailBlock = {
      id: `${type}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      type,
      content: { ...BLOCK_DEFAULTS[type] },
    };
    const updatedBlocks = [...design.blocks, newBlock];
    const newDesign = { ...design, blocks: updatedBlocks };
    pushHistory(newDesign);
    setSelectedBlockId(newBlock.id);
    setActiveLeftTab("layers");
  };

  const handleUpdateContent = (id: string, content: Record<string, any>) => {
    const updatedBlocks = design.blocks.map((b) => (b.id === id ? { ...b, content } : b));
    pushHistory({ ...design, blocks: updatedBlocks });
  };

  const handleUpdateStyle = (id: string, style: any) => {
    const updatedBlocks = design.blocks.map((b) => (b.id === id ? { ...b, style } : b));
    pushHistory({ ...design, blocks: updatedBlocks });
  };

  const handleDuplicateBlock = (id: string) => {
    const targetIndex = design.blocks.findIndex((b) => b.id === id);
    if (targetIndex === -1) return;
    const target = design.blocks[targetIndex];
    const clone: EmailBlock = {
      ...target,
      id: `${target.type}-${Date.now()}`,
      content: JSON.parse(JSON.stringify(target.content)),
    };
    const updatedBlocks = [...design.blocks];
    updatedBlocks.splice(targetIndex + 1, 0, clone);
    pushHistory({ ...design, blocks: updatedBlocks });
    setSelectedBlockId(clone.id);
  };

  const handleDeleteBlock = (id: string) => {
    const updatedBlocks = design.blocks.filter((b) => b.id !== id);
    pushHistory({ ...design, blocks: updatedBlocks });
    if (selectedBlockId === id) {
      setSelectedBlockId(updatedBlocks[0]?.id || null);
    }
  };

  const handleMoveBlock = (id: string, direction: -1 | 1) => {
    const index = design.blocks.findIndex((b) => b.id === id);
    if (index === -1) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= design.blocks.length) return;
    const updatedBlocks = [...design.blocks];
    const [moved] = updatedBlocks.splice(index, 1);
    updatedBlocks.splice(targetIndex, 0, moved);
    pushHistory({ ...design, blocks: updatedBlocks });
  };

  const handleSaveDraft = async () => {
    setIsSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch("/api/mail/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: templateId,
          name,
          category,
          subject,
          design,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSaveMessage("Saved successfully!");
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        setSaveMessage(`Error: ${data.error}`);
      }
    } catch (e: any) {
      setSaveMessage(`Failed: ${e.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const selectedBlock = design.blocks.find((b) => b.id === selectedBlockId) || null;

  return (
    <div className="flex flex-col h-screen bg-[#111216] text-white overflow-hidden">
      {/* Top Builder Control Header */}
      <header className="h-14 border-b border-[#262732] bg-[#14151B] px-5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/mail-studio"
            className="p-1.5 rounded-lg bg-[#1D1E25] hover:bg-[#282933] text-[#A6A196] border border-[#2F303B] transition-colors"
            title="Back to Studio"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>

          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Campaign Template Name"
              className="bg-transparent font-bold text-sm text-[#F4EAD8] focus:border-b border-[#D8BD83] outline-none"
            />
            <div className="flex items-center gap-2 text-[10px] text-[#86827B]">
              <span>Category:</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-transparent text-[#D8BD83] outline-none w-24"
              />
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {saveMessage && (
            <span className="text-xs text-[#D8BD83] font-medium px-2 py-0.5 rounded bg-[#20212B] border border-[#3A3B4A]">
              {saveMessage}
            </span>
          )}

          {/* Undo / Redo */}
          <div className="flex items-center gap-1 bg-[#1A1B22] p-1 rounded-lg border border-[#2B2C37]">
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              className="p-1.5 rounded text-[#99948B] hover:text-[#F4EAD8] disabled:opacity-30"
              title="Undo"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              className="p-1.5 rounded text-[#99948B] hover:text-[#F4EAD8] disabled:opacity-30"
              title="Redo"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Full Screen Live Preview */}
          <button
            onClick={() => setIsPreviewOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1F27] hover:bg-[#292A35] border border-[#323342] text-xs font-semibold text-[#E5E0D5] transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#D8BD83]" />
            <span>Full Preview</span>
          </button>

          {/* Save Draft */}
          <button
            onClick={handleSaveDraft}
            disabled={isSaving}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#D8BD83] hover:bg-[#C8AD73] text-black text-xs font-bold transition-colors disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "Saving..." : "Save Draft"}</span>
          </button>
        </div>
      </header>

      {/* 3-Panel Main Workspace */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[280px_1fr_300px] overflow-hidden">
        {/* Left Panel: Block Library & Layers */}
        <aside className="border-r border-[#242530] bg-[#14151B] flex flex-col overflow-hidden">
          <div className="flex border-b border-[#252631] bg-[#111216] px-3 pt-2">
            <button
              onClick={() => setActiveLeftTab("layers")}
              className={`flex-1 pb-2 text-xs font-bold border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                activeLeftTab === "layers"
                  ? "border-[#D8BD83] text-[#D8BD83]"
                  : "border-transparent text-[#7D7972] hover:text-[#E0DBD2]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Canvas Blocks ({design.blocks.length})</span>
            </button>
            <button
              onClick={() => setActiveLeftTab("library")}
              className={`flex-1 pb-2 text-xs font-bold border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                activeLeftTab === "library"
                  ? "border-[#D8BD83] text-[#D8BD83]"
                  : "border-transparent text-[#7D7972] hover:text-[#E0DBD2]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Block Library</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {activeLeftTab === "layers" ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] text-[#86827B]">
                  <span>Drag handle to reorder</span>
                  <button
                    onClick={() => setActiveLeftTab("library")}
                    className="text-[#D8BD83] font-semibold hover:underline"
                  >
                    + Add Block
                  </button>
                </div>
                <SortableEmailBlocks
                  blocks={design.blocks}
                  selectedId={selectedBlockId}
                  onChange={(blocks) => pushHistory({ ...design, blocks })}
                  onSelect={(id) => setSelectedBlockId(id)}
                  onDuplicate={handleDuplicateBlock}
                  onDelete={handleDeleteBlock}
                />
              </div>
            ) : (
              <BlockLibrary onAddBlock={handleAddBlock} />
            )}
          </div>
        </aside>

        {/* Center Panel: Interactive Canvas */}
        <main className="p-4 overflow-hidden flex flex-col">
          <EmailCanvas
            design={design}
            selectedBlockId={selectedBlockId}
            recipient={recipient}
            onSelectBlock={(id) => setSelectedBlockId(id)}
            onChangeRecipient={(r) => setRecipient(r)}
          />
        </main>

        {/* Right Panel: Block Properties & Spacing */}
        <aside className="border-l border-[#242530] bg-[#14151B] p-5 overflow-y-auto">
          <PropertiesPanel
            block={selectedBlock}
            onUpdateContent={handleUpdateContent}
            onUpdateStyle={handleUpdateStyle}
            onMoveUp={(id) => handleMoveBlock(id, -1)}
            onMoveDown={(id) => handleMoveBlock(id, 1)}
            onDuplicate={handleDuplicateBlock}
            onDelete={handleDeleteBlock}
          />
        </aside>
      </div>

      {/* Sandboxed Full Preview Modal */}
      <EmailPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        design={design}
        recipient={recipient}
        subject={subject}
      />
    </div>
  );
}
