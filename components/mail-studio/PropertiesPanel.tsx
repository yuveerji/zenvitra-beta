"use client";

import React from "react";
import type { EmailBlock, EmailBlockStyle } from "@/types/email";
import {
  ALLOWED_VARIABLES,
  VARIABLE_DESCRIPTIONS,
  type PersonalisationVariable,
} from "@/lib/personalisation";
import {
  Trash2,
  ArrowUp,
  ArrowDown,
  Copy,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Palette,
  ExternalLink,
  Code,
  Sparkles,
} from "lucide-react";

export function PropertiesPanel({
  block,
  onUpdateContent,
  onUpdateStyle,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
}: {
  block: EmailBlock | null;
  onUpdateContent: (id: string, content: Record<string, any>) => void;
  onUpdateStyle: (id: string, style: EmailBlockStyle) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  if (!block) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center text-[#7A766F]">
        <div className="w-12 h-12 rounded-full bg-[#1B1C22] border border-[#2E2F3A] flex items-center justify-center mb-3 text-[#D8BD83]/50">
          <Palette className="w-5 h-5" />
        </div>
        <h4 className="text-sm font-semibold text-[#D4CEC3] mb-1">No Block Selected</h4>
        <p className="text-xs text-[#807C74] max-w-[200px]">
          Click any card on the canvas or sidebar to inspect and customize its properties.
        </p>
      </div>
    );
  }

  const content = block.content || {};
  const style = block.style || {};

  const handleFieldChange = (key: string, value: any) => {
    onUpdateContent(block.id, { ...content, [key]: value });
  };

  const handleStyleChange = (key: keyof EmailBlockStyle, value: any) => {
    onUpdateStyle(block.id, { ...style, [key]: value });
  };

  const insertVariableIntoField = (fieldKey: string, variable: string) => {
    const current = String(content[fieldKey] || "");
    const updated = current ? `${current} {{${variable}}}` : `{{${variable}}}`;
    handleFieldChange(fieldKey, updated);
  };

  return (
    <div className="space-y-6 text-xs text-[#DDD8CE]">
      {/* Block Header & Quick Actions */}
      <div className="flex items-center justify-between pb-3 border-b border-[#2C2D38]">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-[#D8BD83] uppercase">
            Block Properties
          </span>
          <h3 className="text-sm font-bold text-[#F4EAD8] capitalize">{block.type}</h3>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onMoveUp(block.id)}
            className="p-1.5 rounded bg-[#202129] hover:bg-[#2C2D37] text-[#9E9A92] hover:text-[#F4EAD8] transition-colors"
            title="Move Up"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onMoveDown(block.id)}
            className="p-1.5 rounded bg-[#202129] hover:bg-[#2C2D37] text-[#9E9A92] hover:text-[#F4EAD8] transition-colors"
            title="Move Down"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDuplicate(block.id)}
            className="p-1.5 rounded bg-[#202129] hover:bg-[#2C2D37] text-[#9E9A92] hover:text-[#F4EAD8] transition-colors"
            title="Duplicate Block"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(block.id)}
            className="p-1.5 rounded bg-red-950/60 hover:bg-red-900 border border-red-800/40 text-red-200 transition-colors"
            title="Delete Block"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content Form Fields */}
      <div className="space-y-4">
        <h4 className="text-[11px] font-bold tracking-wider text-[#9E9A92] uppercase flex items-center gap-1.5">
          <Code className="w-3.5 h-3.5 text-[#D8BD83]" />
          Content & Texts
        </h4>

        {/* Dynamic Fields by Type */}
        {block.type === "hero" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Tagline</label>
              <input
                type="text"
                value={content.tagline || ""}
                onChange={(e) => handleFieldChange("tagline", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Title</label>
              <input
                type="text"
                value={content.title || ""}
                onChange={(e) => handleFieldChange("title", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Subtitle</label>
              <textarea
                rows={2}
                value={content.subtitle || ""}
                onChange={(e) => handleFieldChange("subtitle", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] resize-none"
              />
            </div>
          </>
        )}

        {block.type === "greeting" && (
          <>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[11px] text-[#A6A196]">Salutation</label>
                <div className="flex gap-1">
                  <button
                    onClick={() => insertVariableIntoField("salutation", "name")}
                    className="text-[10px] text-[#D8BD83] hover:underline"
                  >
                    + {"{{name}}"}
                  </button>
                  <button
                    onClick={() => insertVariableIntoField("salutation", "first_name")}
                    className="text-[10px] text-[#D8BD83] hover:underline"
                  >
                    + {"{{first_name}}"}
                  </button>
                </div>
              </div>
              <input
                type="text"
                value={content.salutation || ""}
                onChange={(e) => handleFieldChange("salutation", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Opening Statement</label>
              <textarea
                rows={3}
                value={content.openingStatement || ""}
                onChange={(e) => handleFieldChange("openingStatement", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] resize-none"
              />
            </div>
          </>
        )}

        {block.type === "heading" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Heading Text</label>
              <input
                type="text"
                value={content.text || ""}
                onChange={(e) => handleFieldChange("text", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Subtext (Optional)</label>
              <input
                type="text"
                value={content.subtext || ""}
                onChange={(e) => handleFieldChange("subtext", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
          </>
        )}

        {block.type === "text" && (
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] text-[#A6A196]">Body Message</label>
              <button
                onClick={() => insertVariableIntoField("text", "name")}
                className="text-[10px] text-[#D8BD83] hover:underline"
              >
                + {"{{name}}"}
              </button>
            </div>
            <textarea
              rows={5}
              value={content.text || ""}
              onChange={(e) => handleFieldChange("text", e.target.value)}
              className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] resize-none"
            />
          </div>
        )}

        {block.type === "appointment" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Button Label</label>
              <input
                type="text"
                value={content.buttonLabel || ""}
                onChange={(e) => handleFieldChange("buttonLabel", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Button URL</label>
              <input
                type="text"
                value={content.buttonUrl || ""}
                onChange={(e) => handleFieldChange("buttonUrl", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
          </>
        )}

        {block.type === "portfolio" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Allocated Country / Character</label>
              <input
                type="text"
                value={content.country || content.portfolio || ""}
                onChange={(e) => {
                  handleFieldChange("country", e.target.value);
                  handleFieldChange("portfolio", e.target.value);
                }}
                placeholder="{{country}} or Country Name"
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Assigned Committee</label>
              <input
                type="text"
                value={content.committeeName || ""}
                onChange={(e) => handleFieldChange("committeeName", e.target.value)}
                placeholder="{{committee}} or Committee Name"
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Delegation Type</label>
              <input
                type="text"
                value={content.delegationType || ""}
                onChange={(e) => handleFieldChange("delegationType", e.target.value)}
                placeholder="Single Delegation / Double Delegation"
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Committee Agenda</label>
              <textarea
                rows={2}
                value={content.agenda || ""}
                onChange={(e) => handleFieldChange("agenda", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] resize-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Executive Dais / Chairs</label>
              <input
                type="text"
                value={content.executiveBoard || ""}
                onChange={(e) => handleFieldChange("executiveBoard", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Position Paper Deadline</label>
              <input
                type="text"
                value={content.positionPaperDue || ""}
                onChange={(e) => handleFieldChange("positionPaperDue", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Button Label & Link</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={content.buttonLabel || ""}
                  onChange={(e) => handleFieldChange("buttonLabel", e.target.value)}
                  placeholder="Button Label"
                  className="w-full px-2 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
                />
                <input
                  type="text"
                  value={content.buttonUrl || ""}
                  onChange={(e) => handleFieldChange("buttonUrl", e.target.value)}
                  placeholder="{{portfolio_url}}"
                  className="w-full px-2 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
                />
              </div>
            </div>
          </>
        )}

        {block.type === "benefits" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Title</label>
              <input
                type="text"
                value={content.title || ""}
                onChange={(e) => handleFieldChange("title", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Description</label>
              <textarea
                rows={3}
                value={content.description || ""}
                onChange={(e) => handleFieldChange("description", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] resize-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Button Label</label>
              <input
                type="text"
                value={content.buttonLabel || ""}
                onChange={(e) => handleFieldChange("buttonLabel", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
          </>
        )}

        {block.type === "award" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Award Title</label>
              <input
                type="text"
                value={content.title || ""}
                onChange={(e) => handleFieldChange("title", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Prize / Cash Stipend</label>
              <input
                type="text"
                value={content.prize || ""}
                onChange={(e) => handleFieldChange("prize", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Award Description</label>
              <textarea
                rows={2}
                value={content.description || ""}
                onChange={(e) => handleFieldChange("description", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] resize-none"
              />
            </div>
          </>
        )}

        {block.type === "schedule" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Schedule Title</label>
              <input
                type="text"
                value={content.title || ""}
                onChange={(e) => handleFieldChange("title", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Dates</label>
              <input
                type="text"
                value={content.date || ""}
                onChange={(e) => handleFieldChange("date", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Reporting Time</label>
              <input
                type="text"
                value={content.time || ""}
                onChange={(e) => handleFieldChange("time", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Venue</label>
              <input
                type="text"
                value={content.venue || ""}
                onChange={(e) => handleFieldChange("venue", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
          </>
        )}

        {block.type === "button" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Button Label</label>
              <input
                type="text"
                value={content.label || ""}
                onChange={(e) => handleFieldChange("label", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Destination URL</label>
              <input
                type="text"
                value={content.url || ""}
                onChange={(e) => handleFieldChange("url", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
          </>
        )}

        {block.type === "image" && (
          <>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Image URL (https://)</label>
              <input
                type="text"
                value={content.url || ""}
                onChange={(e) => handleFieldChange("url", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A6A196] mb-1">Alt Description</label>
              <input
                type="text"
                value={content.alt || ""}
                onChange={(e) => handleFieldChange("alt", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
              />
            </div>
          </>
        )}

        {block.type === "pdf_attachment" && (
          <div>
            <label className="block text-[11px] text-[#A6A196] mb-1">Attached Filename</label>
            <input
              type="text"
              value={content.filename || ""}
              onChange={(e) => handleFieldChange("filename", e.target.value)}
              className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
            />
          </div>
        )}

        {block.type === "footer" && (
          <div>
            <label className="block text-[11px] text-[#A6A196] mb-1">Footer Motto</label>
            <input
              type="text"
              value={content.text || ""}
              onChange={(e) => handleFieldChange("text", e.target.value)}
              className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
            />
          </div>
        )}
      </div>

      {/* Alignment & Styling */}
      <div className="space-y-4 pt-4 border-t border-[#2C2D38]">
        <h4 className="text-[11px] font-bold tracking-wider text-[#9E9A92] uppercase flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-[#D8BD83]" />
          Visual Styles
        </h4>

        <div>
          <label className="block text-[11px] text-[#A6A196] mb-1.5">Text Alignment</label>
          <div className="flex gap-1.5 bg-[#17181F] p-1 rounded-md border border-[#2D2E39]">
            {(["left", "center", "right"] as const).map((align) => (
              <button
                key={align}
                onClick={() => handleStyleChange("alignment", align)}
                className={`flex-1 py-1 flex items-center justify-center rounded transition-colors ${
                  style.alignment === align
                    ? "bg-[#D8BD83] text-black font-bold"
                    : "text-[#88837A] hover:text-[#F4EAD8]"
                }`}
              >
                {align === "left" && <AlignLeft className="w-3.5 h-3.5" />}
                {align === "center" && <AlignCenter className="w-3.5 h-3.5" />}
                {align === "right" && <AlignRight className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] text-[#A6A196] mb-1">Background</label>
            <input
              type="text"
              placeholder="#FFFFFF"
              value={style.background || ""}
              onChange={(e) => handleStyleChange("background", e.target.value)}
              className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] font-mono text-[11px]"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#A6A196] mb-1">Text Color</label>
            <input
              type="text"
              placeholder="#111216"
              value={style.color || ""}
              onChange={(e) => handleStyleChange("color", e.target.value)}
              className="w-full px-2.5 py-1.5 rounded bg-[#181920] border border-[#30313C] focus:border-[#D8BD83] outline-none text-[#F4EAD8] font-mono text-[11px]"
            />
          </div>
        </div>
      </div>

      {/* Available Variables Cheat Sheet */}
      <div className="pt-4 border-t border-[#2C2D38] space-y-2">
        <h4 className="text-[10px] font-bold tracking-widest text-[#8A857D] uppercase flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#D8BD83]" />
          Recipient Tags
        </h4>
        <div className="flex flex-wrap gap-1">
          {ALLOWED_VARIABLES.map((v) => (
            <button
              key={v}
              onClick={() => {
                // Insert into primary field if text/heading/button
                if (content.text !== undefined) insertVariableIntoField("text", v);
                else if (content.title !== undefined) insertVariableIntoField("title", v);
                else if (content.salutation !== undefined) insertVariableIntoField("salutation", v);
              }}
              className="px-2 py-0.5 rounded bg-[#202128] hover:bg-[#D8BD83]/20 hover:text-[#D8BD83] border border-[#333440] text-[10px] text-[#A6A196] font-mono transition-colors"
              title={VARIABLE_DESCRIPTIONS[v as PersonalisationVariable]?.label}
            >
              {"{{" + v + "}}"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
