import crypto from "crypto";
import { env } from "./env";

function randomString(length = 8) {
  return crypto.randomBytes(length).toString("hex");
}

function buildIyzicoHeaders(uriPath: string, body: object) {
  const apiKey = env.iyzicoApiKey;
  const secretKey = env.iyzicoSecretKey;
  const randomKey = randomString(8);
  const payload = JSON.stringify(body);

  const signature = crypto
    .createHmac("sha256", secretKey)
    .update(randomKey + uriPath + payload)
    .digest("base64");

  return {
    "Content-Type": "application/json",
    Authorization: `IYZWSv2 ${signature}`,
    "x-iyzi-rnd": randomKey,
    "x-iyzi-client-version": "wex-marina-1.0.0",
    "x-iyzi-api-key": apiKey
  };
}

export async function initializeCheckoutForm(body: object) {
  const uriPath = "/payment/iyzipos/checkoutform/initialize/auth/ecom";
  const res = await fetch(`${env.iyzicoBaseUrl}${uriPath}`, {
    method: "POST",
    headers: buildIyzicoHeaders(uriPath, body),
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    throw new Error(`iyzico initialize failed: ${res.status}`);
  }

  return res.json();
}

export async function retrieveCheckoutFormResult(token: string, conversationId?: string) {
  const uriPath = "/payment/iyzipos/checkoutform/auth/ecom/detail";
  const body = { token, conversationId };
  const res = await fetch(`${env.iyzicoBaseUrl}${uriPath}`, {
    method: "POST",
    headers: buildIyzicoHeaders(uriPath, body),
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    throw new Error(`iyzico retrieve failed: ${res.status}`);
  }

  return res.json();
}
