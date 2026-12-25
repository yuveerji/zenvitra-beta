import type { EmailTemplate, EmailDesign } from "@/types/email";
import { GOLD, BLACK } from "@/lib/email-renderer";

export const ZENITH_TEMPLATES: EmailTemplate[] = [
  // ─── 01. SECRETARIAT APPOINTMENT ───
  {
    id: "zenith-sec-appointment",
    name: "01. Secretariat Appointment Dossier",
    category: "Appointment",
    subject: "Official Secretariat Appointment: {{name}} — Zenith MUN 2026",
    preheader: "Your official appointment to the Zenith MUN 2026 Secretariat has been ratified by the Secretary-General.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "sec-hero",
          type: "hero",
          content: {
            tagline: "ZENITH MODEL UNITED NATIONS 2026",
            title: "Secretariat Appointment Dossier",
            subtitle: "Issued under the authority of the Secretary-General & Executive Directorate",
          },
        },
        {
          id: "sec-greeting",
          type: "greeting",
          content: {
            salutation: "Dear {{name}},",
            openingStatement:
              "Following an intensive evaluation of your diplomatic acumen, organizational leadership, and dedication, the Presidium of Zenith Model United Nations 2026 is honored to formally confirm your appointment to the official Secretariat.",
          },
        },
        {
          id: "sec-appointment-card",
          type: "appointment",
          content: {
            buttonLabel: "ACCESS APPOINTMENT DOSSIER & LOA",
            buttonUrl: "{{appointment_url}}",
          },
        },
        {
          id: "sec-attachment-note",
          type: "pdf_attachment",
          content: {
            filename: "Zenith_Secretariat_Appointment_{{application_id}}.pdf",
            size: "1.8 MB",
          },
        },
        {
          id: "sec-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Executive Responsibilities",
            leftText:
              "Lead your departmental cohort, uphold sovereign conference protocol, and oversee delegate operations across all plenary days.",
            rightTitle: "Accreditation & Protocol",
            rightText:
              "Formal diplomatic dress or national attire is required at all official meetings and executive banquets.",
          },
        },
        {
          id: "sec-benefits-card",
          type: "benefits",
          content: {
            title: "Secretariat Privileges & Executive Entitlements",
            description:
              "As a ratified Secretariat officer, you receive full diplomatic protocol clearance, VIP lounge access, and formal certification.",
            buttonLabel: "VIEW BENEFITS & RECOGNITION MATRIX",
            buttonUrl: "{{benefits_url}}",
          },
        },
        {
          id: "sec-schedule-card",
          type: "schedule",
          content: {
            title: "First Secretariat Plenary Session & Briefing",
            date: "Saturday, 14th February 2026",
            time: "10:00 AM – 01:00 PM IST",
            venue: "Zenith Diplomatic Chamber & Virtual Council Room",
          },
        },
        {
          id: "sec-social",
          type: "social",
          content: {
            instagram: "https://instagram.com/zenvitra",
            linkedin: "https://linkedin.com/company/zenvitra",
            website: "https://zenvitra.xyz",
          },
        },
        {
          id: "sec-footer",
          type: "footer",
          content: {
            text: "Official appointment dossier issued under the authority of the Secretary-General, Zenith MUN 2026. Powered by Zenvitra.",
          },
        },
      ],
    },
  },

  // ─── 02. EXECUTIVE BOARD INVITATION ───
  {
    id: "zenith-eb-invitation",
    name: "02. Executive Board Invitation & Dais Mandate",
    category: "Executive Board",
    subject: "Honorary Dais Nomination: Executive Board — Zenith MUN 2026",
    preheader: "You have been nominated to preside over the dais at Zenith Model United Nations 2026.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "eb-hero",
          type: "hero",
          content: {
            tagline: "EXECUTIVE BOARD NOMINATION",
            title: "Presiding Over Diplomacy",
            subtitle: "Zenith Model United Nations 2026 — Premier Edition",
          },
        },
        {
          id: "eb-greeting",
          type: "greeting",
          content: {
            salutation: "Distinguished {{name}},",
            openingStatement:
              "On behalf of the Substantive Directorate and the Office of the Director-General, we are privileged to invite you to serve on the Executive Board for Zenith MUN 2026.",
          },
        },
        {
          id: "eb-committee",
          type: "committee",
          content: {
            committeeName: "{{committee}}",
            agenda:
              "Multilateral Conflict Resolution, Sovereign Non-Proliferation Protocols, and Strategic Resource Security.",
            executiveBoard: "{{name}} (Presiding Chair & Head of Dais)",
          },
        },
        {
          id: "eb-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Study Guide Authorship",
            leftText:
              "The comprehensive Background Guide and research matrix for {{committee}} must be submitted to the Directorate 3 weeks prior.",
            rightTitle: "Dais Honorarium & Perks",
            rightText:
              "Executive suite accommodation, high-table dining, verified Letter of Recommendation, and conference honorarium.",
          },
        },
        {
          id: "eb-button",
          type: "button",
          content: {
            label: "CONFIRM EXECUTIVE BOARD ACCEPTANCE",
            url: "{{appointment_url}}",
          },
        },
        {
          id: "eb-schedule",
          type: "schedule",
          content: {
            title: "Executive Board Pre-Conference Conclave",
            date: "Sunday, 1st March 2026",
            time: "11:00 AM IST",
            venue: "Executive Dais Council Room, New Delhi",
          },
        },
        {
          id: "eb-footer",
          type: "footer",
          content: {
            text: "Issued by the Substantive Directorate & Executive Board Affairs Bureau · Zenith MUN 2026.",
          },
        },
      ],
    },
  },

  // ─── 03. DELEGATE CONFIRMATION (DETAILED WITH PORTFOLIO SPACE) ───
  {
    id: "zenith-del-confirmation",
    name: "03. Delegate Confirmation & Portfolio Allotment",
    category: "Delegates",
    subject: "Delegate Allotment Confirmed: {{country}} ({{committee}}) — Zenith MUN 2026",
    preheader: "Your committee allotment, country portfolio, and conference credentials are now officially active.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "del-hero",
          type: "hero",
          content: {
            tagline: "OFFICIAL DELEGATION RATIFICATION",
            title: "Welcome to the Assembly",
            subtitle: "Your credentials and country portfolio have been confirmed for Zenith MUN 2026",
          },
        },
        {
          id: "del-greeting",
          type: "greeting",
          content: {
            salutation: "Esteemed Delegate {{first_name}},",
            openingStatement:
              "We are delighted to confirm that your delegate registration and allotment have been ratified. Below is your official portfolio allocation, committee briefing, and preparation itinerary.",
          },
        },
        {
          id: "del-portfolio-space",
          type: "portfolio",
          content: {
            country: "{{country}}",
            portfolio: "{{portfolio}}",
            delegationType: "{{delegation_type}}",
            committeeName: "{{committee}}",
            agenda:
              "Modernizing Multilateral Sanctions Protocols, International Maritime Law, and Regional Crisis Resolution.",
            executiveBoard: "Chairpersons & Presiding Directors",
            positionPaperDue: "48 Hours prior to Day 1 opening plenary",
            ropType: "Zenith Sovereign Diplomatic Rules (UNA-USA Modified)",
            buttonLabel: "DOWNLOAD PORTFOLIO DOSSIER & STUDY GUIDE",
            buttonUrl: "{{portfolio_url}}",
          },
        },
        {
          id: "del-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Position Paper Criteria",
            leftText:
              "Submit your official stance, past international actions, and proposed treaty amendments to be considered for Best Delegate & High Commendation awards.",
            rightTitle: "Diplomatic Decorum",
            rightText:
              "Western formal diplomatic attire or recognized national dress is mandatory throughout all committee sessions and formal caucuses.",
          },
        },
        {
          id: "del-attachment",
          type: "pdf_attachment",
          content: {
            filename: "Zenith_Delegate_Credentials_{{application_id}}.pdf",
            size: "1.2 MB",
          },
        },
        {
          id: "del-schedule",
          type: "schedule",
          content: {
            title: "Delegate Reporting & Opening Plenary",
            date: "Saturday, 21st March 2026",
            time: "08:30 AM IST sharp (Registration Desk closes at 09:15 AM)",
            venue: "Zenith Grand Convention Centre, Main Diplomatic Concourse, New Delhi",
          },
        },
        {
          id: "del-btn",
          type: "button",
          content: {
            label: "ACCESS DELEGATE DASHBOARD & QR ENTRY PASS",
            url: "{{appointment_url}}",
          },
        },
        {
          id: "del-social",
          type: "social",
          content: {
            instagram: "https://instagram.com/zenvitra",
            linkedin: "https://linkedin.com/company/zenvitra",
            website: "https://zenvitra.xyz",
          },
        },
        {
          id: "del-footer",
          type: "footer",
          content: {
            text: "Zenith Delegate Relations Committee · Powered by Zenvitra. All rights reserved.",
          },
        },
      ],
    },
  },

  // ─── 04. AWARD ANNOUNCEMENT ───
  {
    id: "zenith-award-announcement",
    name: "04. Award Announcement & Plenary Honors",
    category: "Awards",
    subject: "Diplomatic Distinction: {{name}} — Zenith MUN 2026 Honors",
    preheader: "The Executive Board and Presidium have ratified your conference award.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "award-hero",
          type: "hero",
          content: {
            tagline: "CONFERENCE HONORS & DISTINCTION",
            title: "Excellence Recognized",
            subtitle: "Zenith Model United Nations 2026 Plenary Ceremony",
          },
        },
        {
          id: "award-greeting",
          type: "greeting",
          content: {
            salutation: "Honorable {{name}},",
            openingStatement:
              "Following intense committee debates and final resolution passing, the Executive Board and the Office of the Secretary-General take immense pride in presenting your formal award.",
          },
        },
        {
          id: "award-card",
          type: "award",
          content: {
            title: "Best Delegate / Outstanding Diplomat",
            prize: "₹5,000 Cash Stipend & Sovereign Shield",
            description:
              "Conferred upon {{name}} representing {{country}} in {{committee}} for exceptional eloquence, resolution craftsmanship, and consensus building.",
            buttonLabel: "VERIFY & VIEW VERIFIED CERTIFICATE",
            buttonUrl: "{{certificate_url}}",
          },
        },
        {
          id: "award-attachment",
          type: "pdf_attachment",
          content: {
            filename: "Zenith_Award_Certificate_{{application_id}}.pdf",
            size: "2.4 MB",
          },
        },
        {
          id: "award-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Cryptographic Verification",
            leftText:
              "Your certificate is digitally signed on Zenvitra and can be verified by university admissions and employers via zenvitra.xyz/cv/verify.",
            rightTitle: "Cash Prize Disbursement",
            rightText:
              "Prize stipends are credited via bank transfer within 7 business days following account verification on your dashboard.",
          },
        },
        {
          id: "award-footer",
          type: "footer",
          content: {
            text: "Ratified by the Executive Board & Secretariat of Zenith MUN 2026.",
          },
        },
      ],
    },
  },

  // ─── 05. LOA / LOR DELIVERY ───
  {
    id: "zenith-loa-lor",
    name: "05. LOA / LOR Delivery & Career Verification",
    category: "Accreditation",
    subject: "Official Letter of Appointment & Recommendation: {{name}}",
    preheader: "Your verified LOA and LOR credentials from Zenith MUN 2026 are attached.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "loa-hero",
          type: "hero",
          content: {
            tagline: "OFFICIAL DIPLOMATIC ACCREDITATION",
            title: "Letters of Appointment & Recommendation",
            subtitle: "Digitally signed and cryptographically verified on Zenvitra",
          },
        },
        {
          id: "loa-greeting",
          type: "greeting",
          content: {
            salutation: "Dear {{name}},",
            openingStatement:
              "We take great honor in furnishing your official, digitally certified Letter of Appointment (LOA) and Letter of Recommendation (LOR) celebrating your tenure with Zenith MUN 2026.",
          },
        },
        {
          id: "loa-profile",
          type: "profile",
          content: {},
        },
        {
          id: "loa-attachment",
          type: "pdf_attachment",
          content: {
            filename: "Zenith_Official_LOA_LOR_{{application_id}}.pdf",
            size: "1.9 MB",
          },
        },
        {
          id: "loa-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Institutional Recommendation",
            leftText:
              "Highlights your leadership in {{department}}, problem-solving capacity, and management of high-profile delegates and committee proceedings.",
            rightTitle: "Global Verification Code",
            rightText:
              "Unique reference ID: {{application_id}}. Permanent QR code embedded for seamless LinkedIn and CV embedding.",
          },
        },
        {
          id: "loa-button",
          type: "button",
          content: {
            label: "VERIFY CREDENTIALS ON ZENVITRA",
            url: "{{certificate_url}}",
          },
        },
        {
          id: "loa-footer",
          type: "footer",
          content: {
            text: "Authenticity verifiable at zenvitra.xyz/cv/verify with sovereign cryptographic signature.",
          },
        },
      ],
    },
  },

  // ─── 06. CONFERENCE SCHEDULE & PLENARY TIMELINE ───
  {
    id: "zenith-schedule",
    name: "06. Conference Itinerary & Session Schedule",
    category: "Logistics",
    subject: "Conference Itinerary & Committee Timetable: Zenith MUN 2026",
    preheader: "Review committee sessions, reporting protocols, and venue directions.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "sched-hero",
          type: "hero",
          content: {
            tagline: "OFFICIAL EVENT GUIDE",
            title: "Zenith MUN 2026 Itinerary",
            subtitle: "Two Days of High-Stakes Diplomacy, Moderated Caucuses & Treaty Drafting",
          },
        },
        {
          id: "sched-day1",
          type: "schedule",
          content: {
            title: "Day 1 — Opening Plenary, Session I & II",
            date: "Saturday, 21st March 2026",
            time: "08:30 AM – 05:30 PM IST",
            venue: "Zenith Grand Convention Centre, New Delhi",
          },
        },
        {
          id: "sched-day2",
          type: "schedule",
          content: {
            title: "Day 2 — Crisis Simulation, Voting & Closing Plenary",
            date: "Sunday, 22nd March 2026",
            time: "09:00 AM – 06:30 PM IST",
            venue: "Main Assembly Hall & Secretariat Amphitheatre",
          },
        },
        {
          id: "sched-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Security & Check-in",
            leftText:
              "Carry your government photo ID and digital Zenvitra pass. Baggage screening commences at 08:00 AM sharp at Diplomatic Gate 2.",
            rightTitle: "Delegate Hospitality",
            rightText:
              "Buffet luncheon, tea, executive snacks, and delegate stationery folders will be provided throughout both conference days.",
          },
        },
        {
          id: "sched-button",
          type: "button",
          content: {
            label: "VIEW LIVE VENUE MAP & ENTRY PASS",
            url: "https://zenvitra.xyz/events/zenith-mun-2026",
          },
        },
        {
          id: "sched-footer",
          type: "footer",
          content: {
            text: "Zenith MUN 2026 Logistics & Protocol Wing · Powered by Zenvitra.",
          },
        },
      ],
    },
  },

  // ─── 07. APPLICATION RECEIVED ───
  {
    id: "zenith-app-received",
    name: "07. Application Received & Tracking Dossier",
    category: "Admissions",
    subject: "Application Received: {{application_id}} — Zenith MUN 2026",
    preheader: "We have received your application for Zenith MUN 2026.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "app-hero",
          type: "hero",
          content: {
            tagline: "ADMISSIONS & SELECTIONS",
            title: "Application Received",
            subtitle: "Reference ID: {{application_id}}",
          },
        },
        {
          id: "app-greeting",
          type: "greeting",
          content: {
            salutation: "Dear {{first_name}},",
            openingStatement:
              "Thank you for submitting your application to Zenith Model United Nations 2026. Our recruitment committee is actively reviewing candidate submissions.",
          },
        },
        {
          id: "app-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Evaluation Rubric",
            leftText:
              "Candidates are scored across parliamentary experience, policy research depth, teamwork ethics, and communication prowess.",
            rightTitle: "Review Timeline",
            rightText:
              "Shortlisted candidates for Secretariat and Executive Board positions will receive interview scheduling invitations within 3–5 business days.",
          },
        },
        {
          id: "app-button",
          type: "button",
          content: {
            label: "TRACK APPLICATION STATUS",
            url: "https://zenvitra.xyz/statusregister",
          },
        },
        {
          id: "app-footer",
          type: "footer",
          content: {
            text: "Zenith Secretariat Admissions Bureau · Powered by Zenvitra.",
          },
        },
      ],
    },
  },

  // ─── 08. APPLICATION SHORTLISTED ───
  {
    id: "zenith-app-shortlisted",
    name: "08. Application Shortlisted & Interview Call",
    category: "Admissions",
    subject: "Congratulations! You have been Shortlisted for Zenith MUN 2026",
    preheader: "Schedule your Secretariat interview round with senior directors.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "short-hero",
          type: "hero",
          content: {
            tagline: "SELECTION ROUND II",
            title: "You Are Shortlisted",
            subtitle: "Secretariat & Leadership Directorate",
          },
        },
        {
          id: "short-greeting",
          type: "greeting",
          content: {
            salutation: "Dear {{name}},",
            openingStatement:
              "Your application has successfully passed the primary review. You have been selected to attend a 15-minute video interview with our department leads.",
          },
        },
        {
          id: "short-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Interview Format",
            leftText:
              "A brief discussion exploring your portfolio preferences, crisis management tactics, and time commitments for the conference.",
            rightTitle: "Preparation Advice",
            rightText:
              "Review the departmental objectives for {{department}} and bring any prior conference certificates or documentation.",
          },
        },
        {
          id: "short-button",
          type: "button",
          content: {
            label: "SCHEDULE INTERVIEW TIME SLOT",
            url: "{{appointment_url}}",
          },
        },
        {
          id: "short-footer",
          type: "footer",
          content: {
            text: "Secretariat Selections Committee · Zenith MUN 2026.",
          },
        },
      ],
    },
  },

  // ─── 09. APPLICATION STATUS UPDATE ───
  {
    id: "zenith-app-rejected",
    name: "09. Application Status Update & Alternative Pathways",
    category: "Admissions",
    subject: "Zenith MUN 2026 Application Update: {{application_id}}",
    preheader: "An update regarding your Secretariat application and priority delegate opportunities.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "rej-hero",
          type: "hero",
          content: {
            tagline: "APPLICATION STATUS",
            title: "Selection Decision",
            subtitle: "Zenith Model United Nations 2026",
          },
        },
        {
          id: "rej-greeting",
          type: "greeting",
          content: {
            salutation: "Dear {{first_name}},",
            openingStatement:
              "We thank you sincerely for your interest in joining the Secretariat for Zenith Model United Nations 2026. The selection panel was deeply impressed by your passion.",
          },
        },
        {
          id: "rej-text",
          type: "text",
          content: {
            text: "Due to unprecedented candidate interest and strict departmental size caps, we are unable to offer you a Secretariat appointment for this edition. However, in recognition of your competitive score, you have been granted priority allotment for delegate positions across our flagship committees.",
          },
        },
        {
          id: "rej-button",
          type: "button",
          content: {
            label: "CLAIM PRIORITY DELEGATE ALLOTMENT",
            url: "https://zenvitra.xyz/mun/pre-register",
          },
        },
        {
          id: "rej-footer",
          type: "footer",
          content: {
            text: "Admissions Directorate · Zenith MUN 2026. Powered by Zenvitra.",
          },
        },
      ],
    },
  },

  // ─── 10. SECRETARIAT BENEFITS ANNOUNCEMENT ───
  {
    id: "zenith-benefits-announcement",
    name: "10. Secretariat Benefits & Entitlements Dossier",
    category: "Benefits",
    subject: "Secretariat Perks & Privileges Dossier: Zenith MUN 2026",
    preheader: "Explore the comprehensive benefits package awaiting your department.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "ben-hero",
          type: "hero",
          content: {
            tagline: "EXECUTIVE PERKS",
            title: "Secretariat Privileges",
            subtitle: "Recognition, Hospitality & Career Advancement",
          },
        },
        {
          id: "ben-card",
          type: "benefits",
          content: {
            title: "Exclusive Secretariat Privileges & Entitlements",
            description:
              "As a confirmed officer for Zenith MUN 2026, you are guaranteed executive accreditation, hospitality, and career honors.",
            buttonLabel: "VIEW FULL PERKS MATRIX",
            buttonUrl: "{{benefits_url}}",
          },
        },
        {
          id: "ben-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Merchandise & Kits",
            leftText:
              "Custom embroidered Zenith Secretariat blazer pins, executive leather folders, engraved name badges, and conference hoodies.",
            rightTitle: "Diplomatic Networking",
            rightText:
              "Invitation to the private Ambassadorial High-Table Dinner with foreign service diplomats and academic luminaries.",
          },
        },
        {
          id: "ben-button",
          type: "button",
          content: {
            label: "ACCESS EXECUTIVE DOSSIER",
            url: "{{benefits_url}}",
          },
        },
        {
          id: "ben-footer",
          type: "footer",
          content: {
            text: "Issued by the Directorate of Human Resources & Hospitality · Zenith MUN 2026.",
          },
        },
      ],
    },
  },

  // ─── 11. IMPORTANT CONFERENCE ANNOUNCEMENT ───
  {
    id: "zenith-important-announcement",
    name: "11. Important Conference Announcement & Protocol Update",
    category: "Announcements",
    subject: "URGENT DISPATCH: Crucial Update Regarding Zenith MUN 2026",
    preheader: "Crucial conference updates for all registered participants.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "ann-hero",
          type: "hero",
          content: {
            tagline: "OFFICIAL DISPATCH",
            title: "Urgent Conference Briefing",
            subtitle: "Attention: All Secretariat Officers, Chairs & Delegates",
          },
        },
        {
          id: "ann-text",
          type: "text",
          content: {
            text: "Please take careful note of the updated committee timetable, adjusted caucus durations, and mandatory security clearance protocols. Ensure your digital conference QR pass is downloaded to your mobile device prior to arrival.",
          },
        },
        {
          id: "ann-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Security Checkpoint",
            leftText:
              "Diplomatic Gate 2 will conduct mandatory ID checks. Please report with original government photo identification.",
            rightTitle: "Digital Passes",
            rightText:
              "Physical badges will be issued at the accreditation concourse upon scanning your Zenvitra wallet pass.",
          },
        },
        {
          id: "ann-btn",
          type: "button",
          content: {
            label: "READ FULL DISPATCH & DOWNLOAD PASS",
            url: "https://zenvitra.xyz/events/zenith-mun-2026",
          },
        },
        {
          id: "ann-footer",
          type: "footer",
          content: {
            text: "Office of the Secretary-General · Zenith MUN 2026.",
          },
        },
      ],
    },
  },

  // ─── 12. POST-CONFERENCE THANK-YOU & FEEDBACK ───
  {
    id: "zenith-thank-you",
    name: "12. Post-Conference Gratitude & Certificate Delivery",
    category: "Feedback",
    subject: "Thank You for Making Zenith MUN 2026 Historic! | Claim Credentials",
    preheader: "Claim your verified participation certificate and share conference feedback.",
    design: {
      version: 1,
      background: "#FFFFFF",
      width: 600,
      blocks: [
        {
          id: "ty-hero",
          type: "hero",
          content: {
            tagline: "CONFERENCE CONCLUDED",
            title: "Beyond the Ordinary",
            subtitle: "With deepest gratitude from the Secretary-General & Presidium",
          },
        },
        {
          id: "ty-greeting",
          type: "greeting",
          content: {
            salutation: "Dear {{first_name}},",
            openingStatement:
              "Thank you for being part of Zenith Model United Nations 2026. Your eloquence, diplomatic perseverance, and constructive spirit made this edition memorable.",
          },
        },
        {
          id: "ty-twocolumn",
          type: "twocolumn",
          content: {
            leftTitle: "Verified Certificate",
            leftText:
              "Your participation and merit certificates have been minted with verifiable cryptographic signatures on Zenvitra.",
            rightTitle: "Conference Feedback",
            rightText:
              "Help us improve future editions by rating committee crisis flow, dais moderation, and venue hospitality.",
          },
        },
        {
          id: "ty-btn",
          type: "button",
          content: {
            label: "DOWNLOAD VERIFIED CERTIFICATE",
            url: "{{certificate_url}}",
          },
        },
        {
          id: "ty-social",
          type: "social",
          content: {
            instagram: "https://instagram.com/zenvitra",
            linkedin: "https://linkedin.com/company/zenvitra",
            website: "https://zenvitra.xyz",
          },
        },
        {
          id: "ty-footer",
          type: "footer",
          content: {
            text: "Zenith MUN 2026 Secretariat · Powered by Zenvitra.",
          },
        },
      ],
    },
  },
];
