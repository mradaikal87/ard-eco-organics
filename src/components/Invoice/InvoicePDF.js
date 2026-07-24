import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica' },
  header: { marginBottom: 30, textAlign: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#1a1a1a' },
  subtitle: { fontSize: 12, color: '#666' },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 10, borderBottom: '1 solid #eee', paddingBottom: 5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  text: { fontSize: 10, color: '#333' },
  bold: { fontSize: 10, fontWeight: 'bold' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5, borderBottom: '1 solid #eee' },
  summaryRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 5 },
  summaryText: { fontSize: 10, width: 100, textAlign: 'right' },
  totalRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10, paddingTop: 10, borderTop: '2 solid #1a1a1a' },
  totalText: { fontSize: 14, fontWeight: 'bold', width: 100, textAlign: 'right' },
  footer: { position: 'absolute', bottom: 40, left: 40, right: 40, textAlign: 'center', fontSize: 10, color: '#999' }
});

const InvoicePDF = ({ orderDetails, orderId }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>ARD Eco Organics</Text>
        <Text style={styles.subtitle}>Invoice / Receipt</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.bold}>Order ID:</Text>
          <Text style={styles.text}>#{orderId || 'DEMO-123456'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.bold}>Date:</Text>
          <Text style={styles.text}>{new Date().toLocaleDateString()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.bold}>Payment Status:</Text>
          <Text style={styles.text}>Paid</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Billed To:</Text>
        <Text style={styles.text}>{orderDetails?.formData?.firstName} {orderDetails?.formData?.lastName}</Text>
        <Text style={styles.text}>{orderDetails?.formData?.address}</Text>
        <Text style={styles.text}>{orderDetails?.formData?.city}, {orderDetails?.formData?.state} - {orderDetails?.formData?.zip}</Text>
        <Text style={styles.text}>{orderDetails?.formData?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Items</Text>
        {orderDetails?.items?.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={[styles.text, { width: 30 }]}>{item.quantity}x</Text>
              <Text style={styles.text}>{item.title}</Text>
            </View>
            <Text style={styles.text}>₹{item.price * item.quantity}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.summaryRow}>
          <Text style={[styles.text, { width: 100 }]}>Subtotal:</Text>
          <Text style={styles.summaryText}>₹{orderDetails?.subtotal}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.text, { width: 100 }]}>Shipping:</Text>
          <Text style={styles.summaryText}>₹{orderDetails?.shippingCost}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={[styles.bold, { width: 100 }]}>Total Paid:</Text>
          <Text style={styles.totalText}>₹{orderDetails?.total}</Text>
        </View>
      </View>

      <Text style={styles.footer}>Thank you for choosing ARD Eco Organics!</Text>
    </Page>
  </Document>
);

export default InvoicePDF;
