import { NextRequest, NextResponse } from "next/server";
import { initializeCheckoutForm } from "@/lib/iyzico";
import { env } from "@/lib/env";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const {
    bookingCode,
    price,
    paidPrice,
    currency = "TRY",
    customer,
    billingAddress,
    shippingAddress,
    basketItems
  } = body;

  const payload = {
    locale: "tr",
    conversationId: bookingCode,
    price,
    paidPrice,
    currency,
    basketId: bookingCode,
    paymentGroup: "PRODUCT",
    callbackUrl: env.iyzicoCallbackUrl,
    buyer: customer,
    shippingAddress,
    billingAddress,
    basketItems
  };

  const result = await initializeCheckoutForm(payload);

  return NextResponse.json({
    token: result.token,
    paymentPageUrl: result.paymentPageUrl,
    checkoutFormContent: result.checkoutFormContent
  });
}
