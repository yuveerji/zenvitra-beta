import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Webhook } from "svix";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const webhookSecret = process.env.RESEND_WEBHOOK_SECRET;

    let event: any;

    if (webhookSecret) {
      const svixId = req.headers.get("svix-id");
      const svixTimestamp = req.headers.get("svix-timestamp");
      const svixSignature = req.headers.get("svix-signature");

      if (!svixId || !svixTimestamp || !svixSignature) {
        return NextResponse.json({ error: "Missing required svix headers" }, { status: 400 });
      }

      const wh = new Webhook(webhookSecret);
      event = wh.verify(rawBody, {
        "svix-id": svixId,
        "svix-timestamp": svixTimestamp,
        "svix-signature": svixSignature,
      });
    } else {
      // In dev mode without secret configured, parse body directly
      event = JSON.parse(rawBody);
    }

    const eventType = event.type || "unknown";
    const eventData = event.data || {};
    const deliveryId = eventData.tags?.delivery_id;

    if (deliveryId) {
      // 1. Record event
      await db.emailEvent.create({
        data: {
          deliveryId,
          eventType,
          eventData: JSON.stringify(eventData),
        },
      });

      // 2. Map status to delivery record
      const statusMap: Record<string, string> = {
        "email.sent": "sent",
        "email.delivered": "delivered",
        "email.delivery_delayed": "delayed",
        "email.bounced": "bounced",
        "email.complained": "complained",
        "email.opened": "opened",
        "email.clicked": "clicked",
      };

      const mappedStatus = statusMap[eventType];
      if (mappedStatus) {
        const updateData: any = { status: mappedStatus };
        const now = new Date();
        if (mappedStatus === "delivered") updateData.deliveredAt = now;
        if (mappedStatus === "opened") updateData.openedAt = now;
        if (mappedStatus === "clicked") updateData.clickedAt = now;

        await db.emailDelivery.update({
          where: { id: deliveryId },
          data: updateData,
        });
      }

      // 3. Handle suppressions for bounce or complaint
      if (eventType === "email.bounced" || eventType === "email.complained") {
        const recipientEmail = eventData.to?.[0];
        if (recipientEmail) {
          await db.emailSuppression.upsert({
            where: { email: recipientEmail.toLowerCase().trim() },
            update: { reason: eventType.replace("email.", "") },
            create: {
              email: recipientEmail.toLowerCase().trim(),
              reason: eventType.replace("email.", ""),
            },
          });
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("[Zenith Mail Webhook] Error processing event:", err);
    return NextResponse.json({ error: "Invalid webhook payload or signature" }, { status: 400 });
  }
}
