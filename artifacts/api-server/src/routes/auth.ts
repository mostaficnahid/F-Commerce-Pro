import { Router, type IRouter, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();
const MAX_LOGO_BYTES = 512 * 1024;

function validateLogoDataUrl(value: string): string | null {
  const match = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match) {
    return "Logo must be a PNG or JPEG image.";
  }

  const [, format, base64] = match;
  const image = Buffer.from(base64, "base64");
  if (image.length === 0 || image.length > MAX_LOGO_BYTES || image.toString("base64") !== base64) {
    return "Logo must be a valid image no larger than 512 KB.";
  }

  const signature =
    format === "png"
      ? Buffer.from("89504e470d0a1a0a", "hex")
      : Buffer.from("ffd8ff", "hex");
  if (!image.subarray(0, signature.length).equals(signature)) {
    return "Logo file contents do not match its image format.";
  }

  return null;
}

function formatUser(user: typeof usersTable.$inferSelect) {
  return {
    id: user.id,
    username: user.username,
    shopName: user.shopName,
    createdAt: user.createdAt.toISOString(),
  };
}

router.post("/register", async (req: Request, res: Response) => {
  const { username, password, shopName } = req.body ?? {};

  if (!username || !password || !shopName) {
    res.status(400).json({ error: "Username, password, and shop name are required." });
    return;
  }

  const normalizedUsername = String(username).trim().toLowerCase();
  const normalizedShopName = String(shopName).trim();

  if (normalizedUsername.length < 3) {
    res.status(400).json({ error: "Username must be at least 3 characters." });
    return;
  }

  const existing = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.username, normalizedUsername))
    .limit(1);

  if (existing.length > 0) {
    res.status(409).json({ error: "That username is already taken." });
    return;
  }

  const passwordHash = await bcrypt.hash(String(password), 12);

  const [newUser] = await db
    .insert(usersTable)
    .values({
      username: normalizedUsername,
      passwordHash,
      shopName: normalizedShopName,
    })
    .returning();

  (req.session as any).userId = newUser.id;

  res.status(201).json({ user: formatUser(newUser) });
});

router.post("/login", async (req: Request, res: Response) => {
  const { username, password } = req.body ?? {};

  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required." });
    return;
  }

  const normalizedUsername = String(username).trim().toLowerCase();

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.username, normalizedUsername))
    .limit(1);

  if (!user) {
    res.status(401).json({ error: "Invalid username or password." });
    return;
  }

  if (!user.passwordHash) {
    res.status(401).json({ error: "Invalid username or password." });
    return;
  }

  const valid = await bcrypt.compare(String(password), user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid username or password." });
    return;
  }

  (req.session as any).userId = user.id;

  res.json({ user: formatUser(user) });
});

router.post("/logout", (req: Request, res: Response) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out." });
  });
});

router.get("/logo", async (req: Request, res: Response) => {
  const userId = (req.session as any).userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  const [user] = await db
    .select({ logoDataUrl: usersTable.logoDataUrl })
    .from(usersTable)
    .where(eq(usersTable.id, userId))
    .limit(1);

  if (!user) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  res.json({ logoDataUrl: user.logoDataUrl });
});

router.put("/logo", async (req: Request, res: Response) => {
  const userId = (req.session as any).userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  const { logoDataUrl } = req.body ?? {};
  if (typeof logoDataUrl !== "string") {
    res.status(400).json({ error: "A logo image is required." });
    return;
  }

  const validationError = validateLogoDataUrl(logoDataUrl);
  if (validationError) {
    res.status(400).json({ error: validationError });
    return;
  }

  const [user] = await db
    .update(usersTable)
    .set({ logoDataUrl })
    .where(eq(usersTable.id, userId))
    .returning({ id: usersTable.id });

  if (!user) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  res.json({ logoDataUrl });
});

router.delete("/logo", async (req: Request, res: Response) => {
  const userId = (req.session as any).userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  const [user] = await db
    .update(usersTable)
    .set({ logoDataUrl: null })
    .where(eq(usersTable.id, userId))
    .returning({ id: usersTable.id });

  if (!user) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  res.json({ logoDataUrl: null });
});

router.get("/me", async (req: Request, res: Response) => {
  const userId = (req.session as any).userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, userId))
    .limit(1);

  if (!user) {
    res.status(401).json({ error: "Not authenticated." });
    return;
  }

  res.json(formatUser(user));
});

export default router;
