import { Document, Image, Page, Text, View, StyleSheet, pdf } from "@react-pdf/renderer";
import { Buffer } from "buffer";

const INDIGO      = "#4338ca";
const GRAY_900    = "#111827";
const GRAY_700    = "#374151";
const GRAY_500    = "#6b7280";
const GRAY_200    = "#e5e7eb";
const GRAY_100    = "#f3f4f6";
const GRAY_50     = "#f9fafb";
const ORANGE      = "#c2410c";
const ORANGE_BG   = "#fff7ed";
const ORANGE_BDR  = "#fed7aa";
const GREEN       = "#15803d";
const GREEN_BG    = "#f0fdf4";
const GREEN_BDR   = "#bbf7d0";
const WHITE       = "#ffffff";
const YELLOW_BG   = "#fefce8";
const YELLOW_BDR  = "#fde68a";
const YELLOW_TEXT = "#92400e";

const s = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    backgroundColor: WHITE,
    paddingHorizontal: 44,
    paddingVertical: 40,
    fontSize: 10,
    color: GRAY_900,
  },

  /* ── Header ── */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottomWidth: 1,
    borderBottomColor: GRAY_200,
    paddingBottom: 18,
    marginBottom: 22,
  },
  shopLeft: { flexDirection: "row", alignItems: "center" },
  iconBox: {
    width: 38,
    height: 38,
    backgroundColor: "#ede9fe",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  iconText: { fontSize: 18 },
  shopLogo: { width: 38, height: 38, objectFit: "contain", marginRight: 10 },
  shopName: { fontSize: 20, fontFamily: "Helvetica-Bold", color: GRAY_900, marginBottom: 2 },
  shopSub: { fontSize: 7, color: GRAY_500, letterSpacing: 1.2 },
  invoiceBox: {
    backgroundColor: GRAY_50,
    borderWidth: 1,
    borderColor: GRAY_200,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: "flex-end",
    minWidth: 170,
  },
  invoiceLabel: { fontSize: 7, color: GRAY_500, letterSpacing: 1.5, marginBottom: 3 },
  invoiceNo:    { fontSize: 13, fontFamily: "Helvetica-Bold", color: GRAY_900, marginBottom: 3 },
  invoiceDate:  { fontSize: 8, color: GRAY_500 },

  /* ── Two-col info ── */
  infoRow: { flexDirection: "row", gap: 14, marginBottom: 22 },
  infoCol: { flex: 1 },
  sectionLabelRow: { flexDirection: "row", alignItems: "center", marginBottom: 7 },
  sectionNum: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: GRAY_200,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 5,
  },
  sectionNumText: { fontSize: 7, fontFamily: "Helvetica-Bold", color: GRAY_700 },
  sectionTitle:   { fontSize: 8, fontFamily: "Helvetica-Bold", color: GRAY_500, letterSpacing: 1 },
  infoCard: {
    backgroundColor: GRAY_50,
    borderWidth: 1,
    borderColor: GRAY_200,
    borderRadius: 8,
    padding: 14,
    minHeight: 90,
  },
  billName:  { fontSize: 12, fontFamily: "Helvetica-Bold", color: GRAY_900, marginBottom: 4 },
  billSub:   { fontSize: 10, color: GRAY_700, marginBottom: 2 },
  billAddr:  { fontSize: 9, color: GRAY_500, marginTop: 5, lineHeight: 1.5 },

  payRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },
  payLabel: { fontSize: 10, color: GRAY_500 },
  badge: {
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: { fontSize: 9, fontFamily: "Helvetica-Bold" },
  badgeDefault:  { borderColor: GRAY_200, backgroundColor: WHITE },
  badgeTextDefault: { color: GRAY_900 },
  badgePaid:     { borderColor: GREEN_BDR,  backgroundColor: GREEN_BG  },
  badgeTextPaid: { color: GREEN },
  badgePending:  { borderColor: ORANGE_BDR, backgroundColor: ORANGE_BG },
  badgeTextPending: { color: ORANGE },
  payDividerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: GRAY_200,
    paddingTop: 9,
    marginTop: 2,
  },
  sourceVal: { fontSize: 10, fontFamily: "Helvetica-Bold", color: GRAY_700 },

  /* ── Product Table ── */
  table: {
    borderWidth: 1,
    borderColor: GRAY_200,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 22,
  },
  tableHead: {
    flexDirection: "row",
    backgroundColor: GRAY_100,
    borderBottomWidth: 1,
    borderBottomColor: GRAY_200,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: GRAY_100,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  totalRow: {
    flexDirection: "row",
    backgroundColor: GRAY_50,
    borderTopWidth: 2,
    borderTopColor: GRAY_200,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  colDesc:  { flex: 3 },
  colQty:   { flex: 1, alignItems: "center" },
  colPrice: { flex: 2, alignItems: "flex-end" },
  colAmt:   { flex: 2, alignItems: "flex-end" },
  thText:   { fontSize: 7, fontFamily: "Helvetica-Bold", color: GRAY_500, letterSpacing: 0.8 },
  tdMain:   { fontSize: 11, fontFamily: "Helvetica-Bold", color: GRAY_900 },
  tdSub:    { fontSize: 10, color: GRAY_700 },
  totalLabelCell: { flex: 6, alignItems: "flex-end", justifyContent: "center" },
  totalLabel:  { fontSize: 8, fontFamily: "Helvetica-Bold", color: GRAY_500, letterSpacing: 0.8 },
  totalAmtCell: { flex: 2, alignItems: "flex-end", justifyContent: "center" },
  totalAmt:    { fontSize: 16, fontFamily: "Helvetica-Bold", color: INDIGO },

  /* ── Notes ── */
  notesBox: {
    backgroundColor: YELLOW_BG,
    borderWidth: 1,
    borderColor: YELLOW_BDR,
    borderRadius: 8,
    padding: 12,
    marginBottom: 22,
  },
  notesLabel: { fontSize: 7, fontFamily: "Helvetica-Bold", color: YELLOW_TEXT, letterSpacing: 1, marginBottom: 4 },
  notesText:  { fontSize: 9, color: "#78350f", lineHeight: 1.5 },

  /* ── Footer ── */
  footer: {
    borderTopWidth: 1,
    borderTopColor: GRAY_200,
    paddingTop: 14,
    marginTop: 8,
    alignItems: "center",
  },
  footerMain: { fontSize: 11, fontFamily: "Helvetica-Bold", color: GRAY_900, marginBottom: 4 },
  footerSub:  { fontSize: 9, color: GRAY_500 },
});

type Order = {
  invoiceNo: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address?: string | null;
  paymentMethod: string;
  paymentStatus: string;
  paymentRef?: string | null;
  sourceChannel: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  notes?: string | null;
};

function fmt(amount: number) {
  return new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" }).format(amount);
}

function InvoiceDocument({
  order,
  shopName,
  logoDataUrl,
}: {
  order: Order;
  shopName: string;
  logoDataUrl?: string | null;
}) {
  const isPaid = order.paymentStatus === "Paid";

  return (
    <Document>
      <Page size="A4" style={s.page}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.shopLeft}>
            {logoDataUrl ? (
              <Image src={logoDataUrl} style={s.shopLogo} />
            ) : (
              <View style={s.iconBox}>
                <Text style={s.iconText}>🛍</Text>
              </View>
            )}
            <View>
              <Text style={s.shopName}>{shopName}</Text>
              <Text style={s.shopSub}>INVOICE RECEIPT</Text>
            </View>
          </View>
          <View style={s.invoiceBox}>
            <Text style={s.invoiceLabel}>INVOICE NO.</Text>
            <Text style={s.invoiceNo}>{order.invoiceNo}</Text>
            <Text style={s.invoiceDate}>Date: {new Date(order.createdAt).toLocaleDateString()}</Text>
          </View>
        </View>

        {/* Billed To + Payment Details */}
        <View style={s.infoRow}>
          <View style={s.infoCol}>
            <View style={s.sectionLabelRow}>
              <View style={s.sectionNum}><Text style={s.sectionNumText}>1</Text></View>
              <Text style={s.sectionTitle}>BILLED TO</Text>
            </View>
            <View style={s.infoCard}>
              <Text style={s.billName}>{order.customerName}</Text>
              <Text style={s.billSub}>{order.phone}</Text>
              {order.address ? <Text style={s.billAddr}>{order.address}</Text> : null}
            </View>
          </View>

          <View style={s.infoCol}>
            <View style={s.sectionLabelRow}>
              <View style={s.sectionNum}><Text style={s.sectionNumText}>2</Text></View>
              <Text style={s.sectionTitle}>PAYMENT DETAILS</Text>
            </View>
            <View style={s.infoCard}>
              <View style={s.payRow}>
                <Text style={s.payLabel}>Method</Text>
                <View style={[s.badge, s.badgeDefault]}>
                  <Text style={[s.badgeText, s.badgeTextDefault]}>{order.paymentMethod}</Text>
                </View>
              </View>
              <View style={s.payRow}>
                <Text style={s.payLabel}>Status</Text>
                <View style={[s.badge, isPaid ? s.badgePaid : s.badgePending]}>
                  <Text style={[s.badgeText, isPaid ? s.badgeTextPaid : s.badgeTextPending]}>
                    {order.paymentStatus}
                  </Text>
                </View>
              </View>
              {order.paymentRef ? (
                <View style={s.payRow}>
                  <Text style={s.payLabel}>Reference</Text>
                  <View style={[s.badge, s.badgeDefault]}>
                    <Text style={[s.badgeText, s.badgeTextDefault]}>{order.paymentRef}</Text>
                  </View>
                </View>
              ) : null}
              <View style={s.payDividerRow}>
                <Text style={s.payLabel}>Source</Text>
                <Text style={s.sourceVal}>{order.sourceChannel}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Product Table */}
        <View style={s.table}>
          <View style={s.tableHead}>
            <View style={s.colDesc}><Text style={s.thText}>DESCRIPTION</Text></View>
            <View style={s.colQty}><Text style={s.thText}>QTY</Text></View>
            <View style={s.colPrice}><Text style={s.thText}>UNIT PRICE</Text></View>
            <View style={s.colAmt}><Text style={s.thText}>AMOUNT</Text></View>
          </View>
          <View style={s.tableRow}>
            <View style={s.colDesc}><Text style={s.tdMain}>{order.productName}</Text></View>
            <View style={s.colQty}><Text style={s.tdSub}>{order.quantity}</Text></View>
            <View style={s.colPrice}><Text style={s.tdSub}>{fmt(order.unitPrice)}</Text></View>
            <View style={s.colAmt}><Text style={[s.tdSub, { fontFamily: "Helvetica-Bold", color: GRAY_900 }]}>{fmt(order.unitPrice * order.quantity)}</Text></View>
          </View>
          <View style={s.totalRow}>
            <View style={s.totalLabelCell}><Text style={s.totalLabel}>TOTAL AMOUNT (BDT)</Text></View>
            <View style={s.totalAmtCell}><Text style={s.totalAmt}>{fmt(order.total)}</Text></View>
          </View>
        </View>

        {/* Notes */}
        {order.notes ? (
          <View style={s.notesBox}>
            <Text style={s.notesLabel}>SPECIAL NOTES</Text>
            <Text style={s.notesText}>{order.notes}</Text>
          </View>
        ) : null}

        {/* Footer */}
        <View style={s.footer}>
          <Text style={s.footerMain}>Thank you for shopping with {shopName}!</Text>
          <Text style={s.footerSub}>If you have any questions concerning this invoice, please contact us.</Text>
        </View>

      </Page>
    </Document>
  );
}

export async function downloadInvoicePdf(
  order: Order,
  shopName: string,
  logoDataUrl?: string | null,
) {
  globalThis.Buffer ??= Buffer;
  const blob = await pdf(
    <InvoiceDocument order={order} shopName={shopName} logoDataUrl={logoDataUrl} />,
  ).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Invoice-${order.invoiceNo}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
