import { Router, type IRouter, type Request, type Response } from "express";
import { db, ordersTable, usersTable } from "@workspace/db";
import { eq, and, sql, desc, like, or } from "drizzle-orm";
import { format } from "date-fns";

const router: IRouter = Router();

function requireAuth(req: Request, res: Response): number | null {
  const userId = (req.session as any).userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated." });
    return null;
  }
  return userId;
}

function formatOrder(order: typeof ordersTable.$inferSelect) {
  return {
    id: order.id,
    invoiceNo: order.invoiceNo,
    customerName: order.customerName,
    phone: order.phone,
    productName: order.productName,
    quantity: order.quantity,
    unitPrice: order.unitPrice,
    total: order.total,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    paymentRef: order.paymentRef ?? null,
    sourceChannel: order.sourceChannel,
    address: order.address ?? null,
    notes: order.notes ?? null,
    createdAt: order.createdAt.toISOString(),
  };
}

async function nextInvoiceNo(userId: number): Promise<string> {
  const [row] = await db
    .select({ total: sql<number>`COUNT(*)` })
    .from(ordersTable)
    .where(eq(ordersTable.userId, userId));
  const nextId = (Number(row?.total) || 0) + 1;
  const month = format(new Date(), "yyyyMM");
  return `INV-${month}-${String(userId).padStart(3, "0")}-${String(nextId).padStart(4, "0")}`;
}

router.get("/stats", async (req: Request, res: Response) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const [stats] = await db
    .select({
      totalOrders: sql<number>`COUNT(*)`,
      totalRevenue: sql<number>`COALESCE(SUM(total), 0)`,
      paidRevenue: sql<number>`COALESCE(SUM(CASE WHEN payment_status = 'Paid' THEN total ELSE 0 END), 0)`,
      pendingRevenue: sql<number>`COALESCE(SUM(CASE WHEN payment_status = 'Pending' THEN total ELSE 0 END), 0)`,
    })
    .from(ordersTable)
    .where(eq(ordersTable.userId, userId));

  const recentOrders = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.userId, userId))
    .orderBy(desc(ordersTable.createdAt))
    .limit(5);

  res.json({
    totalOrders: Number(stats.totalOrders),
    totalRevenue: Number(stats.totalRevenue),
    paidRevenue: Number(stats.paidRevenue),
    pendingRevenue: Number(stats.pendingRevenue),
    recentOrders: recentOrders.map(formatOrder),
  });
});

router.get("/export/csv", async (req: Request, res: Response) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const orders = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.userId, userId))
    .orderBy(desc(ordersTable.createdAt));

  const headers = [
    "Invoice",
    "Customer",
    "Phone",
    "Product",
    "Quantity",
    "Unit Price",
    "Total",
    "Payment Method",
    "Payment Status",
    "Payment Ref",
    "Source",
    "Address",
    "Notes",
    "Created At",
  ];

  const csvRows = [
    headers.join(","),
    ...orders.map((o) =>
      [
        `"${o.invoiceNo}"`,
        `"${o.customerName}"`,
        `"${o.phone}"`,
        `"${o.productName}"`,
        o.quantity,
        o.unitPrice.toFixed(2),
        o.total.toFixed(2),
        `"${o.paymentMethod}"`,
        `"${o.paymentStatus}"`,
        `"${o.paymentRef || ""}"`,
        `"${o.sourceChannel}"`,
        `"${o.address || ""}"`,
        `"${o.notes || ""}"`,
        `"${o.createdAt.toISOString()}"`,
      ].join(",")
    ),
  ].join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=orders.csv");
  res.send(csvRows);
});

router.get("/", async (req: Request, res: Response) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const { status, source, search } = req.query as {
    status?: string;
    source?: string;
    search?: string;
  };

  const conditions = [eq(ordersTable.userId, userId)];

  if (status && (status === "Paid" || status === "Pending")) {
    conditions.push(eq(ordersTable.paymentStatus, status));
  }

  if (source) {
    conditions.push(eq(ordersTable.sourceChannel, source));
  }

  let orders = await db
    .select()
    .from(ordersTable)
    .where(and(...conditions))
    .orderBy(desc(ordersTable.createdAt));

  if (search) {
    const q = search.toLowerCase();
    orders = orders.filter(
      (o) =>
        o.customerName.toLowerCase().includes(q) ||
        o.productName.toLowerCase().includes(q) ||
        o.invoiceNo.toLowerCase().includes(q) ||
        o.phone.includes(q)
    );
  }

  res.json({ orders: orders.map(formatOrder) });
});

router.post("/", async (req: Request, res: Response) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const {
    customerName,
    phone,
    productName,
    quantity,
    unitPrice,
    paymentMethod,
    paymentStatus,
    paymentRef,
    sourceChannel,
    address,
    notes,
  } = req.body ?? {};

  if (!customerName || !phone || !productName) {
    res.status(400).json({ error: "Customer, phone, and product are required." });
    return;
  }

  const qty = Number(quantity);
  const price = Number(unitPrice);

  if (isNaN(qty) || qty < 1) {
    res.status(400).json({ error: "Quantity must be at least 1." });
    return;
  }

  if (isNaN(price) || price < 0) {
    res.status(400).json({ error: "Unit price cannot be negative." });
    return;
  }

  const invoiceNo = await nextInvoiceNo(userId);

  const [order] = await db
    .insert(ordersTable)
    .values({
      userId,
      invoiceNo,
      customerName: String(customerName).trim(),
      phone: String(phone).trim(),
      productName: String(productName).trim(),
      quantity: qty,
      unitPrice: price,
      total: qty * price,
      paymentMethod: String(paymentMethod),
      paymentStatus: String(paymentStatus),
      paymentRef: paymentRef ? String(paymentRef).trim() : null,
      sourceChannel: String(sourceChannel),
      address: address ? String(address).trim() : null,
      notes: notes ? String(notes).trim() : null,
    })
    .returning();

  res.status(201).json(formatOrder(order));
});

router.get("/:orderId", async (req: Request, res: Response) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const orderId = Number(req.params.orderId);
  if (isNaN(orderId)) {
    res.status(404).json({ error: "Order not found." });
    return;
  }

  const [order] = await db
    .select()
    .from(ordersTable)
    .where(and(eq(ordersTable.id, orderId), eq(ordersTable.userId, userId)))
    .limit(1);

  if (!order) {
    res.status(404).json({ error: "Order not found." });
    return;
  }

  res.json(formatOrder(order));
});

router.post("/:orderId/paid", async (req: Request, res: Response) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const orderId = Number(req.params.orderId);
  if (isNaN(orderId)) {
    res.status(404).json({ error: "Order not found." });
    return;
  }

  const [updated] = await db
    .update(ordersTable)
    .set({ paymentStatus: "Paid" })
    .where(and(eq(ordersTable.id, orderId), eq(ordersTable.userId, userId)))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "Order not found." });
    return;
  }

  res.json(formatOrder(updated));
});

router.delete("/:orderId", async (req: Request, res: Response) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const orderId = Number(req.params.orderId);
  if (isNaN(orderId)) {
    res.status(404).json({ error: "Order not found." });
    return;
  }

  const [deleted] = await db
    .delete(ordersTable)
    .where(and(eq(ordersTable.id, orderId), eq(ordersTable.userId, userId)))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Order not found." });
    return;
  }

  res.json({ message: "Order deleted." });
});

export default router;
