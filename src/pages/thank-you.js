import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Box, Typography, Button, Container, Paper, CircularProgress, Grid, Divider } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Link from "next/link";
import { Seo } from "@/components/Seo/Seo";
import { PDFDownloadLink } from '@react-pdf/renderer';
import InvoicePDF from '@/components/Invoice/InvoicePDF';

export default function ThankYouPage({ layoutData }) {
  const [processing, setProcessing] = useState(true);
  const [error, setError] = useState(null);
  const [orderId, setOrderId] = useState("");
  const [orderDetails, setOrderDetails] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentIntentId = params.get('payment_intent');
    const pendingOrderRaw = sessionStorage.getItem('pendingOrder');

    if (paymentIntentId) setOrderId(paymentIntentId);

    if (!paymentIntentId) {
      setProcessing(false);
      return;
    }

    const fetchOrderFromDB = async () => {
      try {
        const res = await fetch(`/api/orders?orderId=${paymentIntentId}`);
        if (res.ok) {
          const dbOrder = await res.json();
          // Transform dbOrder back into the format expected by the UI
          setOrderDetails({
            formData: dbOrder.shippingDetails || {},
            items: dbOrder.items || [],
            subtotal: dbOrder.subtotal,
            shippingCost: dbOrder.shippingCost,
            total: dbOrder.amount,
            date: dbOrder.date
          });
        } else {
          setError("Order details not found. Please contact support.");
        }
      } catch (err) {
        setError("Error fetching order details.");
      } finally {
        setProcessing(false);
      }
    };

    if (!pendingOrderRaw) {
      fetchOrderFromDB();
      return;
    }

    let orderData;
    try {
      orderData = JSON.parse(pendingOrderRaw);
      setOrderDetails(orderData);
    } catch {
      sessionStorage.removeItem('pendingOrder');
      fetchOrderFromDB();
      return;
    }

    const processOrder = async () => {
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: paymentIntentId,
            customerName: `${orderData.formData.firstName || ''} ${orderData.formData.lastName || ''}`.trim() || 'Guest',
            email: orderData.formData.email || 'customer@example.com',
            amount: orderData.total,
            subtotal: orderData.subtotal,
            shippingCost: orderData.shippingCost,
            shippingDetails: orderData.formData,
            status: 'Paid',
            items: orderData.items
          })
        });

        await fetch('/api/sendEmail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...orderData.formData,
            totalAmount: orderData.total,
            subtotal: orderData.subtotal,
            shippingCost: orderData.shippingCost,
            orderId: paymentIntentId,
            enquiry: `Order successfully placed and paid. Order ID: ${paymentIntentId}`,
            OrderProduct: orderData.items
          })
        });
      } catch (err) {
        setError("Your payment succeeded but we encountered an issue saving your order. Please contact support.");
      } finally {
        sessionStorage.removeItem('pendingOrder');
        setProcessing(false);
      }
    };

    processOrder();
  }, []);

  const timelineSteps = ["Order Placed", "Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered"];

  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: "Order Success - ARD Eco Organics" }} />
      <Box sx={{ pt: { xs: 15, md: 20 }, pb: 10, bgcolor: '#fbfbfb', minHeight: '80vh' }}>
        <Container maxWidth="md">
          {processing ? (
            <Paper elevation={0} sx={{ p: 10, textAlign: "center", borderRadius: '24px', border: '1px solid #eee' }}>
              <CircularProgress size={60} sx={{ color: "#fab700", mb: 3 }} />
              <Typography variant="h5" fontWeight="800">Processing Your Order...</Typography>
              <Typography color="text.secondary">Please do not close this window.</Typography>
            </Paper>
          ) : error ? (
            <Paper elevation={0} sx={{ p: 6, textAlign: "center", borderRadius: '24px', border: '1px solid #eee' }}>
              <Typography color="error" variant="h5" gutterBottom>{error}</Typography>
              <Link href="/contact" passHref><Button variant="contained" sx={{ mt: 3, bgcolor: '#1a1a1a', color: '#fff' }}>Contact Support</Button></Link>
            </Paper>
          ) : (
            <Paper id="invoice-capture" elevation={0} sx={{ p: { xs: 4, md: 8 }, borderRadius: '32px', border: '1px solid #eee', overflow: 'hidden', position: 'relative' }}>
              {/* Success Header */}
              <Box sx={{ textAlign: 'center', mb: 6 }}>
                <CheckCircleIcon sx={{ fontSize: 100, color: '#4caf50', mb: 2 }} data-aos="zoom-in" />
                <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, fontFamily: '"Outfit", sans-serif' }}>Thank You!</Typography>
                <Typography variant="h6" color="text.secondary">Your order has been placed successfully.</Typography>
              </Box>

              <Divider sx={{ mb: 6, borderStyle: 'dashed' }} />

              {/* Order Info Grid */}
              <Grid container spacing={4} sx={{ mb: 6 }}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Order Number</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>#{orderId || 'DEMO-123456'}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Payment Status</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#4caf50' }}>Paid Securely</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Order Date</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{new Date().toLocaleDateString()}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Estimated Delivery</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>3 - 5 Business Days</Typography>
                </Grid>
              </Grid>

              {/* Order Items & Summary */}
              {orderDetails && (
                <Box sx={{ mb: 6, bgcolor: '#fbfbfb', p: 4, borderRadius: '24px', border: '1px solid #eee' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Items Ordered</Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                    {orderDetails.items?.map((item, idx) => (
                      <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Typography sx={{ fontWeight: 700, color: '#1a1a1a', minWidth: 30 }}>{item.quantity}x</Typography>
                          <Typography color="text.secondary">{item.title}</Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 700 }}>₹{item.price * item.quantity}</Typography>
                      </Box>
                    ))}
                  </Box>
                  <Divider sx={{ mb: 3 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography color="text.secondary">Subtotal</Typography>
                    <Typography sx={{ fontWeight: 600 }}>₹{orderDetails.subtotal}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Typography color="text.secondary">Shipping</Typography>
                    <Typography sx={{ fontWeight: 600 }}>₹{orderDetails.shippingCost}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>Total Paid</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#fab700' }}>₹{orderDetails.total}</Typography>
                  </Box>
                </Box>
              )}

              {/* Timeline Tracking */}
              <Box sx={{ bgcolor: '#f5f5f5', p: 4, borderRadius: '24px', mb: 6 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 4 }}>Order Status</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', overflowX: 'auto', pb: 2 }}>
                  <Box sx={{ position: 'absolute', top: 12, left: 20, right: 20, height: 4, bgcolor: '#ddd', zIndex: 0 }} />
                  <Box sx={{ position: 'absolute', top: 12, left: 20, width: '0%', height: 4, bgcolor: '#fab700', zIndex: 1 }} />
                  {timelineSteps.map((step, idx) => (
                    <Box key={idx} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, minWidth: 100 }}>
                      <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: idx === 0 ? '#fab700' : '#fff', border: idx === 0 ? 'none' : '4px solid #ddd', mb: 1 }} />
                      <Typography variant="caption" sx={{ fontWeight: idx === 0 ? 800 : 500, color: idx === 0 ? '#1a1a1a' : '#999', textAlign: 'center' }}>{step}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box id="action-buttons" sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                {orderDetails && isClient ? (
                  <PDFDownloadLink 
                    document={<InvoicePDF orderDetails={orderDetails} orderId={orderId} />} 
                    fileName={`ARD-Eco-Invoice-${orderId || "Guest"}.pdf`}
                    style={{ textDecoration: 'none' }}
                  >
                    {({ blob, url, loading, error }) => (
                      <Button disabled={loading} variant="outlined" sx={{ borderRadius: '50px', px: 4, py: 1.5, fontWeight: 700, borderColor: '#eee', color: '#1a1a1a', textTransform: 'none' }}>
                        {loading ? 'Generating PDF...' : 'Download PDF Invoice'}
                      </Button>
                    )}
                  </PDFDownloadLink>
                ) : (
                  <Button disabled variant="outlined" sx={{ borderRadius: '50px', px: 4, py: 1.5, fontWeight: 700, borderColor: '#eee', color: '#1a1a1a', textTransform: 'none' }}>
                    Loading Invoice...
                  </Button>
                )}
                <Link href="/product" passHref>
                  <Button variant="contained" sx={{ bgcolor: '#fab700', color: '#1a1a1a', borderRadius: '50px', px: 6, py: 1.5, fontWeight: 800, textTransform: 'none', '&:hover': { bgcolor: '#e5a700' } }}>
                    Continue Shopping
                  </Button>
                </Link>
              </Box>
            </Paper>
          )}
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  return { props: { layoutData: getLayoutData() } };
}
