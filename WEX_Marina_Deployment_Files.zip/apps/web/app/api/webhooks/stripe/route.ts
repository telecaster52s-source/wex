import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { getServiceSupabase } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  const rawBody = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, env.stripeWebhookSecret);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  const supabase = getServiceSupabase();

  if (event.type === "checkout.session.completed") {
    const session: any = event.data.object;
    const bookingCode = session.metadata?.bookingCode;

    if (bookingCode) {
      await supabase
        .from("bookings")
        .update({ status: "confirmed", payment_status: "paid" })
        .eq("booking_code", bookingCode);

      await supabase.from("payments").insert({
        provider: "stripe",
        provider_payment_id: session.payment_intent?.toString() ?? session.id,
        amount: ((session.amount_total ?? 0) / 100).toFixed(2),
        currency: session.currency?.toUpperCase() ?? "EUR",
        status: "paid",
        raw_response: session
      });
    }
  }

  return NextResponse.json({ received: true });
}
