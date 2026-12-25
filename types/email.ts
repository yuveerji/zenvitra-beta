export type EmailBlockType =
  | "hero"
  | "heading"
  | "text"
  | "image"
  | "greeting"
  | "appointment"
  | "portfolio"
  | "benefits"
  | "award"
  | "schedule"
  | "committee"
  | "profile"
  | "button"
  | "twocolumn"
  | "divider"
  | "social"
  | "footer"
  | "pdf_attachment";

export interface EmailBlockStyle {
  background?: string;
  color?: string;
  padding?: number;
  radius?: number;
  alignment?: "left" | "center" | "right";
  border?: string;
  fontSize?: number;
  lineHeight?: number;
}

export interface EmailBlock {
  id: string;
  type: EmailBlockType;
  content: Record<string, any>;
  style?: EmailBlockStyle;
}

export interface EmailDesign {
  version: 1;
  background: string;
  width: number;
  blocks: EmailBlock[];
}

export interface EmailRecipient {
  id?: string;
  name: string;
  first_name: string;
  email: string;
  application_id?: string;
  designation?: string;
  department?: string;
  committee?: string;
  appointment_status?: string;
  portfolio?: string;
  country?: string;
  delegation_type?: string;
  conference_name?: string;
  appointment_url?: string;
  certificate_url?: string;
  benefits_url?: string;
  portfolio_url?: string;
  audience_type?: "secretariat" | "eb" | "delegate" | "department_head" | "general" | string;
  is_active?: boolean;
  [key: string]: any;
}

export interface EmailTemplate {
  id: string;
  name: string;
  category: string;
  subject: string;
  preheader?: string;
  design: EmailDesign;
  html_snapshot?: string;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

export interface EmailCampaign {
  id: string;
  name: string;
  template_id?: string;
  status: "draft" | "scheduled" | "sending" | "completed" | "paused" | "failed";
  subject: string;
  preheader?: string;
  design: EmailDesign;
  recipient_ids?: string[];
  target_filter?: {
    audience_type?: string;
    department?: string;
    committee?: string;
  };
  scheduled_at?: string;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
  stats?: EmailStats;
}

export interface EmailDelivery {
  id: string;
  campaign_id?: string;
  recipient_email: string;
  recipient_name?: string;
  provider_id?: string;
  status: "queued" | "sent" | "delivered" | "bounced" | "complained" | "opened" | "clicked" | "failed";
  sent_at?: string;
  delivered_at?: string;
  opened_at?: string;
  clicked_at?: string;
  error_details?: string;
  created_at: string;
}

export interface EmailEvent {
  id: string;
  delivery_id: string;
  event_type: "email.sent" | "email.delivered" | "email.opened" | "email.clicked" | "email.bounced" | "email.complained" | string;
  event_data?: Record<string, any>;
  occurred_at: string;
}

export interface EmailAttachment {
  id: string;
  campaign_id?: string;
  storage_path: string;
  filename: string;
  content_type: string;
  file_size?: number;
  is_private?: boolean;
  created_at?: string;
}

export interface EmailSuppression {
  id: string;
  email: string;
  reason: "unsubscribe" | "bounce" | "complaint" | "manual";
  created_at: string;
}

export interface EmailStats {
  sent: number;
  delivered: number;
  unique_opens: number;
  unique_clicks: number;
  bounced: number;
  complaints: number;
  delivery_rate: number;
  open_rate: number;
  click_rate: number;
}

export interface EmailProviderAttachment {
  filename: string;
  content: Buffer | string;
  contentType?: string;
}

export interface EmailProvider {
  sendStandard(input: {
    to: string;
    subject: string;
    html: string;
    text?: string;
    from?: string;
    attachments?: EmailProviderAttachment[];
    tags?: Array<{ name: string; value: string }>;
  }): Promise<{ id: string }>;

  sendDynamic?(input: {
    to: string;
    subject: string;
    html: string;
    text?: string;
    ampHtml: string;
    from?: string;
    attachments?: EmailProviderAttachment[];
    tags?: Array<{ name: string; value: string }>;
  }): Promise<{ id: string }>;
}
