"use client";

import React from "react";
import type { EmailBlockType, EmailBlock } from "@/types/email";
import {
  Sparkles,
  Heading,
  AlignLeft,
  Image as ImageIcon,
  UserCheck,
  Award,
  Calendar,
  Layers,
  Columns,
  MousePointerClick,
  Minus,
  Share2,
  FileText,
  BadgeCheck,
  User,
  ShieldAlert,
  Globe,
} from "lucide-react";

export const BLOCK_DEFAULTS: Record<EmailBlockType, any> = {
  hero: {
    tagline: "ZENITH MODEL UNITED NATIONS 2026",
    title: "Your Zenith Journey Begins",
    subtitle: "Official communications from the Secretariat Directorate",
  },
  heading: {
    text: "A New Chapter in Sovereign Diplomacy",
    subtext: "Deliberation, leadership and global strategy",
  },
  text: {
    text: "Write your custom message here. You can interpolate variables like {{name}} or {{department}} directly.",
  },
  greeting: {
    salutation: "Dear {{name}},",
    openingStatement: "We are honored to confirm your official credentials for Zenith MUN 2026.",
  },
  image: {
    url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80",
    alt: "Zenith MUN Conference Assembly",
    caption: "Zenith Grand Convention Assembly & Plenary",
  },
  appointment: {
    buttonLabel: "DOWNLOAD APPOINTMENT LETTER",
    buttonUrl: "{{appointment_url}}",
  },
  portfolio: {
    country: "{{country}}",
    portfolio: "{{portfolio}}",
    delegationType: "Single Delegation",
    committeeName: "{{committee}}",
    agenda: "Evaluating Geopolitical Conflict Resolution Mechanisms & Multilateral Sanctions Protocols.",
    executiveBoard: "Chairpersons & Directors",
    positionPaperDue: "48 Hours prior to Day 1 plenary sessions",
    ropType: "Zenith Sovereign Diplomatic Rules (UNA-USA Modified)",
    buttonLabel: "ACCESS PORTFOLIO DOSSIER & STUDY GUIDE",
    buttonUrl: "{{portfolio_url}}",
  },
  benefits: {
    title: "Your Secretariat Privileges & Entitlements",
    description: "Explore your diplomatic accreditation, executive dining, and official certifications.",
    buttonLabel: "VIEW BENEFITS MATRIX",
    buttonUrl: "{{benefits_url}}",
  },
  award: {
    title: "Best Secretariat Member / Diplomat",
    prize: "₹5,000 & Sovereign Shield",
    description: "In recognition of outstanding dedication, diplomatic acumen, and leadership.",
    buttonLabel: "VERIFY & VIEW CERTIFICATE",
    buttonUrl: "{{certificate_url}}",
  },
  schedule: {
    title: "Conference Session Schedule",
    date: "Saturday, 21st March 2026",
    time: "08:30 AM IST sharp",
    venue: "Zenith Grand Convention Centre, New Delhi",
  },
  committee: {
    committeeName: "United Nations Security Council (UNSC)",
    agenda: "Modernizing Global Conflict Resolution Mechanisms & Multilateral Sanctions Protocols.",
    executiveBoard: "Chairpersons & Directors",
  },
  profile: {},
  button: {
    label: "EXPLORE ZENITH PORTAL",
    url: "https://zenvitra.xyz",
  },
  twocolumn: {
    leftTitle: "Diplomatic Protocol",
    leftText: "Strict adherence to UN parliamentary rules and formal dress code.",
    rightTitle: "Delegate Support",
    rightText: "24/7 technical desk and Secretariat hotline assistance.",
  },
  pdf_attachment: {
    filename: "Official_Appointment_Letter_{{application_id}}.pdf",
    size: "1.4 MB",
  },
  divider: {},
  social: {
    instagram: "https://instagram.com/zenvitra",
    linkedin: "https://linkedin.com/company/zenvitra",
    website: "https://zenvitra.xyz",
  },
  footer: {
    text: "Beyond the ordinary. Empowering future global leaders through sovereign diplomacy.",
  },
};

interface BlockDefinition {
  type: EmailBlockType;
  label: string;
  category: "Structure" | "Personalised Cards" | "Media & CTAs" | "Details";
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const BLOCK_CATALOG: BlockDefinition[] = [
  // Structure
  {
    type: "hero",
    label: "Hero Banner",
    category: "Structure",
    description: "Obsidian header with Gold typography",
    icon: Sparkles,
  },
  {
    type: "greeting",
    label: "Greeting Block",
    category: "Structure",
    description: "Personalised salutation with dynamic name",
    icon: UserCheck,
  },
  {
    type: "heading",
    label: "Section Heading",
    category: "Structure",
    description: "Serif headline and subtitle",
    icon: Heading,
  },
  {
    type: "text",
    label: "Body Text",
    category: "Structure",
    description: "Email-safe typography with linebreaks",
    icon: AlignLeft,
  },
  {
    type: "divider",
    label: "Gold Divider",
    category: "Structure",
    description: "Subtle gold accent line",
    icon: Minus,
  },
  {
    type: "footer",
    label: "Sovereign Footer",
    category: "Structure",
    description: "Official Zenvitra conference footer",
    icon: Layers,
  },

  // Personalised Cards
  {
    type: "portfolio",
    label: "Portfolio Space",
    category: "Personalised Cards",
    description: "Allocated Country, Mandate, Dais & Deadlines",
    icon: Globe,
  },
  {
    type: "appointment",
    label: "Appointment Card",
    category: "Personalised Cards",
    description: "Official dossier with designation & ref ID",
    icon: BadgeCheck,
  },
  {
    type: "benefits",
    label: "Benefits Card",
    category: "Personalised Cards",
    description: "Highlighted list of Secretariat perks",
    icon: Layers,
  },
  {
    type: "award",
    label: "Award Honors",
    category: "Personalised Cards",
    description: "Prize announcement with gold badge",
    icon: Award,
  },
  {
    type: "committee",
    label: "Committee Brief",
    category: "Personalised Cards",
    description: "Agenda and Executive Board brief",
    icon: ShieldAlert,
  },
  {
    type: "profile",
    label: "Recipient Profile",
    category: "Personalised Cards",
    description: "Avatar, name, email and role badge",
    icon: User,
  },

  // Media & CTAs
  {
    type: "button",
    label: "Call-to-Action Button",
    category: "Media & CTAs",
    description: "MSO-safe bulletproof CTA link",
    icon: MousePointerClick,
  },
  {
    type: "image",
    label: "Image Block",
    category: "Media & CTAs",
    description: "Responsive email banner image",
    icon: ImageIcon,
  },
  {
    type: "pdf_attachment",
    label: "PDF Attachment Card",
    category: "Media & CTAs",
    description: "Visual indicator of attached document",
    icon: FileText,
  },
  {
    type: "twocolumn",
    label: "Two-Column Card",
    category: "Details",
    description: "Side-by-side diplomatic highlights",
    icon: Columns,
  },
  {
    type: "schedule",
    label: "Event Schedule",
    category: "Details",
    description: "Conference date, time and venue card",
    icon: Calendar,
  },
  {
    type: "social",
    label: "Social Links",
    category: "Details",
    description: "Instagram, LinkedIn and web links",
    icon: Share2,
  },
];

export function BlockLibrary({ onAddBlock }: { onAddBlock: (type: EmailBlockType) => void }) {
  const categories = ["Structure", "Personalised Cards", "Media & CTAs", "Details"] as const;

  return (
    <div className="space-y-5">
      {categories.map((category) => {
        const blocks = BLOCK_CATALOG.filter((b) => b.category === category);
        return (
          <div key={category} className="space-y-2">
            <h3 className="text-[10px] font-bold tracking-widest text-[#8A857D] uppercase px-1">
              {category}
            </h3>
            <div className="grid grid-cols-1 gap-1.5">
              {blocks.map((b) => {
                const Icon = b.icon;
                return (
                  <button
                    key={b.type}
                    onClick={() => onAddBlock(b.type)}
                    className="flex items-center gap-2.5 p-2 rounded-lg bg-[#1F2027] hover:bg-[#2A2B35] border border-[#2E2F3A] hover:border-[#D8BD83]/50 text-left transition-all group"
                  >
                    <div className="w-7 h-7 rounded bg-[#17181E] border border-[#343542] flex items-center justify-center text-[#D8BD83] group-hover:scale-105 transition-transform">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-[#E5E0D5] group-hover:text-[#F4EAD8] truncate">
                        {b.label}
                      </div>
                      <div className="text-[10px] text-[#86827A] truncate">{b.description}</div>
                    </div>
                    <span className="text-[#86827A] group-hover:text-[#D8BD83] text-sm pr-1 transition-colors">
                      +
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
