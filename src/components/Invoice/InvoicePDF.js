import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', fontSize: 10, color: '#333333' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottomWidth: 2, borderBottomColor: '#fab700', paddingBottom: 15 },
  companyName: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a' },
  companyTagline: { fontSize: 9, color: '#666666', marginTop: 3 },
  invoiceTitleBox: { alignItems: 'flex-end' },
  invoiceTitle: { fontSize: 18, fontWeight: 'bold', color: '#1a1a1a' },
  paidBadge: { marginTop: 5, backgroundColor: '#e8f5e9', paddingVertical: 3, paddingHorizontal: 8, borderRadius: 4 },
  paidBadgeText: { fontSize: 9, color: '#2e7d32', fontWeight: 'bold' },
  
  metaSection: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, backgroundColor: '#f9f9f9', padding: 12, borderRadius: 6 },
  metaColumn: { width: '48%' },
  metaLabel: { fontSize: 9, color: '#666666', marginBottom: 2 },
  metaValue: { fontSize: 10, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 6 },

  sectionTitle: { fontSize: 11, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  
  table: { marginBottom: 20 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#1a1a1a', paddingVertical: 6, paddingHorizontal: 8, borderRadius: 4 },
  tableHeaderCell: { color: '#ffffff', fontWeight: 'bold', fontSize: 9 },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#eeeeee', paddingVertical: 8, paddingHorizontal: 8, alignItems: 'center' },
  cellCol1: { width: '50%' },
  cellCol2: { width: '15%', textAlign: 'center' },
  cellCol3: { width: '17.5%', textAlign: 'right' },
  cellCol4: { width: '17.5%', textAlign: 'right' },

  summaryContainer: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 30 },
  summaryBox: { width: '45%' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  summaryLabel: { color: '#666666' },
  summaryValue: { fontWeight: 'bold', color: '#1a1a1a' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderTopWidth: 2, borderTopColor: '#1a1a1a', marginTop: 4 },
  totalLabel: { fontSize: 12, fontWeight: 'bold', color: '#1a1a1a' },
  totalValue: { fontSize: 12, fontWeight: 'bold', color: '#fab700' },

  footer: { position: 'absolute', bottom: 30, left: 40, right: 40, textAlign: 'center', fontSize: 9, color: '#888888', borderTopWidth: 1, borderTopColor: '#eeeeee', paddingTop: 10 }
});

const InvoicePDF = ({ orderDetails, orderId }) => {
  const formData = orderDetails?.formData || orderDetails?.shippingDetails || {};
  const customerName = (formData.firstName || formData.lastName) 
    ? `${formData.firstName || ''} ${formData.lastName || ''}`.trim()
    : (orderDetails?.customerName || 'Valued Customer');

  const email = formData.email || orderDetails?.email || 'N/A';
  const phone = formData.phone || orderDetails?.phone || 'N/A';
  const address = formData.address || 'N/A';
  const city = formData.city || '';
  const state = formData.state || '';
  const zip = formData.zip || '';
  const fullAddress = [address, city, state, zip].filter(Boolean).join(', ');

  const items = orderDetails?.items || [];
  const subtotal = Number(orderDetails?.subtotal || 0);
  const shippingCost = Number(orderDetails?.shippingCost || 0);
  const total = Number(orderDetails?.total || orderDetails?.amount || (subtotal + shippingCost));
  const finalOrderId = orderId || orderDetails?.orderId || 'DEMO-123456';
  const dateStr = orderDetails?.date ? new Date(orderDetails.date).toLocaleDateString() : new Date().toLocaleDateString();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>ARD Eco Organics</Text>
            <Text style={styles.companyTagline}>Pure, Natural & Sustainable Organic Products</Text>
          </View>
          <View style={styles.invoiceTitleBox}>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <View style={styles.paidBadge}>
              <Text style={styles.paidBadgeText}>PAYMENT COMPLETED</Text>
            </View>
          </View>
        </View>

        {/* Invoice & Customer Meta */}
        <View style={styles.metaSection}>
          <View style={styles.metaColumn}>
            <Text style={styles.sectionTitle}>Billed To</Text>
            <Text style={styles.metaValue}>{customerName}</Text>
            <Text style={styles.metaLabel}>Email: {email}</Text>
            <Text style={styles.metaLabel}>Phone: {phone}</Text>
            <Text style={styles.metaLabel}>Address: {fullAddress}</Text>
          </View>
          <View style={styles.metaColumn}>
            <Text style={styles.sectionTitle}>Order Information</Text>
            <Text style={styles.metaLabel}>Invoice / Order ID:</Text>
            <Text style={styles.metaValue}>#{finalOrderId}</Text>
            <Text style={styles.metaLabel}>Date of Issue:</Text>
            <Text style={styles.metaValue}>{dateStr}</Text>
            <Text style={styles.metaLabel}>Payment Method:</Text>
            <Text style={styles.metaValue}>Online Payment (Stripe)</Text>
          </View>
        </View>

        {/* Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, styles.cellCol1]}>Item Description</Text>
            <Text style={[styles.tableHeaderCell, styles.cellCol2]}>Qty</Text>
            <Text style={[styles.tableHeaderCell, styles.cellCol3]}>Unit Price</Text>
            <Text style={[styles.tableHeaderCell, styles.cellCol4]}>Amount</Text>
          </View>

          {items.map((item, index) => {
            const price = Number(item.price || 0);
            const qty = Number(item.quantity || 1);
            const lineTotal = price * qty;
            return (
              <View key={index} style={styles.tableRow}>
                <Text style={styles.cellCol1}>{item.title || 'Product'}</Text>
                <Text style={styles.cellCol2}>{qty}</Text>
                <Text style={styles.cellCol3}>₹{price.toFixed(2)}</Text>
                <Text style={styles.cellCol4}>₹{lineTotal.toFixed(2)}</Text>
              </View>
            );
          })}
        </View>

        {/* Totals Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal:</Text>
              <Text style={styles.summaryValue}>₹{subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping Charges:</Text>
              <Text style={styles.summaryValue}>₹{shippingCost.toFixed(2)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Paid:</Text>
              <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Thank you for choosing ARD Eco Organics! For questions about this invoice, please contact support.
        </Text>
      </Page>
    </Document>
  );
};

export default InvoicePDF;
