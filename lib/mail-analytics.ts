import type { EmailStats, EmailDelivery, EmailEvent } from "@/types/email";

export interface DeliveryWithEvents extends EmailDelivery {
  events?: EmailEvent[];
}

/**
 * Calculates accurate, privacy-preserving campaign email performance metrics.
 */
export function calculateCampaignStats(deliveries: EmailDelivery[]): EmailStats {
  const total = deliveries.length;
  if (total === 0) {
    return {
      sent: 0,
      delivered: 0,
      unique_opens: 0,
      unique_clicks: 0,
      bounced: 0,
      complaints: 0,
      delivery_rate: 0,
      open_rate: 0,
      click_rate: 0,
    };
  }

  let sent = 0;
  let delivered = 0;
  let uniqueOpens = 0;
  let uniqueClicks = 0;
  let bounced = 0;
  let complaints = 0;

  for (const del of deliveries) {
    if (del.status !== "queued") sent++;
    if (del.status === "delivered" || del.status === "opened" || del.status === "clicked") {
      delivered++;
    }
    if (del.opened_at || del.status === "opened" || del.status === "clicked") {
      uniqueOpens++;
    }
    if (del.clicked_at || del.status === "clicked") {
      uniqueClicks++;
    }
    if (del.status === "bounced") {
      bounced++;
    }
    if (del.status === "complained") {
      complaints++;
    }
  }

  const deliveryRate = sent > 0 ? (delivered / sent) * 100 : 0;
  const openRate = delivered > 0 ? (uniqueOpens / delivered) * 100 : 0;
  const clickRate = uniqueOpens > 0 ? (uniqueClicks / uniqueOpens) * 100 : 0;

  return {
    sent,
    delivered,
    unique_opens: uniqueOpens,
    unique_clicks: uniqueClicks,
    bounced,
    complaints,
    delivery_rate: Math.round(deliveryRate * 10) / 10,
    open_rate: Math.round(openRate * 10) / 10,
    click_rate: Math.round(clickRate * 10) / 10,
  };
}
