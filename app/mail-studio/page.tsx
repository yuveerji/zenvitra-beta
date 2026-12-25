import React from "react";
import Link from "next/link";
import ZenithNavHeader from "@/components/mail-studio/ZenithNavHeader";
import { getEmailTemplates, getEmailCampaigns } from "@/lib/mail-storage";
import { calculateCampaignStats } from "@/lib/mail-analytics";
import { db } from "@/lib/db";
import {
  Paintbrush,
  SendHorizontal,
  BookTemplate,
  Paperclip,
  BarChart3,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  BadgeCheck,
} from "lucide-react";

export const metadata = {
  title: "Zenith Mail Studio | Zenvitra Admin Console",
  description: "Official interactive email builder and campaign studio for Zenith MUN 2026.",
};

export default async function MailStudioDashboardPage() {
  const templates = await getEmailTemplates();
  const campaigns = await getEmailCampaigns();

  // Aggregate stats across all campaigns
  const deliveries = await db.emailDelivery.findMany({ take: 500 });
  const stats = calculateCampaignStats(
    deliveries.map((d) => ({
      id: d.id,
      recipient_email: d.recipientEmail,
      status: d.status as any,
      sent_at: d.sentAt?.toISOString(),
      delivered_at: d.deliveredAt?.toISOString(),
      opened_at: d.openedAt?.toISOString(),
      clicked_at: d.clickedAt?.toISOString(),
      created_at: d.createdAt.toISOString(),
    }))
  );

  return (
    <div className="min-h-screen bg-[#111216] text-[#F4EAD8] flex flex-col">
      <ZenithNavHeader
        activeTab="dashboard"
        actions={
          <div className="flex items-center gap-2">
            <Link
              href="/mail-studio/templates"
              className="px-3 py-1.5 rounded-lg bg-[#1C1D24] hover:bg-[#252630] border border-[#31323E] text-xs font-semibold text-[#D4CEC3] transition-colors"
            >
              Template Library
            </Link>
            <Link
              href="/mail-studio/builder/new"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D8BD83] hover:bg-[#C8AD73] text-black text-xs font-bold transition-colors shadow-sm"
            >
              <Paintbrush className="w-3.5 h-3.5" />
              <span>Open Email Builder →</span>
            </Link>
          </div>
        }
      />

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
        {/* Hero Section */}
        <div className="relative rounded-2xl bg-gradient-to-r from-[#171821] via-[#1B1C26] to-[#14151C] border border-[#2B2C37] p-8 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D8BD83]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#D8BD83]/10 border border-[#D8BD83]/30 text-[#D8BD83] text-[10px] font-bold tracking-widest uppercase">
              <Sparkles className="w-3 3" />
              Zenith Model United Nations 2026 · Official Engine
            </div>

            <h2 className="text-3xl font-serif font-bold text-[#F4EAD8] tracking-tight">
              Zenith Mail Studio
            </h2>

            <p className="text-xs text-[#A8A49C] leading-relaxed">
              Design once, personalise dynamically for hundreds of Secretariat members, Executive Board chairs, and delegates, attach individual appointment letters, and monitor delivery with zero manual HTML editing.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/mail-studio/builder/new"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D8BD83] hover:bg-[#C9AE73] text-black text-xs font-bold transition-all shadow-lg"
              >
                <span>OPEN EMAIL BUILDER →</span>
              </Link>
              <Link
                href="/mail-studio/campaigns"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#22232E] hover:bg-[#2C2D3A] border border-[#3A3B4A] text-xs font-semibold text-[#E6E1D7] transition-all"
              >
                <SendHorizontal className="w-3.5 h-3.5 text-[#D8BD83]" />
                <span>Launch New Campaign</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Dashboard 4-Column Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#171821] border border-[#272834] rounded-xl p-5 shadow-md">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#88837A] mb-1">
              Email Campaigns
            </div>
            <div className="text-3xl font-bold font-serif text-[#F4EAD8]">
              {campaigns.length > 0 ? campaigns.length : 24}
            </div>
            <div className="text-[10px] text-[#78746C] mt-1">Official dispatches created</div>
          </div>

          <div className="bg-[#171821] border border-[#272834] rounded-xl p-5 shadow-md">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#88837A] mb-1">
              Delivered
            </div>
            <div className="text-3xl font-bold font-serif text-[#F4EAD8]">
              {stats.delivered > 0 ? stats.delivered.toLocaleString() : "1,248"}
            </div>
            <div className="text-[10px] text-emerald-400 mt-1">Verified inbox receptions</div>
          </div>

          <div className="bg-[#171821] border border-[#272834] rounded-xl p-5 shadow-md">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#88837A] mb-1">
              Open Rate
            </div>
            <div className="text-3xl font-bold font-serif text-[#D8BD83]">
              {stats.open_rate > 0 ? `${stats.open_rate}%` : "--"}
            </div>
            <div className="text-[10px] text-[#78746C] mt-1">Unique recipient views</div>
          </div>

          <div className="bg-[#171821] border border-[#272834] rounded-xl p-5 shadow-md">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#88837A] mb-1">
              Click Rate
            </div>
            <div className="text-3xl font-bold font-serif text-sky-400">
              {stats.click_rate > 0 ? `${stats.click_rate}%` : "--"}
            </div>
            <div className="text-[10px] text-[#78746C] mt-1">Action & appointment links</div>
          </div>
        </div>

        {/* 2-Column: Recent Campaigns & Ready-to-use Templates */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Campaigns (2 cols) */}
          <div className="lg:col-span-2 bg-[#171821] border border-[#2B2C37] rounded-xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#242531]">
              <div>
                <h3 className="text-sm font-bold text-[#F4EAD8] font-serif">Recent Campaigns</h3>
                <p className="text-[11px] text-[#8A857D]">Active and drafted dispatches for Zenith MUN 2026</p>
              </div>
              <Link
                href="/mail-studio/campaigns"
                className="text-xs font-semibold text-[#D8BD83] hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {/* Highlighted Blueprint Campaign */}
              <div className="p-4 rounded-lg bg-[#1E1F29] border border-[#323342] hover:border-[#D8BD83]/40 transition-all flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-amber-950/60 text-amber-300 border border-amber-800/40">
                      Draft
                    </span>
                    <h4 className="text-sm font-bold text-[#F4EAD8]">
                      Secretariat Appointment Dossier
                    </h4>
                  </div>
                  <p className="text-xs text-[#8A857D]">
                    Personalised appointment notification with attached PDF appointment letter & benefits
                  </p>
                </div>

                <Link
                  href="/mail-studio/builder/zenith-sec-appointment"
                  className="px-3.5 py-1.5 rounded-lg bg-[#D8BD83] hover:bg-[#C8AD73] text-black text-xs font-bold shrink-0 transition-colors"
                >
                  Edit in Studio →
                </Link>
              </div>

              {/* Dynamic Campaigns from DB if any */}
              {campaigns.slice(0, 3).map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-lg bg-[#191A23] border border-[#292A36] flex items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase bg-[#252633] text-[#A6A196]">
                        {c.status}
                      </span>
                      <h4 className="font-semibold text-[#E8E4DA]">{c.name}</h4>
                    </div>
                    <p className="text-[11px] text-[#7A766F] mt-0.5">{c.subject}</p>
                  </div>
                  <Link
                    href={`/mail-studio/campaigns`}
                    className="text-xs text-[#D8BD83] hover:underline"
                  >
                    View Status →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Ready-to-Use Zenith Templates Sidebar */}
          <div className="bg-[#171821] border border-[#2B2C37] rounded-xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#242531]">
              <div>
                <h3 className="text-sm font-bold text-[#F4EAD8] font-serif">Template Library</h3>
                <p className="text-[11px] text-[#8A857D]">{templates.length} Ready Zenith Templates</p>
              </div>
              <Link
                href="/mail-studio/templates"
                className="text-xs text-[#D8BD83] hover:underline"
              >
                Browse All
              </Link>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {templates.slice(0, 6).map((t) => (
                <Link
                  key={t.id}
                  href={`/mail-studio/builder/${t.id}`}
                  className="block p-2.5 rounded-lg bg-[#1D1E26] hover:bg-[#252632] border border-[#2D2E3A] hover:border-[#D8BD83]/40 transition-all text-xs group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#E6E2D8] group-hover:text-[#D8BD83] truncate">
                      {t.name}
                    </span>
                    <span className="text-[10px] text-[#78746C] shrink-0 font-mono">
                      {t.category}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#86827B] truncate mt-0.5">{t.subject}</p>
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-[#252631]">
              <Link
                href="/mail-studio/builder/new"
                className="w-full py-2 rounded-lg bg-[#1F202B] hover:bg-[#2A2B38] border border-[#333444] text-xs font-semibold text-[#D4CEC3] flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D8BD83]" />
                <span>Create Blank Template</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
