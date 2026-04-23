import { NextRequest, NextResponse } from "next/server";
import { retrieveCheckoutFormResult } from "@/lib/iyzico";
import { getServiceSupabase } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const token = formData.get("token")?.toString();

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const result: any = await retrieveCheckoutFormResult(token);
  const bookingCode = result.conversationId;
  const paymentStatus = result.paymentStatus;
  const supabase = getServiceSupabase();

  if (bookingCode && paymentStatus === "SUCCESS") {
    await supabase
      .from("bookings")
      .update({ status: "confirmed", payment_status: "paid" })
      .eq("booking_code", bookingCode);

    await supabase.from("payments").insert({
      provider: "iyzico",
      provider_payment_id: result.paymentId?.toString() ?? token,
      amount: result.paidPrice ?? result.price,
      currency: result.currency ?? "TRY",
      status: "paid",
      raw_response: result
    });
  }

  return NextResponse.redirect(new URL(`/checkout/success?booking=${bookingCode}`, req.url));
}
