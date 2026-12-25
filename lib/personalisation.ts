import type { EmailDesign, EmailRecipient } from "@/types/email";

export const ALLOWED_VARIABLES = [
  "name",
  "first_name",
  "email",
  "application_id",
  "designation",
  "department",
  "committee",
  "portfolio",
  "country",
  "delegation_type",
  "appointment_status",
  "conference_name",
  "appointment_url",
  "certificate_url",
  "benefits_url",
  "portfolio_url",
] as const;

export type PersonalisationVariable = typeof ALLOWED_VARIABLES[number];

export const VARIABLE_DESCRIPTIONS: Record<PersonalisationVariable, { label: string; example: string }> = {
  name: { label: "Full Name", example: "Advait Sharma" },
  first_name: { label: "First Name", example: "Advait" },
  email: { label: "Recipient Email", example: "advait.sharma@zenithmun.org" },
  application_id: { label: "Application ID", example: "ZENITH-SEC-042" },
  designation: { label: "Designation / Role", example: "Under-Secretary-General of Logistics" },
  department: { label: "Department", example: "Crisis & Simulation Logistics" },
  committee: { label: "Committee Assignment", example: "UN Security Council" },
  portfolio: { label: "Portfolio / Character", example: "Permanent Representative of France" },
  country: { label: "Allocated Country", example: "Republic of France" },
  delegation_type: { label: "Delegation Type", example: "Single Delegation" },
  appointment_status: { label: "Appointment Status", example: "Confirmed & Ratified" },
  conference_name: { label: "Conference Name", example: "Zenith Model United Nations 2026" },
  appointment_url: { label: "Appointment Letter URL", example: "https://zenvitra.xyz/mun/appointment/sec-042" },
  certificate_url: { label: "Certificate Link", example: "https://zenvitra.xyz/mun/verify/cert-042" },
  benefits_url: { label: "Benefits Dossier Link", example: "https://zenvitra.xyz/mun/benefits" },
  portfolio_url: { label: "Portfolio & Study Guide Link", example: "https://zenvitra.xyz/mun/portfolio/unsc-france" },
};

/**
 * Extracts all unique {{variable}} names found across any string or nested object.
 */
export function extractVariables(input: unknown): string[] {
  const jsonStr = typeof input === "string" ? input : JSON.stringify(input || {});
  const matches = [...jsonStr.matchAll(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g)];
  return Array.from(new Set(matches.map((m) => m[1].trim())));
}

/**
 * Extracts all variables used in an EmailDesign.
 */
export function extractVariablesFromDesign(design: EmailDesign): string[] {
  return extractVariables(design);
}

/**
 * Validates personalisation variables in a template/design against a recipient record.
 */
export function validatePersonalisation(
  content: string | EmailDesign,
  recipient: EmailRecipient
) {
  const variables = extractVariables(content);
  const errors: string[] = [];
  const missingVariables: string[] = [];
  const unknownVariables: string[] = [];

  for (const variable of variables) {
    if (!ALLOWED_VARIABLES.includes(variable as PersonalisationVariable)) {
      unknownVariables.push(variable);
      errors.push(`Unrecognized variable: {{${variable}}}`);
      continue;
    }

    const val = recipient[variable as keyof EmailRecipient];
    // Default fallback for conference_name
    if (variable === "conference_name" && !val) {
      continue;
    }
    if (val === undefined || val === null || String(val).trim() === "") {
      missingVariables.push(variable);
      errors.push(`Missing recipient value for {{${variable}}}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    missingVariables,
    unknownVariables,
    variablesUsed: variables,
  };
}

/**
 * Interpolates variables into an email subject line.
 */
export function getPersonalisedSubject(subject: string, recipient: EmailRecipient): string {
  return String(subject ?? "").replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
    if (key.trim() === "conference_name" && !recipient.conference_name) {
      return "Zenith MUN 2026";
    }
    const val = recipient[key.trim() as keyof EmailRecipient];
    return String(val ?? "");
  });
}

/**
 * Preview sample recipients for editor testing (in-memory only, strictly for testing canvas preview).
 */
export const SAMPLE_PREVIEW_RECIPIENTS: EmailRecipient[] = [
  {
    name: "Aarav Mehra",
    first_name: "Aarav",
    email: "aarav.mehra@example.com",
    application_id: "ZENITH-SEC-018",
    designation: "Deputy Secretary-General",
    department: "Executive Directorate",
    committee: "Secretariat Board",
    portfolio: "Executive Administration & Diplomatic Protocol",
    country: "Presidium",
    delegation_type: "Secretariat Executive",
    appointment_status: "Confirmed & Ratified",
    conference_name: "Zenith MUN 2026",
    appointment_url: "https://zenvitra.xyz/mun/appointment/sec-018",
    certificate_url: "https://zenvitra.xyz/mun/verify/cert-018",
    benefits_url: "https://zenvitra.xyz/mun/benefits",
    portfolio_url: "https://zenvitra.xyz/mun/sec-dossier/018",
    audience_type: "secretariat",
  },
  {
    name: "Dr. Ananya Iyer",
    first_name: "Ananya",
    email: "ananya.iyer@example.com",
    application_id: "ZENITH-EB-004",
    designation: "Executive Board Chairperson",
    department: "Substantive Directorate",
    committee: "United Nations Security Council (UNSC)",
    portfolio: "Presiding Officer / Head of Dais",
    country: "United Nations Secretariat",
    delegation_type: "Executive Board",
    appointment_status: "Invited & Confirmed",
    conference_name: "Zenith MUN 2026",
    appointment_url: "https://zenvitra.xyz/mun/appointment/eb-004",
    certificate_url: "https://zenvitra.xyz/mun/verify/cert-eb-004",
    benefits_url: "https://zenvitra.xyz/mun/eb-portal",
    portfolio_url: "https://zenvitra.xyz/mun/dais-brief/unsc",
    audience_type: "eb",
  },
  {
    name: "Devansh Kapoor",
    first_name: "Devansh",
    email: "devansh.k@example.com",
    application_id: "ZENITH-DEL-512",
    designation: "Delegate of France",
    department: "Diplomatic Delegation",
    committee: "Historical Crisis Committee (HCC)",
    portfolio: "Minister of Armed Forces (France, 1962)",
    country: "French Republic",
    delegation_type: "Single Delegation",
    appointment_status: "Allotted & Confirmed",
    conference_name: "Zenith MUN 2026",
    appointment_url: "https://zenvitra.xyz/mun/delegate/del-512",
    certificate_url: "https://zenvitra.xyz/mun/verify/cert-512",
    benefits_url: "https://zenvitra.xyz/mun/delegate-dossier",
    portfolio_url: "https://zenvitra.xyz/mun/portfolio/hcc-france",
    audience_type: "delegate",
  },
];
