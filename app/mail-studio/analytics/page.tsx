import React from "react";
import ZenithNavHeader from "@/components/mail-studio/ZenithNavHeader";
import { CampaignAnalytics } from "@/components/mail-studio/CampaignAnalytics";
import { BarChart3, TrendingUp, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Campaign Analytics | Zenith Mail Studio",
  description: "Engagement, delivery, and click analytics for Zenith MUN 2026.",
};

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#111216] text-[#F4EAD8] flex flex-col">
      <ZenithNavHeader activeTab="analytics" />

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D8BD83] mb-1">
            <BarChart3 className="w-4 h-4" />
            Performance Intelligence
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#F4EAD8]">
            Delivery & Engagement Analytics
          </h2>
          <p className="text-xs text-[#9E9A92] mt-1 max-w-2xl">
            Live delivery audits, unique open tracking, and appointment letter click events powered by Resend webhooks.
          </p>
        </div>

        <CampaignAnalytics />
      </main>
    </div>
  );
}
