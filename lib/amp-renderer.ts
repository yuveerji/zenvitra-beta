import type { EmailDesign, EmailRecipient } from "@/types/email";
import { escapeHtml, interpolate, sanitizeUrl, GOLD, BLACK, PANEL } from "@/lib/email-renderer";

/**
 * Validates whether an AMP email string meets basic AMP4Email structure guidelines.
 */
export function validateAmpEmail(ampHtml: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!ampHtml.includes("⚡4email") && !ampHtml.includes("amp4email")) {
    errors.push("Missing <html ⚡4email> or <html amp4email> attribute");
  }
  if (!ampHtml.includes("https://cdn.ampproject.org/v0.js")) {
    errors.push("Missing AMP runtime script: https://cdn.ampproject.org/v0.js");
  }
  if (!ampHtml.includes("amp4email-boilerplate")) {
    errors.push("Missing <style amp4email-boilerplate> definition");
  }
  if (ampHtml.includes("<script") && !ampHtml.includes('src="https://cdn.ampproject.org/')) {
    errors.push("Custom JavaScript is strictly disallowed in AMP for Email");
  }
  return { valid: errors.length === 0, errors };
}

/**
 * Generates an AMP for Email version of Zenith communication with interactive accordions.
 */
export function renderZenithAmpEmail(design: EmailDesign, recipient: EmailRecipient): string {
  return `<!doctype html>
<html amp4email lang="en">
<head>
  <meta charset="utf-8">
  <script async src="https://cdn.ampproject.org/v0.js"></script>
  <script async custom-element="amp-accordion" src="https://cdn.ampproject.org/v0/amp-accordion-0.1.js"></script>
  <style amp4email-boilerplate>body{visibility:hidden}</style>
  <style amp-custom>
    body {
      background-color: #111216;
      color: #F4EAD8;
      font-family: Arial, Helvetica, sans-serif;
      margin: 0;
      padding: 24px 12px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #1B1C21;
      border: 1px solid #49433A;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    .header {
      background-color: #111216;
      padding: 32px 24px;
      text-align: center;
      border-bottom: 1px solid #333339;
    }
    .tagline {
      color: #D8BD83;
      letter-spacing: 3px;
      font-size: 11px;
      font-weight: bold;
      text-transform: uppercase;
      margin: 0 0 10px 0;
    }
    .title {
      font-size: 24px;
      margin: 0 0 8px 0;
      color: #F4EAD8;
      font-family: 'Georgia', serif;
    }
    .content {
      padding: 24px;
    }
    .card {
      background-color: #222329;
      border: 1px solid #49433A;
      padding: 20px;
      border-radius: 6px;
      margin-bottom: 20px;
    }
    .gold {
      color: #D8BD83;
    }
    .button {
      display: inline-block;
      background-color: #D8BD83;
      color: #111216;
      padding: 12px 24px;
      text-decoration: none;
      font-weight: bold;
      font-size: 13px;
      border-radius: 4px;
      letter-spacing: 1px;
      text-transform: uppercase;
      text-align: center;
      margin-top: 14px;
    }
    amp-accordion section[expanded] h3 {
      background-color: #292A32;
    }
    amp-accordion h3 {
      background-color: #202127;
      color: #D8BD83;
      padding: 12px 16px;
      margin: 4px 0;
      font-size: 14px;
      border: 1px solid #383842;
      border-radius: 4px;
      cursor: pointer;
    }
    .accordion-content {
      padding: 14px 16px;
      background-color: #16171C;
      font-size: 13px;
      line-height: 1.6;
      color: #C6C1B7;
    }
    .footer {
      background-color: #111216;
      padding: 24px;
      text-align: center;
      font-size: 11px;
      color: #7E7970;
      border-top: 1px solid #292A30;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <p class="tagline">ZENITH MODEL UNITED NATIONS 2026</p>
      <h1 class="title">${interpolate("Official Communication for {{name}}", recipient)}</h1>
      <p style="color:#A49E93; font-size:13px; margin:0;">
        Designation: <strong class="gold">${interpolate("{{designation}}", recipient) || "Secretariat Delegate"}</strong>
      </p>
    </div>

    <div class="content">
      <div class="card">
        <p class="tagline">INTERACTIVE BRIEFING</p>
        <h2 style="font-size:18px; color:#F4EAD8; margin:6px 0 12px 0;">
          Welcome to the Zenith Diplomatic Portal
        </h2>
        <p style="color:#C6C1B7; font-size:13px; line-height:1.6;">
          Your official appointment status is <strong class="gold">${interpolate("{{appointment_status}}", recipient) || "Confirmed"}</strong>. Expand the sections below for real-time conference insights.
        </p>

        <amp-accordion animate>
          <section expanded>
            <h3>+ Secretariat Entitlements & Privileges</h3>
            <div class="accordion-content">
              <ul style="margin:0; padding-left:18px;">
                <li>Official Letter of Appointment (LOA) & Recommendation (LOR)</li>
                <li>Accreditation Pass with High-Table Dining Privileges</li>
                <li>Merit stipends and performance awards</li>
                <li>Exclusive networking with senior diplomatic ambassadors</li>
              </ul>
            </div>
          </section>

          <section>
            <h3>+ Conference Itinerary & Timings</h3>
            <div class="accordion-content">
              <p><strong>Dates:</strong> Zenith MUN 2026 Main Plenary Sessions</p>
              <p><strong>Reporting:</strong> 08:30 AM IST sharp at diplomatic gate</p>
              <p><strong>Venue:</strong> Zenith Grand Convention Centre, New Delhi</p>
            </div>
          </section>

          <section>
            <h3>+ Committee & Portfolio Information</h3>
            <div class="accordion-content">
              <p><strong>Assigned Wing:</strong> ${interpolate("{{committee}}", recipient) || "General Assembly & Secretariat"}</p>
              <p><strong>Department:</strong> ${interpolate("{{department}}", recipient) || "Directorate"}</p>
              <p><strong>Ref Code:</strong> ${interpolate("{{application_id}}", recipient) || "ZENITH-001"}</p>
            </div>
          </section>
        </amp-accordion>

        <div style="text-align:center;">
          <a class="button" href="${escapeHtml(sanitizeUrl(recipient.appointment_url || "https://zenvitra.xyz"))}">
            Open Full Sovereign Dossier
          </a>
        </div>
      </div>
    </div>

    <div class="footer">
      <p style="color:#D8BD83; font-weight:bold; letter-spacing:2px; margin:0 0 6px 0;">ZENITH · POWERED BY ZENVITRA</p>
      <p style="margin:0;">Beyond the ordinary. Sent securely to ${interpolate("{{email}}", recipient)}.</p>
    </div>
  </div>
</body>
</html>`;
}
