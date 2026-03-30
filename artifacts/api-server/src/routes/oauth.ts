import { Router, type IRouter, type Request, type Response } from "express";
import { db, usersTable } from "@workspace/db";
import { eq, or } from "drizzle-orm";

const router: IRouter = Router();

function getFrontendBase(): string {
  const frontendUrl = process.env["FRONTEND_URL"];
  if (frontendUrl) return frontendUrl.replace(/\/$/, "");
  const devDomain = process.env["REPLIT_DEV_DOMAIN"];
  if (devDomain) return `https://${devDomain}/fcommerce-tracker`;
  return "/fcommerce-tracker";
}

function getApiBase(req: Request): string {
  const base = process.env["API_BASE_URL"];
  if (base) return base.replace(/\/$/, "");
  const devDomain = process.env["REPLIT_DEV_DOMAIN"];
  if (devDomain) return `https://${devDomain}`;
  return `${req.protocol}://${req.get("host")}`;
}

router.get("/google", (req: Request, res: Response) => {
  const clientId = process.env["GOOGLE_CLIENT_ID"];
  if (!clientId) {
    const frontendBase = getFrontendBase();
    res.redirect(`${frontendBase}/login?error=google_not_configured`);
    return;
  }
  const callbackUrl = `${getApiBase(req)}/api/auth/oauth/google/callback`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: callbackUrl,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
    prompt: "select_account",
  });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
});

router.get("/google/callback", async (req: Request, res: Response) => {
  const frontendBase = getFrontendBase();
  const { code, error } = req.query as Record<string, string>;

  if (error || !code) {
    res.redirect(`${frontendBase}/login?error=google_cancelled`);
    return;
  }

  try {
    const clientId = process.env["GOOGLE_CLIENT_ID"]!;
    const clientSecret = process.env["GOOGLE_CLIENT_SECRET"]!;
    const callbackUrl = `${getApiBase(req)}/api/auth/oauth/google/callback`;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: callbackUrl,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) throw new Error("Token exchange failed");
    const tokenData = (await tokenRes.json()) as { access_token: string };

    const userInfoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!userInfoRes.ok) throw new Error("User info fetch failed");
    const userInfo = (await userInfoRes.json()) as {
      sub: string;
      email: string;
      name: string;
      given_name?: string;
    };

    const providerId = userInfo.sub;

    const [existing] = await db
      .select()
      .from(usersTable)
      .where(
        or(
          eq(usersTable.providerId, providerId),
          ...(userInfo.email ? [eq(usersTable.username, userInfo.email.toLowerCase())] : []),
        ),
      )
      .limit(1);

    if (existing) {
      (req.session as any).userId = existing.id;
      res.redirect(`${frontendBase}/dashboard`);
      return;
    }

    const shopName = userInfo.name || userInfo.given_name || "My Shop";
    const [newUser] = await db
      .insert(usersTable)
      .values({
        username: userInfo.email?.toLowerCase() ?? undefined,
        shopName,
        provider: "google",
        providerId,
      })
      .returning();

    (req.session as any).userId = newUser.id;
    res.redirect(`${frontendBase}/dashboard`);
  } catch (err) {
    console.error("Google OAuth error:", err);
    res.redirect(`${getFrontendBase()}/login?error=google_failed`);
  }
});

router.get("/facebook", (req: Request, res: Response) => {
  const appId = process.env["FACEBOOK_APP_ID"];
  if (!appId) {
    const frontendBase = getFrontendBase();
    res.redirect(`${frontendBase}/login?error=facebook_not_configured`);
    return;
  }
  const callbackUrl = `${getApiBase(req)}/api/auth/oauth/facebook/callback`;
  const params = new URLSearchParams({
    client_id: appId,
    redirect_uri: callbackUrl,
    scope: "public_profile,email",
    response_type: "code",
  });
  res.redirect(`https://www.facebook.com/v19.0/dialog/oauth?${params}`);
});

router.get("/facebook/callback", async (req: Request, res: Response) => {
  const frontendBase = getFrontendBase();
  const { code, error } = req.query as Record<string, string>;

  if (error || !code) {
    res.redirect(`${frontendBase}/login?error=facebook_cancelled`);
    return;
  }

  try {
    const appId = process.env["FACEBOOK_APP_ID"]!;
    const appSecret = process.env["FACEBOOK_APP_SECRET"]!;
    const callbackUrl = `${getApiBase(req)}/api/auth/oauth/facebook/callback`;

    const tokenRes = await fetch(
      `https://graph.facebook.com/v19.0/oauth/access_token?${new URLSearchParams({
        client_id: appId,
        client_secret: appSecret,
        redirect_uri: callbackUrl,
        code,
      })}`,
    );

    if (!tokenRes.ok) throw new Error("Token exchange failed");
    const tokenData = (await tokenRes.json()) as { access_token: string };

    const userInfoRes = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email&access_token=${tokenData.access_token}`,
    );

    if (!userInfoRes.ok) throw new Error("User info fetch failed");
    const userInfo = (await userInfoRes.json()) as {
      id: string;
      name: string;
      email?: string;
    };

    const providerId = userInfo.id;

    const [existing] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.providerId, providerId))
      .limit(1);

    if (existing) {
      (req.session as any).userId = existing.id;
      res.redirect(`${frontendBase}/dashboard`);
      return;
    }

    const [newUser] = await db
      .insert(usersTable)
      .values({
        username: userInfo.email?.toLowerCase() ?? undefined,
        shopName: userInfo.name || "My Shop",
        provider: "facebook",
        providerId,
      })
      .returning();

    (req.session as any).userId = newUser.id;
    res.redirect(`${frontendBase}/dashboard`);
  } catch (err) {
    console.error("Facebook OAuth error:", err);
    res.redirect(`${getFrontendBase()}/login?error=facebook_failed`);
  }
});

export default router;
