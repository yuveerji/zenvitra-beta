import React from "react";
import Link from "next/link";
import ZenithNavHeader from "@/components/mail-studio/ZenithNavHeader";
import { getEmailTemplates } from "@/lib/mail-storage";
import {
  Paintbrush,
  Sparkles,
  ArrowRight,
  BookTemplate,
  Layers,
  FileText,
  BadgeCheck,
  SendHorizontal,
} from "lucide-react";

export const metadata = {
  title: "Template Library | Zenith Mail Studio",
  description: "12 ready-to-use Zenith MUN 2026 conference email templates.",
};

export default async function TemplatesLibraryPage() {
  const templates = await getEmailTemplates();

  const categories = Array.from(new Set(templates.map((t) => t.category)));

  return (
    <div className="min-h-screen bg-[#111216] text-[#F4EAD8] flex flex-col">
      <ZenithNavHeader
        activeTab="template library"
        actions={
          <Link
            href="/mail-studio/builder/new"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D8BD83] hover:bg-[#C8AD73] text-black text-xs font-bold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>New Custom Template</span>
          </Link>
        }
      />

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D8BD83] mb-1">
            <BookTemplate className="w-4 h-4" />
            Conference Repository
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#F4EAD8]">
            Zenith Email Template Library
          </h2>
          <p className="text-xs text-[#9E9A92] mt-1 max-w-2xl">
            Pre-engineered with Zenith's Obsidian Black × Champagne Gold visual identity. Personalised variables, appointment links, and responsive tables are built into every design.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map((t) => (
            <div
              key={t.id}
              className="bg-[#171821] border border-[#2B2C37] hover:border-[#D8BD83]/50 rounded-xl p-5 shadow-xl transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-[#20212B] text-[#D8BD83] border border-[#343545]">
                    {t.category}
                  </span>
                  <span className="text-[10px] text-[#78746C] font-mono">
                    {t.design?.blocks?.length || 0} Blocks
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#F4EAD8] font-serif group-hover:text-[#D8BD83] transition-colors">
                    {t.name}
                  </h3>
                  <p className="text-xs text-[#948F86] mt-1 line-clamp-2">
                    Subject: <span className="font-mono text-[11px] text-[#C2BDB2]">{t.subject}</span>
                  </p>
                </div>

                {t.preheader && (
                  <p className="text-[11px] text-[#6E6A63] italic line-clamp-1">
                    "{t.preheader}"
                  </p>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-[#242531] flex items-center justify-between gap-2">
                <Link
                  href={`/mail-studio/campaigns?templateId=${t.id}`}
                  className="text-xs text-[#A8A49C] hover:text-[#F4EAD8] flex items-center gap-1 transition-colors"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  <span>Send As Campaign</span>
                </Link>

                <Link
                  href={`/mail-studio/builder/${t.id}`}
                  className="px-3 py-1.5 rounded-lg bg-[#D8BD83] hover:bg-[#C8AD73] text-black text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Paintbrush className="w-3 h-3" />
                  <span>Edit in Studio</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
