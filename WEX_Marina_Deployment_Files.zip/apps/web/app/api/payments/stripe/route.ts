import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const { bookingCode, boatName, amountCents, currency = "eur" } = body;

  if (!bookingCode || !boatName || !amountCents) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${env.appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.appUrl}/checkout/cancel`,
    metadata: { bookingCode },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency,
          unit_amount: amountCents,
          product_data: { name: boatName }
        }
      }
    ]
  });

  return NextResponse.json({ url: session.url });
}
