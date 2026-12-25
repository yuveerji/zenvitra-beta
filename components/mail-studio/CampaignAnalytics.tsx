"use client";

import React, { useState, useEffect } from "react";
import type { EmailStats, EmailDelivery } from "@/types/email";
import {
  BarChart3,
  TrendingUp,
  CheckCircle2,
  MailCheck,
  MousePointerClick,
  AlertTriangle,
  Send,
  Eye,
  Filter,
} from "lucide-react";

export function CampaignAnalytics({ campaignId }: { campaignId?: string }) {
  const [stats, setStats] = useState<EmailStats>({
    sent: 0,
    delivered: 0,
    unique_opens: 0,
    unique_clicks: 0,
    bounced: 0,
    complaints: 0,
    delivery_rate: 0,
    open_rate: 0,
    click_rate: 0,
  });
  const [deliveries, setDeliveries] = useState<EmailDelivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    async function fetchAnalytics() {
      setLoading(true);
      try {
        const res = await fetch("/api/mail/campaigns");
        if (res.ok) {
          const data = await res.json();
          const campaigns = data.campaigns || [];
          if (campaignId) {
            const current = campaigns.find((c: any) => c.id === campaignId);
            if (current && current.stats) {
              setStats(current.stats);
            }
          } else {
            // Aggregate all campaigns
            const totalStats = campaigns.reduce(
              (acc: any, c: any) => {
                const s = c.stats || {};
                acc.sent += s.sent || 0;
                acc.delivered += s.delivered || 0;
                acc.unique_opens += s.unique_opens || 0;
                acc.unique_clicks += s.unique_clicks || 0;
                acc.bounced += s.bounced || 0;
                acc.complaints += s.complaints || 0;
                return acc;
              },
              {
                sent: 0,
                delivered: 0,
                unique_opens: 0,
                unique_clicks: 0,
                bounced: 0,
                complaints: 0,
              }
            );

            const deliveryRate =
              totalStats.sent > 0 ? (totalStats.delivered / totalStats.sent) * 100 : 0;
            const openRate =
              totalStats.delivered > 0
                ? (totalStats.unique_opens / totalStats.delivered) * 100
                : 0;
            const clickRate =
              totalStats.unique_opens > 0
                ? (totalStats.unique_clicks / totalStats.unique_opens) * 100
                : 0;

            setStats({
              ...totalStats,
              delivery_rate: Math.round(deliveryRate * 10) / 10,
              open_rate: Math.round(openRate * 10) / 10,
              click_rate: Math.round(clickRate * 10) / 10,
            });
          }
        }
      } catch (err) {
        console.error("Failed to load campaign analytics:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, [campaignId]);

  return (
    <div className="space-y-6 text-xs text-[#DDD8CE]">
      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Sent */}
        <div className="bg-[#171821] border border-[#2A2B37] rounded-xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#8A857D] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Dispatched</span>
            <Send className="w-4 h-4 text-[#D8BD83]" />
          </div>
          <div className="text-2xl font-bold font-serif text-[#F4EAD8]">{stats.sent}</div>
          <div className="text-[10px] text-[#7A766E] mt-1">Live messages processed</div>
        </div>

        {/* Delivered */}
        <div className="bg-[#171821] border border-[#2A2B37] rounded-xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#8A857D] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Delivered</span>
            <MailCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-serif text-[#F4EAD8]">
            {stats.delivered}
            <span className="text-xs font-sans text-emerald-400 ml-2">
              ({stats.delivery_rate}%)
            </span>
          </div>
          <div className="text-[10px] text-[#7A766E] mt-1">Recipient mailserver accepted</div>
        </div>

        {/* Unique Opens */}
        <div className="bg-[#171821] border border-[#2A2B37] rounded-xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#8A857D] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Unique Opens</span>
            <Eye className="w-4 h-4 text-[#D8BD83]" />
          </div>
          <div className="text-2xl font-bold font-serif text-[#F4EAD8]">
            {stats.unique_opens}
            <span className="text-xs font-sans text-[#D8BD83] ml-2">
              ({stats.open_rate}%)
            </span>
          </div>
          <div className="text-[10px] text-[#7A766E] mt-1">Estimated open engagement</div>
        </div>

        {/* Unique Clicks */}
        <div className="bg-[#171821] border border-[#2A2B37] rounded-xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-[#8A857D] mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Unique Clicks</span>
            <MousePointerClick className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold font-serif text-[#F4EAD8]">
            {stats.unique_clicks}
            <span className="text-xs font-sans text-sky-400 ml-2">
              ({stats.click_rate}%)
            </span>
          </div>
          <div className="text-[10px] text-[#7A766E] mt-1">Verified CTA button actions</div>
        </div>
      </div>

      {/* Visual Campaign Funnel */}
      <div className="bg-[#171821] border border-[#2B2C37] rounded-xl p-6 shadow-xl">
        <h3 className="text-sm font-bold text-[#F4EAD8] font-serif mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#D8BD83]" />
          Campaign Conversion Funnel
        </h3>

        <div className="space-y-4">
          {/* Sent */}
          <div>
            <div className="flex justify-between text-xs mb-1 font-semibold">
              <span className="text-[#C8C3B8]">1. Sent (Accepted by Resend Gateway)</span>
              <span className="font-mono text-[#F4EAD8]">{stats.sent}</span>
            </div>
            <div className="h-3 w-full bg-[#111216] rounded-full overflow-hidden border border-[#2A2B35]">
              <div className="h-full bg-[#D8BD83] rounded-full" style={{ width: "100%" }} />
            </div>
          </div>

          {/* Delivered */}
          <div>
            <div className="flex justify-between text-xs mb-1 font-semibold">
              <span className="text-[#C8C3B8]">2. Delivered (Inboxes Reached)</span>
              <span className="font-mono text-emerald-400">
                {stats.delivered} ({stats.delivery_rate}%)
              </span>
            </div>
            <div className="h-3 w-full bg-[#111216] rounded-full overflow-hidden border border-[#2A2B35]">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(stats.delivery_rate, 4)}%` }}
              />
            </div>
          </div>

          {/* Opened */}
          <div>
            <div className="flex justify-between text-xs mb-1 font-semibold">
              <span className="text-[#C8C3B8]">3. Opened (Viewed by Delegates & Officers)</span>
              <span className="font-mono text-[#D8BD83]">
                {stats.unique_opens} ({stats.open_rate}%)
              </span>
            </div>
            <div className="h-3 w-full bg-[#111216] rounded-full overflow-hidden border border-[#2A2B35]">
              <div
                className="h-full bg-[#D8BD83] rounded-full transition-all duration-500"
                style={{ width: `${Math.max(stats.open_rate, 4)}%` }}
              />
            </div>
          </div>

          {/* Clicked */}
          <div>
            <div className="flex justify-between text-xs mb-1 font-semibold">
              <span className="text-[#C8C3B8]">4. Clicked (Appointment & Dossier Actions)</span>
              <span className="font-mono text-sky-400">
                {stats.unique_clicks} ({stats.click_rate}%)
              </span>
            </div>
            <div className="h-3 w-full bg-[#111216] rounded-full overflow-hidden border border-[#2A2B35]">
              <div
                className="h-full bg-sky-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(stats.click_rate, 4)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#23242F] flex flex-wrap items-center justify-between text-[11px] text-[#7A766F]">
          <span>Privacy note: Open tracking is estimated via RFC image beacons. Clicks reflect verified interactions.</span>
          <span className="text-[#D8BD83]">Bounces: {stats.bounced} · Complaints: {stats.complaints}</span>
        </div>
      </div>
    </div>
  );
}
