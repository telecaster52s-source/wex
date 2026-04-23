# WEX Marina Deployment Files

Bu paket, canlıya çıkış için gereken temel deployment dosyalarını içerir.

## İçerik
- `vercel.json`
- `.env.example`
- `apps/web/.env.local.example`
- `apps/web/lib/env.ts`
- `apps/web/lib/supabase-client.ts`
- `apps/web/lib/supabase-server.ts`
- `apps/web/lib/stripe.ts`
- `apps/web/lib/iyzico.ts`
- `apps/web/app/api/payments/stripe/route.ts`
- `apps/web/app/api/payments/iyzico/route.ts`
- `apps/web/app/api/payments/iyzico/callback/route.ts`
- `apps/web/app/api/webhooks/stripe/route.ts`
- `DEPLOY_CHECKLIST.md`

## Kullanım
Bu dosyaları mevcut Next.js projenin içine aynı yollarla kopyala.

## Sonra
1. Vercel env değişkenlerini gir
2. Supabase schema'yı çalıştır
3. Stripe webhook'u bağla
4. iyzico callback URL'ini ayarla
5. redeploy et
