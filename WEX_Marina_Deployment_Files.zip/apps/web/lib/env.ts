function required(name: string, value?: string) {
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

export const env = {
  appUrl: required("NEXT_PUBLIC_APP_URL", process.env.NEXT_PUBLIC_APP_URL),
  siteName: required("NEXT_PUBLIC_SITE_NAME", process.env.NEXT_PUBLIC_SITE_NAME),

  supabaseUrl: required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL),
  supabaseAnonKey: required("NEXT_PUBLIC_SUPABASE_ANON_KEY", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  supabaseServiceRoleKey: required("SUPABASE_SERVICE_ROLE_KEY", process.env.SUPABASE_SERVICE_ROLE_KEY),

  stripeSecretKey: required("STRIPE_SECRET_KEY", process.env.STRIPE_SECRET_KEY),
  stripePublishableKey: required("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY", process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
  stripeWebhookSecret: required("STRIPE_WEBHOOK_SECRET", process.env.STRIPE_WEBHOOK_SECRET),

  iyzicoApiKey: required("IYZICO_API_KEY", process.env.IYZICO_API_KEY),
  iyzicoSecretKey: required("IYZICO_SECRET_KEY", process.env.IYZICO_SECRET_KEY),
  iyzicoBaseUrl: required("IYZICO_BASE_URL", process.env.IYZICO_BASE_URL),
  iyzicoCallbackUrl: required("IYZICO_CALLBACK_URL", process.env.IYZICO_CALLBACK_URL),

  mapboxToken: process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "",
  n8nBookingCreated: process.env.N8N_WEBHOOK_BOOKING_CREATED ?? "",
  n8nPaymentPaid: process.env.N8N_WEBHOOK_PAYMENT_PAID ?? "",
  n8nBookingCancelled: process.env.N8N_WEBHOOK_BOOKING_CANCELLED ?? "",
  n8nBoatCreated: process.env.N8N_WEBHOOK_BOAT_CREATED ?? ""
};
