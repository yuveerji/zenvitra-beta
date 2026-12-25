import { verifySession, type VerifiedSession } from "@/lib/session";
import { NextRequest } from "next/server";

export const MAIL_PERMISSIONS = {
  DASHBOARD_VIEW: "mail.dashboard.view",
  TEMPLATES_READ: "mail.templates.read",
  TEMPLATES_WRITE: "mail.templates.write",
  CAMPAIGNS_CREATE: "mail.campaigns.create",
  CAMPAIGNS_SEND: "mail.campaigns.send",
  CAMPAIGNS_SCHEDULE: "mail.campaigns.schedule",
  ANALYTICS_VIEW: "mail.analytics.view",
  ATTACHMENTS_UPLOAD: "mail.attachments.upload",
  ATTACHMENTS_DELETE: "mail.attachments.delete",
  AMP_MANAGE: "mail.amp.manage",
  RECIPIENTS_MANAGE: "mail.recipients.manage",
} as const;

export type MailPermission = typeof MAIL_PERMISSIONS[keyof typeof MAIL_PERMISSIONS];

export const ROLE_MAIL_PERMISSIONS: Record<string, MailPermission[]> = {
  FOUNDER: Object.values(MAIL_PERMISSIONS),
  CO_FOUNDER: Object.values(MAIL_PERMISSIONS),
  ADMIN: Object.values(MAIL_PERMISSIONS),
  SUPER_ADMIN: Object.values(MAIL_PERMISSIONS),
  SECRETARY_GENERAL: [
    MAIL_PERMISSIONS.DASHBOARD_VIEW,
    MAIL_PERMISSIONS.TEMPLATES_READ,
    MAIL_PERMISSIONS.TEMPLATES_WRITE,
    MAIL_PERMISSIONS.CAMPAIGNS_CREATE,
    MAIL_PERMISSIONS.CAMPAIGNS_SEND,
    MAIL_PERMISSIONS.CAMPAIGNS_SCHEDULE,
    MAIL_PERMISSIONS.ANALYTICS_VIEW,
    MAIL_PERMISSIONS.ATTACHMENTS_UPLOAD,
    MAIL_PERMISSIONS.ATTACHMENTS_DELETE,
    MAIL_PERMISSIONS.RECIPIENTS_MANAGE,
    MAIL_PERMISSIONS.AMP_MANAGE,
  ],
  DIRECTOR_GENERAL: [
    MAIL_PERMISSIONS.DASHBOARD_VIEW,
    MAIL_PERMISSIONS.TEMPLATES_READ,
    MAIL_PERMISSIONS.TEMPLATES_WRITE,
    MAIL_PERMISSIONS.CAMPAIGNS_CREATE,
    MAIL_PERMISSIONS.CAMPAIGNS_SEND,
    MAIL_PERMISSIONS.ANALYTICS_VIEW,
    MAIL_PERMISSIONS.ATTACHMENTS_UPLOAD,
    MAIL_PERMISSIONS.RECIPIENTS_MANAGE,
  ],
  HEAD_OF_PR: [
    MAIL_PERMISSIONS.DASHBOARD_VIEW,
    MAIL_PERMISSIONS.TEMPLATES_READ,
    MAIL_PERMISSIONS.TEMPLATES_WRITE,
    MAIL_PERMISSIONS.CAMPAIGNS_CREATE,
    MAIL_PERMISSIONS.ANALYTICS_VIEW,
    MAIL_PERMISSIONS.ATTACHMENTS_UPLOAD,
  ],
  HEAD_OF_MARKETING: [
    MAIL_PERMISSIONS.DASHBOARD_VIEW,
    MAIL_PERMISSIONS.TEMPLATES_READ,
    MAIL_PERMISSIONS.TEMPLATES_WRITE,
    MAIL_PERMISSIONS.CAMPAIGNS_CREATE,
    MAIL_PERMISSIONS.ANALYTICS_VIEW,
    MAIL_PERMISSIONS.ATTACHMENTS_UPLOAD,
  ],
  HEAD_OF_MEDIA: [
    MAIL_PERMISSIONS.DASHBOARD_VIEW,
    MAIL_PERMISSIONS.TEMPLATES_READ,
    MAIL_PERMISSIONS.CAMPAIGNS_CREATE,
    MAIL_PERMISSIONS.ANALYTICS_VIEW,
  ],
  DEPARTMENT_HEAD: [
    MAIL_PERMISSIONS.DASHBOARD_VIEW,
    MAIL_PERMISSIONS.TEMPLATES_READ,
    MAIL_PERMISSIONS.CAMPAIGNS_CREATE,
  ],
  CORE_TEAM: [
    MAIL_PERMISSIONS.DASHBOARD_VIEW,
    MAIL_PERMISSIONS.TEMPLATES_READ,
    MAIL_PERMISSIONS.TEMPLATES_WRITE,
    MAIL_PERMISSIONS.CAMPAIGNS_CREATE,
    MAIL_PERMISSIONS.ANALYTICS_VIEW,
  ],
};

/**
 * Checks if a role has the specified permission.
 */
export function hasMailPermission(role: string | null | undefined, permission: MailPermission): boolean {
  if (!role) return false;
  const upperRole = role.toUpperCase().replace(/\s+/g, "_");

  // Founders & Admins automatically have all permissions
  if (
    upperRole === "FOUNDER" ||
    upperRole === "CO_FOUNDER" ||
    upperRole === "ADMIN" ||
    upperRole === "SUPER_ADMIN"
  ) {
    return true;
  }

  const permissions = ROLE_MAIL_PERMISSIONS[upperRole] || [];
  return permissions.includes(permission);
}

/**
 * Validates request authorization for Mail Studio server endpoints.
 */
export async function requireMailPermission(
  req?: NextRequest,
  permission: MailPermission = MAIL_PERMISSIONS.DASHBOARD_VIEW
): Promise<{ authorized: boolean; session: VerifiedSession; error?: string; status?: number }> {
  try {
    const session = await verifySession();

    if (!session || !session.isAuth || !session.userId) {
      return {
        authorized: false,
        session,
        error: "Authentication required to access Zenith Mail Studio",
        status: 401,
      };
    }

    if (!hasMailPermission(session.role, permission)) {
      return {
        authorized: false,
        session,
        error: `Unauthorized: Role '${session.role}' lacks permission '${permission}'`,
        status: 403,
      };
    }

    return { authorized: true, session };
  } catch (err: any) {
    return {
      authorized: false,
      session: { isAuth: false, userId: null, username: null, email: null, role: null },
      error: err?.message || "Internal authorization check failed",
      status: 500,
    };
  }
}
