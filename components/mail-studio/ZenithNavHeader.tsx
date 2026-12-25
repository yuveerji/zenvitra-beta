"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Paintbrush,
  BookTemplate,
  SendHorizontal,
  Paperclip,
  BarChart3,
  FileCode2,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/mail-studio", label: "Dashboard", icon: LayoutDashboard },
  { href: "/mail-studio/builder/new", label: "Email Builder", icon: Paintbrush },
  { href: "/mail-studio/templates", label: "Template Library", icon: BookTemplate },
  { href: "/mail-studio/campaigns", label: "Campaigns", icon: SendHorizontal },
  { href: "/mail-studio/attachments", label: "Attachments", icon: Paperclip },
  { href: "/mail-studio/analytics", label: "Analytics", icon: BarChart3 },
];

export default function ZenithNavHeader({
  activeTab,
  actions,
}: {
  activeTab?: string;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <header className="border-b border-[#2A2B33] bg-[#111216] sticky top-0 z-40">
      {/* Top Banner */}
      <div className="px-6 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1F26]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-[#1B1C21] border border-[#D8BD83]/40 flex items-center justify-center font-serif text-[#D8BD83] font-bold text-lg shadow-sm">
            Z
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-wider text-[#F4EAD8] font-serif">
                ZENITH MAIL STUDIO
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-widest bg-[#D8BD83]/15 text-[#D8BD83] border border-[#D8BD83]/30 uppercase">
                Admin Console
              </span>
            </div>
            <p className="text-[11px] text-[#A39E93] tracking-wide">
              Zenith MUN 2026 · Premier Edition · Powered by Zenvitra
            </p>
          </div>
        </div>

        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      {/* Navigation Submenu */}
      <div className="px-6 flex items-center justify-between overflow-x-auto scrollbar-none">
        <nav className="flex items-center gap-1 py-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeTab === item.label.toLowerCase() ||
              pathname === item.href ||
              (item.href !== "/mail-studio" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold rounded-t-md transition-all border-b-2 whitespace-nowrap ${
                  isActive
                    ? "border-[#D8BD83] text-[#D8BD83] bg-[#1B1C21]"
                    : "border-transparent text-[#9E9A92] hover:text-[#F4EAD8] hover:bg-[#181920]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#D8BD83]" : "text-[#7E7A73]"}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2 text-[11px] text-[#8A857D] font-mono">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Resend Gateway Ready</span>
        </div>
      </div>
    </header>
  );
}
