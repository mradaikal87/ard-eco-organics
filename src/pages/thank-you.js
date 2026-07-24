import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Box, Typography, Button, Container, Paper, CircularProgress } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Link from "next/link";

export default function ThankYouPage({ layoutData }) {
  const [processing, setProcessing] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentIntentId = params.get('payment_intent');
    const pendingOrderRaw = sessionStorage.getItem('pendingOrder');

    if (!paymentIntentId || !pendingOrderRaw) {
      setProcessing(false);
      return;
    }

    let orderData;
    try {
      orderData = JSON.parse(pendingOrderRaw);
    } catch {
      sessionStorage.removeItem('pendingOrder');
      setProcessing(false);
      return;
    }

    const processOrder = async () => {
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: paymentIntentId,
            customerName: `${orderData.formData.firstName} ${orderData.formData.lastName}`.trim() || 'Guest',
            email: orderData.formData.email || 'customer@example.com',
            amount: orderData.total,
            status: 'Paid',
            items: orderData.items
          })
        });

        await fetch('/api/sendEmail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstName: orderData.formData.firstName || 'Customer',
            lastName: orderData.formData.lastName || '',
            email: orderData.formData.email,
            phone: orderData.formData.phone || 'N/A',
            address: orderData.formData.address,
            apartment: orderData.formData.apartment,
            city: orderData.formData.city,
            state: orderData.formData.state,
            zip: orderData.formData.zip,
            country: orderData.formData.country,
            totalAmount: orderData.total,
            subtotal: orderData.subtotal,
            shippingCost: orderData.shippingCost,
            orderId: paymentIntentId,
            enquiry: `Order successfully placed and paid. Order ID: ${paymentIntentId}`,
            OrderProduct: orderData.items
          })
        });
      } catch (err) {
        console.error("Error processing order after redirect:", err);
        setError("Your payment succeeded but we encountered an issue saving your order. Please contact support.");
      } finally {
        sessionStorage.removeItem('pendingOrder');
        setProcessing(false);
      }
    };

    processOrder();
  }, []);

  return (
    <Layout layoutData={layoutData}>
      <Box 
        sx={{ 
          minHeight: '70vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          backgroundImage: 'url(/images/contact-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          py: 8 
        }}
      >
        <Container maxWidth="sm">
          <Paper 
            elevation={0} 
            sx={{ 
              p: { xs: 4, md: 6 }, 
              textAlign: "center", 
              borderRadius: 4, 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)', 
              backdropFilter: 'blur(10px)' 
            }}
          >
            {processing ? (
              <>
                <CircularProgress sx={{ color: "#fab700", mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Finalizing your order...
                </Typography>
              </>
            ) : (
              <>
                <CheckCircleOutlineIcon sx={{ fontSize: 80, color: "#4caf50", mb: 2 }} />
                <Typography variant="h4" fontWeight="700" gutterBottom sx={{ color: "#333" }}>
                  Thank You!
                </Typography>
                {error ? (
                  <Typography color="error" sx={{ mb: 4 }}>{error}</Typography>
                ) : (
                  <>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                      Your order has been placed successfully.
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                      We will contact you soon with the details.
                    </Typography>
                  </>
                )}
                <Link href="/" passHref>
                  <Button 
                    variant="contained" 
                    size="large"
                    sx={{ 
                      bgcolor: "#194BFB", 
                      color: "#fff", 
                      px: 4, 
                      py: 1.5,
                      borderRadius: 2,
                      fontWeight: 600,
                      textTransform: "none",
                      '&:hover': { bgcolor: "#1138d4" }
                    }}
                  >
                    Back to Home
                  </Button>
                </Link>
              </>
            )}
          </Paper>
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();
  return {
    props: {
      layoutData,
    },
  };
}
