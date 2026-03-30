import { Router, type IRouter, type Request, type Response } from "express";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

const OTP_TTL_MS = 10 * 60 * 1000;

interface OtpEntry {
  code: string;
  phone: string;
  shopName: string;
  expiresAt: number;
}

const otpStore = new Map<string, OtpEntry>();

function generateOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function normalizePhone(raw: string): string {
  let p = raw.replace(/\D/g, "");
  if (p.startsWith("880")) p = p.slice(3);
  if (p.startsWith("0")) p = p.slice(1);
  return "+880" + p;
}

async function sendSms(phone: string, message: string): Promise<void> {
  const sid = process.env["TWILIO_ACCOUNT_SID"];
  const token = process.env["TWILIO_AUTH_TOKEN"];
  const from = process.env["TWILIO_PHONE_NUMBER"];

  if (sid && token && from) {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;
    const body = new URLSearchParams({ To: phone, From: from, Body: message });
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${sid}:${token}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Twilio error: ${err}`);
    }
  } else {
    console.log(`[OTP DEV MODE] ${phone} → ${message}`);
  }
}

router.post("/send", async (req: Request, res: Response) => {
  const { phone, shopName } = req.body ?? {};
  if (!phone) {
    res.status(400).json({ error: "Phone number is required." });
    return;
  }

  const normalizedPhone = normalizePhone(String(phone));
  const shopNameStr = shopName ? String(shopName).trim() : "";

  const code = generateOtp();
  const key = normalizedPhone;

  otpStore.set(key, {
    code,
    phone: normalizedPhone,
    shopName: shopNameStr,
    expiresAt: Date.now() + OTP_TTL_MS,
  });

  const message = `Your F-Commerce Tracker OTP is: ${code}. Valid for 10 minutes. Do not share with anyone.`;

  try {
    await sendSms(normalizedPhone, message);
  } catch (err) {
    console.error("SMS send failed:", err);
    res.status(500).json({ error: "Failed to send OTP. Please try again." });
    return;
  }

  const isDev = !process.env["TWILIO_ACCOUNT_SID"];

  res.json({
    message: "OTP sent successfully.",
    ...(isDev ? { devOtp: code } : {}),
  });
});

router.post("/verify", async (req: Request, res: Response) => {
  const { phone, code, shopName } = req.body ?? {};
  if (!phone || !code) {
    res.status(400).json({ error: "Phone and OTP code are required." });
    return;
  }

  const normalizedPhone = normalizePhone(String(phone));
  const entry = otpStore.get(normalizedPhone);

  if (!entry) {
    res.status(400).json({ error: "No OTP found for this number. Please request a new one." });
    return;
  }

  if (Date.now() > entry.expiresAt) {
    otpStore.delete(normalizedPhone);
    res.status(400).json({ error: "OTP has expired. Please request a new one." });
    return;
  }

  if (entry.code !== String(code).trim()) {
    res.status(400).json({ error: "Invalid OTP. Please try again." });
    return;
  }

  otpStore.delete(normalizedPhone);

  const [existingUser] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.phone, normalizedPhone))
    .limit(1);

  if (existingUser) {
    (req.session as any).userId = existingUser.id;
    res.json({
      user: {
        id: existingUser.id,
        username: existingUser.username,
        shopName: existingUser.shopName,
        createdAt: existingUser.createdAt.toISOString(),
      },
    });
    return;
  }

  const finalShopName = shopName ? String(shopName).trim() : entry.shopName || "My Shop";
  if (!finalShopName) {
    res.status(400).json({ error: "Shop name is required for new accounts." });
    return;
  }

  const [newUser] = await db
    .insert(usersTable)
    .values({
      phone: normalizedPhone,
      shopName: finalShopName,
      provider: "phone",
    })
    .returning();

  (req.session as any).userId = newUser.id;

  res.status(201).json({
    user: {
      id: newUser.id,
      username: newUser.username,
      shopName: newUser.shopName,
      createdAt: newUser.createdAt.toISOString(),
    },
  });
});

export default router;
