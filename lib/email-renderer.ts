import type { EmailDesign, EmailBlock, EmailRecipient } from "@/types/email";

export const GOLD = "#D8BD83";
export const GOLD_LIGHT = "#F4EAD8";
export const BLACK = "#111216";
export const PANEL = "#1B1C21";
export const PANEL_HOVER = "#23242A";
export const BORDER_GOLD = "#49433A";
export const BORDER_GOLD_LIGHT = "#D8BD83";
export const TEXT_MUTED = "#C6C1B7";

/**
 * Escapes unsafe HTML characters to prevent XSS in email clients.
 */
export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[char]!)
  );
}

/**
 * Safe URL validation: only allows http, https, mailto, tel.
 * Neutralizes javascript: or arbitrary URI schemes.
 */
export function sanitizeUrl(url: unknown, defaultFallback = "#"): string {
  if (!url || typeof url !== "string") return defaultFallback;
  const trimmed = url.trim();
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) {
    return `https://zenvitra.xyz${trimmed}`;
  }
  return defaultFallback;
}

/**
 * Interpolates {{variable}} placeholders with recipient data and escapes content.
 */
export function interpolate(value: unknown, recipient: EmailRecipient): string {
  return String(value ?? "").replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
    // Provide sensible default for conference_name if missing
    if (key === "conference_name" && !recipient.conference_name) {
      return "Zenith MUN 2026";
    }
    const result = recipient[key as keyof EmailRecipient];
    return escapeHtml(result ?? "");
  });
}

/**
 * Renders an accessible, email-safe CTA button.
 */
export function renderEmailButton(
  label: string,
  url: string,
  style?: { background?: string; color?: string; alignment?: "left" | "center" | "right" }
): string {
  const bg = style?.background || GOLD;
  const fg = style?.color || BLACK;
  const align = style?.alignment || "center";
  const safeUrl = escapeHtml(sanitizeUrl(url));

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td align="${align}" style="padding:16px 0;">
          <!--[if mso]>
          <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${safeUrl}" style="height:44px;v-text-anchor:middle;width:220px;" arcsize="10%" fillcolor="${bg}" stroke="f">
          <w:anchorlock/>
          <center style="color:${fg};font-family:Arial,sans-serif;font-size:13px;font-weight:bold;letter-spacing:1px;">
            ${escapeHtml(label)}
          </center>
          </v:roundrect>
          <![endif]-->
          <!--[if !mso]><!-->
          <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="
            display:inline-block;
            background-color:${bg};
            color:${fg};
            padding:14px 28px;
            border-radius:4px;
            text-decoration:none;
            font-weight:700;
            font-family:Arial,Helvetica,sans-serif;
            font-size:13px;
            letter-spacing:1.5px;
            text-transform:uppercase;
            border:1px solid ${bg};
          ">
            ${escapeHtml(label)}
          </a>
          <!--<![endif]-->
        </td>
      </tr>
    </table>
  `;
}

/**
 * Renders a single email block to email-safe HTML.
 */
export function renderBlock(block: EmailBlock, recipient: EmailRecipient): string {
  const c = block.content || {};
  const style = block.style || {};

  switch (block.type) {
    case "hero":
      return `
        <tr>
          <td style="padding:40px 32px; background-color:${style.background || BLACK}; text-align:center;">
            <p style="color:${GOLD}; letter-spacing:4px; font-size:11px; margin:0 0 14px 0; font-family:Arial,sans-serif; font-weight:600; text-transform:uppercase;">
              ${escapeHtml(c.tagline || "ZENITH MODEL UNITED NATIONS 2026")}
            </p>
            <h1 style="color:${GOLD_LIGHT}; font-size:28px; line-height:1.25; margin:0 0 12px 0; font-family:'Georgia',serif; font-weight:normal;">
              ${interpolate(c.title || "Your Zenith Journey Begins", recipient)}
            </h1>
            <p style="color:${TEXT_MUTED}; font-size:14px; line-height:1.6; margin:0 auto; max-width:480px; font-family:Arial,sans-serif;">
              ${interpolate(c.subtitle || "Official communications from the Secretariat", recipient)}
            </p>
          </td>
        </tr>
      `;

    case "heading":
      return `
        <tr>
          <td style="padding:24px 32px 12px 32px; text-align:${style.alignment || "left"};">
            <h2 style="color:${style.color || BLACK}; font-size:22px; line-height:1.3; margin:0; font-family:'Georgia',serif; font-weight:normal;">
              ${interpolate(c.text || "", recipient)}
            </h2>
            ${
              c.subtext
                ? `<p style="color:#666666; font-size:13px; margin:6px 0 0 0; font-family:Arial,sans-serif;">${interpolate(
                    c.subtext,
                    recipient
                  )}</p>`
                : ""
            }
          </td>
        </tr>
      `;

    case "text":
      return `
        <tr>
          <td style="padding:12px 32px; color:${style.color || "#333333"}; font-family:Arial,Helvetica,sans-serif; font-size:14px; line-height:1.75; text-align:${style.alignment || "left"};">
            ${interpolate(c.text || "", recipient).replace(/\n/g, "<br/>")}
          </td>
        </tr>
      `;

    case "greeting":
      return `
        <tr>
          <td style="padding:20px 32px 10px 32px; font-family:Arial,Helvetica,sans-serif;">
            <p style="color:${style.color || BLACK}; font-size:16px; font-weight:bold; margin:0;">
              ${interpolate(c.salutation || "Dear {{name}},", recipient)}
            </p>
            ${
              c.openingStatement
                ? `<p style="color:#555555; font-size:14px; line-height:1.7; margin:8px 0 0 0;">${interpolate(
                    c.openingStatement,
                    recipient
                  )}</p>`
                : ""
            }
          </td>
        </tr>
      `;

    case "image": {
      const safeUrl = sanitizeUrl(c.url);
      if (!safeUrl || safeUrl === "#") return "";
      return `
        <tr>
          <td align="center" style="padding:16px 32px;">
            <img src="${escapeHtml(safeUrl)}" alt="${escapeHtml(
        c.alt || "Zenith MUN"
      )}" width="${style.radius ? "100%" : "536"}" style="
              width:100%;
              max-width:536px;
              height:auto;
              display:block;
              border-radius:${style.radius || 4}px;
              border:1px solid #E8E5DF;
            "/>
            ${
              c.caption
                ? `<p style="color:#888888; font-size:11px; text-align:center; margin:8px 0 0 0; font-family:Arial,sans-serif;">${escapeHtml(
                    c.caption
                  )}</p>`
                : ""
            }
          </td>
        </tr>
      `;
    }

    case "appointment":
      return `
        <tr>
          <td style="padding:20px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:${PANEL}; border:1px solid ${BORDER_GOLD}; border-radius:6px; overflow:hidden;">
              <tr>
                <td style="padding:28px 24px; color:${GOLD_LIGHT}; font-family:Arial,Helvetica,sans-serif;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td>
                        <span style="color:${GOLD}; font-size:11px; letter-spacing:2.5px; font-weight:bold; text-transform:uppercase;">
                          OFFICIAL APPOINTMENT DOSSIER
                        </span>
                      </td>
                      <td align="right">
                        <span style="display:inline-block; background-color:#2A2B32; color:${GOLD}; border:1px solid ${BORDER_GOLD}; padding:3px 8px; font-size:10px; border-radius:3px; letter-spacing:1px; text-transform:uppercase;">
                          ${interpolate("{{appointment_status}}", recipient) || "CONFIRMED"}
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h2 style="font-family:'Georgia',serif; color:${GOLD_LIGHT}; font-size:24px; font-weight:normal; margin:16px 0 6px 0;">
                    ${interpolate("{{name}}", recipient)}
                  </h2>
                  <p style="color:${GOLD}; font-size:15px; margin:0 0 16px 0; font-weight:bold;">
                    ${interpolate("{{designation}}", recipient)}
                  </p>
                  <table width="100%" cellpadding="6" cellspacing="0" style="border-top:1px solid #333339; margin-top:12px; font-size:13px;">
                    <tr>
                      <td width="35%" style="color:#8E8A82; padding:8px 0;">Department:</td>
                      <td style="color:#FFFFFF; padding:8px 0; font-weight:600;">${interpolate("{{department}}", recipient) || "Secretariat"}</td>
                    </tr>
                    <tr>
                      <td style="color:#8E8A82; padding:8px 0;">Committee / Wing:</td>
                      <td style="color:#FFFFFF; padding:8px 0; font-weight:600;">${interpolate("{{committee}}", recipient) || "General Assembly"}</td>
                    </tr>
                    <tr>
                      <td style="color:#8E8A82; padding:8px 0;">Application Ref:</td>
                      <td style="color:${GOLD}; padding:8px 0; font-family:monospace; font-size:12px;">${interpolate("{{application_id}}", recipient) || "ZENITH-SEC-001"}</td>
                    </tr>
                  </table>
                  <div style="margin-top:18px;">
                    ${renderEmailButton(
                      c.buttonLabel || "ACCESS APPOINTMENT LETTER",
                      interpolate(c.buttonUrl || "{{appointment_url}}", recipient),
                      { background: GOLD, color: BLACK, alignment: "center" }
                    )}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "portfolio":
      return `
        <tr>
          <td style="padding:20px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:${PANEL}; border:1px solid ${GOLD}; border-radius:6px; overflow:hidden;">
              <tr>
                <td style="padding:28px 24px; color:${GOLD_LIGHT}; font-family:Arial,Helvetica,sans-serif;">
                  <!-- Top Banner with Allotment Badge -->
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td>
                        <span style="color:${GOLD}; font-size:11px; letter-spacing:2.5px; font-weight:bold; text-transform:uppercase;">
                          OFFICIAL PORTFOLIO ALLOTMENT DOSSIER
                        </span>
                      </td>
                      <td align="right">
                        <span style="display:inline-block; background-color:#292722; color:${GOLD}; border:1px solid ${GOLD}; padding:3px 9px; font-size:10px; border-radius:3px; letter-spacing:1px; text-transform:uppercase; font-weight:bold;">
                          ${escapeHtml(c.delegationType || interpolate("{{delegation_type}}", recipient) || "Single Delegation")}
                        </span>
                      </td>
                    </tr>
                  </table>

                  <!-- Allocated Country / Portfolio Header -->
                  <div style="margin:16px 0 10px 0;">
                    <p style="color:#A49E93; font-size:11px; text-transform:uppercase; letter-spacing:1.5px; margin:0 0 4px 0;">
                      Allocated Country / Character / Portfolio
                    </p>
                    <h2 style="font-family:'Georgia',serif; color:#FFFFFF; font-size:26px; margin:0 0 6px 0; font-weight:bold;">
                      ${interpolate(c.country || "{{country}}", recipient) || interpolate(c.portfolio || "{{portfolio}}", recipient) || "Republic of France"}
                    </h2>
                    <p style="color:${GOLD}; font-size:14px; margin:0; font-weight:600;">
                      Representative: ${interpolate("{{name}}", recipient)}
                    </p>
                  </div>

                  <!-- Details Matrix -->
                  <table width="100%" cellpadding="6" cellspacing="0" style="border-top:1px solid #333339; border-bottom:1px solid #333339; margin:16px 0; font-size:13px;">
                    <tr>
                      <td width="36%" style="color:#8E8A82; padding:8px 0;">Assigned Committee:</td>
                      <td style="color:#FFFFFF; padding:8px 0; font-weight:bold;">
                        ${interpolate(c.committeeName || "{{committee}}", recipient) || "United Nations Security Council"}
                      </td>
                    </tr>
                    <tr>
                      <td style="color:#8E8A82; padding:8px 0;">Committee Agenda:</td>
                      <td style="color:${GOLD_LIGHT}; padding:8px 0; line-height:1.5;">
                        ${escapeHtml(c.agenda || "Evaluating Geopolitical Conflict Resolution Mechanisms & Multilateral Sanctions Protocols.")}
                      </td>
                    </tr>
                    <tr>
                      <td style="color:#8E8A82; padding:8px 0;">Executive Dais:</td>
                      <td style="color:#FFFFFF; padding:8px 0;">
                        ${escapeHtml(c.executiveBoard || "Presiding Chair & Vice-Chair")}
                      </td>
                    </tr>
                    <tr>
                      <td style="color:#8E8A82; padding:8px 0;">Country Matrix Ref:</td>
                      <td style="color:${GOLD}; padding:8px 0; font-family:monospace; font-size:12px;">
                        ${interpolate("{{application_id}}", recipient) || "ZENITH-DEL-042"}
                      </td>
                    </tr>
                  </table>

                  <!-- Preparation Deadlines Space -->
                  <div style="background-color:#131418; border-left:3px solid ${GOLD}; padding:12px 16px; margin:14px 0; font-size:12px; color:#C6C1B7; line-height:1.6;">
                    <div style="color:${GOLD}; font-weight:bold; margin-bottom:4px; text-transform:uppercase; font-size:10px; letter-spacing:1px;">
                      Preparation Guidelines & Deadlines:
                    </div>
                    • <strong>Position Paper Due:</strong> ${escapeHtml(c.positionPaperDue || "48 Hours prior to Day 1 plenary sessions")}<br/>
                    • <strong>Rules of Procedure:</strong> ${escapeHtml(c.ropType || "Zenith Sovereign Diplomatic Rules (UNA-USA Modified)")}<br/>
                    • <strong>Dress Code:</strong> Formal Western Diplomatic Attire or National Costume
                  </div>

                  <!-- Action Link Button -->
                  <div style="margin-top:18px;">
                    ${renderEmailButton(
                      c.buttonLabel || "ACCESS PORTFOLIO DOSSIER & STUDY GUIDE",
                      interpolate(c.buttonUrl || "{{portfolio_url}}", recipient) || interpolate("{{appointment_url}}", recipient),
                      { background: GOLD, color: BLACK, alignment: "center" }
                    )}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "benefits":
      return `
        <tr>
          <td style="padding:16px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:#FAF8F5; border:1px solid #E5E0D5; border-radius:6px;">
              <tr>
                <td style="padding:24px; font-family:Arial,Helvetica,sans-serif;">
                  <span style="color:#8A734C; font-size:10px; letter-spacing:2px; font-weight:bold; text-transform:uppercase;">
                    OFFICIAL PRIVILEGES
                  </span>
                  <h3 style="color:${BLACK}; font-family:'Georgia',serif; font-size:20px; font-weight:normal; margin:8px 0 12px 0;">
                    ${escapeHtml(c.title || "Your Secretariat Benefits & Entitlements")}
                  </h3>
                  <p style="color:#555555; font-size:13px; line-height:1.6; margin:0 0 16px 0;">
                    ${escapeHtml(c.description || "As an appointed Secretariat member for Zenith MUN 2026, you are entitled to official accreditation, hospitality, and leadership honors.")}
                  </p>
                  <ul style="color:#333333; font-size:13px; line-height:1.8; margin:0 0 16px 0; padding-left:18px;">
                    <li>Official Letter of Appointment (LOA) & Recommendation (LOR)</li>
                    <li>Exclusive Zenith MUN 2026 Delegate Kit & ID Credential</li>
                    <li>Full access to Secretariat Dining & Executive Networking</li>
                    <li>Performance-based recognition awards and cash stipends</li>
                  </ul>
                  ${renderEmailButton(
                    c.buttonLabel || "EXPLORE ALL BENEFITS",
                    interpolate(c.buttonUrl || "{{benefits_url}}", recipient),
                    { background: BLACK, color: GOLD, alignment: "left" }
                  )}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "award":
      return `
        <tr>
          <td style="padding:20px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:${PANEL}; border:2px solid ${GOLD}; border-radius:6px;">
              <tr>
                <td style="padding:32px 24px; text-align:center; font-family:Arial,sans-serif;">
                  <p style="color:${GOLD}; font-size:11px; letter-spacing:3px; text-transform:uppercase; margin:0 0 8px 0; font-weight:bold;">
                    ZENITH MUN 2026 RECOGNITION
                  </p>
                  <h2 style="color:${GOLD_LIGHT}; font-family:'Georgia',serif; font-size:24px; font-weight:normal; margin:0 0 12px 0;">
                    ${escapeHtml(c.title || "Distinguished Secretariat Member")}
                  </h2>
                  <div style="display:inline-block; background-color:#2A261D; border:1px solid ${GOLD}; padding:10px 24px; border-radius:4px; margin:10px 0;">
                    <span style="color:${GOLD}; font-size:26px; font-weight:bold; font-family:'Georgia',serif;">
                      ${escapeHtml(c.prize || "₹5,000 / Merit Award")}
                    </span>
                  </div>
                  <p style="color:${TEXT_MUTED}; font-size:13px; line-height:1.6; max-width:440px; margin:12px auto 20px auto;">
                    ${escapeHtml(c.description || "In recognition of outstanding dedication, diplomatic acumen, and unwavering commitment to the conference.")}
                  </p>
                  ${renderEmailButton(
                    c.buttonLabel || "VIEW CERTIFICATE",
                    interpolate(c.buttonUrl || "{{certificate_url}}", recipient),
                    { background: GOLD, color: BLACK, alignment: "center" }
                  )}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "schedule":
      return `
        <tr>
          <td style="padding:16px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; border:1px solid #E6E2D8; border-radius:6px; border-left:4px solid ${GOLD};">
              <tr>
                <td style="padding:20px 24px; font-family:Arial,sans-serif;">
                  <span style="color:#9B7E46; font-size:10px; letter-spacing:2px; font-weight:bold; text-transform:uppercase;">
                    OFFICIAL ITINERARY
                  </span>
                  <h3 style="color:${BLACK}; font-family:'Georgia',serif; font-size:18px; margin:6px 0 12px 0; font-weight:normal;">
                    ${escapeHtml(c.title || "Conference Reporting & Session Schedule")}
                  </h3>
                  <table width="100%" cellpadding="6" cellspacing="0" style="font-size:13px; color:#444444;">
                    <tr>
                      <td width="30%" style="font-weight:bold; color:${BLACK};">Dates:</td>
                      <td>${escapeHtml(c.date || "Zenith MUN 2026 Main Sessions")}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:${BLACK};">Reporting:</td>
                      <td>${escapeHtml(c.time || "08:30 AM IST sharp")}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:${BLACK};">Venue:</td>
                      <td>${escapeHtml(c.venue || "Zenith Diplomatic Enclave & Assembly Hall")}</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "committee":
      return `
        <tr>
          <td style="padding:16px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:${PANEL}; border:1px solid ${BORDER_GOLD}; border-radius:6px;">
              <tr>
                <td style="padding:22px; font-family:Arial,sans-serif; color:${GOLD_LIGHT};">
                  <span style="color:${GOLD}; font-size:10px; letter-spacing:2px; text-transform:uppercase; font-weight:bold;">
                    COMMITTEE BRIEFING
                  </span>
                  <h3 style="color:${GOLD_LIGHT}; font-family:'Georgia',serif; font-size:19px; margin:8px 0 6px 0; font-weight:normal;">
                    ${interpolate(c.committeeName || "{{committee}}", recipient) || "UN Security Council"}
                  </h3>
                  <p style="color:${TEXT_MUTED}; font-size:13px; line-height:1.6; margin:0 0 12px 0;">
                    ${escapeHtml(c.agenda || "Agenda: Modernizing Global Conflict Resolution Mechanisms & Multilateral Sanctions Protocols.")}
                  </p>
                  <p style="color:#9E9A92; font-size:12px; margin:0;">
                    Executive Board: <strong style="color:${GOLD_LIGHT};">${escapeHtml(c.executiveBoard || "Chairs & Co-Chairs")}</strong>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "profile":
      return `
        <tr>
          <td style="padding:16px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:#FAF8F5; border:1px solid #E8E5DD; border-radius:6px;">
              <tr>
                <td style="padding:20px; font-family:Arial,sans-serif;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="64" valign="top">
                        <div style="width:54px; height:54px; border-radius:27px; background-color:${BLACK}; border:2px solid ${GOLD}; text-align:center; line-height:54px; color:${GOLD}; font-weight:bold; font-size:20px;">
                          ${(recipient.first_name || recipient.name || "Z").charAt(0).toUpperCase()}
                        </div>
                      </td>
                      <td style="padding-left:14px;" valign="top">
                        <h4 style="margin:0 0 4px 0; font-size:16px; color:${BLACK}; font-weight:bold;">
                          ${interpolate("{{name}}", recipient)}
                        </h4>
                        <p style="margin:0 0 4px 0; font-size:13px; color:#666666;">
                          ${interpolate("{{email}}", recipient)}
                        </p>
                        <p style="margin:0; font-size:12px; color:${GOLD}; font-weight:bold;">
                          Role: ${interpolate("{{designation}}", recipient) || "Participant"}
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "button":
      return `
        <tr>
          <td style="padding:16px 32px; text-align:${style.alignment || "center"};">
            ${renderEmailButton(
              interpolate(c.label || "EXPLORE ZENITH", recipient),
              interpolate(c.url || "https://zenvitra.xyz", recipient),
              {
                background: style.background || GOLD,
                color: style.color || BLACK,
                alignment: style.alignment || "center",
              }
            )}
          </td>
        </tr>
      `;

    case "twocolumn":
      return `
        <tr>
          <td style="padding:16px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td width="48%" valign="top" style="background-color:#FAF9F6; border:1px solid #E6E2D8; border-radius:6px; padding:18px; font-family:Arial,sans-serif;">
                  <h4 style="color:${BLACK}; margin:0 0 8px 0; font-size:15px; font-weight:bold;">
                    ${interpolate(c.leftTitle || "Diplomatic Protocol", recipient)}
                  </h4>
                  <p style="color:#555555; font-size:12px; line-height:1.6; margin:0;">
                    ${interpolate(c.leftText || "Strict adherence to UN parliamentary rules and dress etiquette.", recipient)}
                  </p>
                </td>
                <td width="4%"></td>
                <td width="48%" valign="top" style="background-color:#FAF9F6; border:1px solid #E6E2D8; border-radius:6px; padding:18px; font-family:Arial,sans-serif;">
                  <h4 style="color:${BLACK}; margin:0 0 8px 0; font-size:15px; font-weight:bold;">
                    ${interpolate(c.rightTitle || "Delegate Support", recipient)}
                  </h4>
                  <p style="color:#555555; font-size:12px; line-height:1.6; margin:0;">
                    ${interpolate(c.rightText || "24/7 technical desk and Secretariat hotline assistance.", recipient)}
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "pdf_attachment":
      return `
        <tr>
          <td style="padding:16px 32px;">
            <table width="100%" role="presentation" cellpadding="0" cellspacing="0" style="background-color:#16171C; border:1px dashed ${BORDER_GOLD}; border-radius:6px;">
              <tr>
                <td style="padding:18px 22px; font-family:Arial,sans-serif;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="36" valign="middle">
                        <span style="font-size:24px; color:${GOLD};">&#128196;</span>
                      </td>
                      <td style="padding-left:12px;" valign="middle">
                        <p style="color:${GOLD_LIGHT}; font-size:13px; font-weight:bold; margin:0;">
                          ${escapeHtml(c.filename || "Appointment_Letter.pdf")}
                        </p>
                        <p style="color:#8E8A82; font-size:11px; margin:4px 0 0 0;">
                          Official attached document (${escapeHtml(c.size || "< 2 MB")})
                        </p>
                      </td>
                      <td align="right" valign="middle">
                        <span style="font-size:11px; color:${GOLD}; font-weight:bold; letter-spacing:1px; text-transform:uppercase;">
                          ATTACHED
                        </span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "divider":
      return `
        <tr>
          <td style="padding:14px 32px;">
            <hr style="border:0; border-top:1px solid ${style.color || "#E8E4DA"}; margin:0;"/>
          </td>
        </tr>
      `;

    case "social":
      return `
        <tr>
          <td align="center" style="padding:16px 32px; font-family:Arial,sans-serif;">
            <p style="color:#888888; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; margin:0 0 10px 0;">
              Connect with Zenith Secretariat
            </p>
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:0 8px;">
                  <a href="${escapeHtml(sanitizeUrl(c.instagram || "https://instagram.com/zenvitra"))}" style="color:${GOLD}; text-decoration:none; font-size:12px; font-weight:bold;">
                    Instagram
                  </a>
                </td>
                <td style="color:#CCCCCC;">•</td>
                <td style="padding:0 8px;">
                  <a href="${escapeHtml(sanitizeUrl(c.linkedin || "https://linkedin.com/company/zenvitra"))}" style="color:${GOLD}; text-decoration:none; font-size:12px; font-weight:bold;">
                    LinkedIn
                  </a>
                </td>
                <td style="color:#CCCCCC;">•</td>
                <td style="padding:0 8px;">
                  <a href="${escapeHtml(sanitizeUrl(c.website || "https://zenvitra.xyz"))}" style="color:${GOLD}; text-decoration:none; font-size:12px; font-weight:bold;">
                    Zenvitra.xyz
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case "footer":
      return `
        <tr>
          <td align="center" style="background-color:${BLACK}; color:#BDB6A8; padding:36px 32px; font-family:Arial,Helvetica,sans-serif;">
            <h3 style="color:${GOLD}; font-family:'Georgia',serif; font-size:18px; letter-spacing:4px; margin:0 0 6px 0; font-weight:normal;">
              ZENITH
            </h3>
            <p style="color:#7E7970; font-size:10px; letter-spacing:2px; text-transform:uppercase; margin:0 0 16px 0;">
              POWERED BY ZENVITRA · ZENITH MUN 2026
            </p>
            <p style="font-size:12px; color:#A49E93; line-height:1.6; max-width:460px; margin:0 0 14px 0;">
              ${escapeHtml(c.text || "Beyond the ordinary. Empowering future global leaders through sovereign diplomacy.")}
            </p>
            <p style="font-size:11px; color:#68635B; margin:0; line-height:1.5;">
              This official communication was sent to <span style="color:#A49E93;">${interpolate("{{email}}", recipient)}</span>.<br/>
              If you believe this was received in error, please contact <a href="mailto:events@zenvitra.xyz" style="color:${GOLD}; text-decoration:underline;">events@zenvitra.xyz</a>.
            </p>
          </td>
        </tr>
      `;

    default:
      return "";
  }
}

/**
 * Renders complete, email-client compliant HTML document.
 */
export function renderZenithEmail(
  design: EmailDesign,
  recipient: EmailRecipient,
  preheader = ""
): string {
  const blocks = (design.blocks || [])
    .map((block) => renderBlock(block, recipient))
    .join("");

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8"/>
  <meta http-equiv="X-UA-Compatible" content="IE=edge"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no"/>
  <title>Zenith MUN 2026</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #EEEDE9; }
    @media screen and (max-width: 620px) {
      .email-container { width: 100% !important; margin: auto !important; }
      .stack-column { display: block !important; width: 100% !important; max-width: 100% !important; direction: ltr !important; }
      .mobile-padding { padding-left: 18px !important; padding-right: 18px !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#EEEDE9; font-family:Arial,Helvetica,sans-serif;">
  <!-- Hidden Preheader -->
  <div style="display:none; font-size:1px; color:#EEEDE9; line-height:1px; max-height:0px; max-width:0px; opacity:0; overflow:hidden;">
    ${escapeHtml(preheader)}
    &#847; &zwnj; &nbsp; &#8199; &shy; &#847; &zwnj; &nbsp; &#8199; &shy;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#EEEDE9; table-layout:fixed;">
    <tr>
      <td align="center" style="padding:28px 12px;">
        <!-- Container -->
        <table role="presentation" class="email-container" width="${design.width || 600}" cellpadding="0" cellspacing="0" border="0" style="
          max-width:600px;
          width:100%;
          background-color:${design.background || "#FFFFFF"};
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          border-radius: 8px;
          overflow: hidden;
        ">
          ${blocks}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Plain-text fallback generator for RFC compliance.
 */
export function renderZenithEmailText(design: EmailDesign, recipient: EmailRecipient): string {
  const lines: string[] = [
    "ZENITH MODEL UNITED NATIONS 2026",
    "Premier Edition — Powered by Zenvitra",
    "====================================",
    "",
  ];

  for (const block of design.blocks || []) {
    const c = block.content || {};
    switch (block.type) {
      case "hero":
        lines.push(interpolate(c.title || "Zenith MUN 2026", recipient));
        lines.push(interpolate(c.subtitle || "", recipient));
        lines.push("");
        break;
      case "greeting":
        lines.push(interpolate(c.salutation || "Dear {{name}},", recipient));
        if (c.openingStatement) lines.push(interpolate(c.openingStatement, recipient));
        lines.push("");
        break;
      case "heading":
      case "text":
        lines.push(interpolate(c.text || "", recipient));
        lines.push("");
        break;
      case "appointment":
        lines.push("OFFICIAL APPOINTMENT DOSSIER:");
        lines.push(`Name: ${interpolate("{{name}}", recipient)}`);
        lines.push(`Designation: ${interpolate("{{designation}}", recipient)}`);
        lines.push(`Department: ${interpolate("{{department}}", recipient)}`);
        lines.push(`Committee: ${interpolate("{{committee}}", recipient)}`);
        lines.push(`Application Ref: ${interpolate("{{application_id}}", recipient)}`);
        lines.push(`Appointment Link: ${interpolate("{{appointment_url}}", recipient)}`);
        lines.push("");
        break;
      case "portfolio":
        lines.push("OFFICIAL PORTFOLIO ALLOTMENT DOSSIER:");
        lines.push(`Delegate: ${interpolate("{{name}}", recipient)}`);
        lines.push(`Allocated Country / Character: ${interpolate(c.country || "{{country}}", recipient) || interpolate(c.portfolio || "{{portfolio}}", recipient)}`);
        lines.push(`Assigned Committee: ${interpolate(c.committeeName || "{{committee}}", recipient)}`);
        lines.push(`Delegation Type: ${escapeHtml(c.delegationType || interpolate("{{delegation_type}}", recipient) || "Single Delegation")}`);
        lines.push(`Agenda: ${escapeHtml(c.agenda || "")}`);
        lines.push(`Portfolio Link: ${interpolate(c.buttonUrl || "{{portfolio_url}}", recipient)}`);
        lines.push("");
        break;
      case "benefits":
        lines.push(`BENEFITS: ${c.title || "Your Secretariat Benefits"}`);
        lines.push(c.description || "");
        lines.push(`Explore: ${interpolate("{{benefits_url}}", recipient)}`);
        lines.push("");
        break;
      case "award":
        lines.push(`AWARD: ${c.title || "Excellence Award"} - ${c.prize || ""}`);
        lines.push(c.description || "");
        lines.push(`Certificate: ${interpolate("{{certificate_url}}", recipient)}`);
        lines.push("");
        break;
      case "schedule":
        lines.push(`SCHEDULE: ${c.title || "Conference Schedule"}`);
        lines.push(`Date: ${c.date || ""}`);
        lines.push(`Time: ${c.time || ""}`);
        lines.push(`Venue: ${c.venue || ""}`);
        lines.push("");
        break;
      case "button":
        lines.push(`[${interpolate(c.label || "Click here", recipient)}]: ${interpolate(c.url || "", recipient)}`);
        lines.push("");
        break;
      case "footer":
        lines.push("------------------------------------");
        lines.push("Zenith Model United Nations 2026");
        lines.push("Beyond the ordinary. Powered by Zenvitra.");
        lines.push("https://zenvitra.xyz");
        break;
    }
  }

  return lines.join("\n");
}
