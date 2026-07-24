import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, removeFromCart, clearCart } from "../../redux/slice/cartSlice";
import {
  Box, Typography, Button, Divider, Grid, Paper, TextField, IconButton, Container, CircularProgress
} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";

// Call loadStripe outside of a component's render to avoid recreating the Stripe object on every render.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

function CheckoutFormContent({ total }) {
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();
  
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', apartment: '', city: '', state: '', zip: '', country: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getSubtotal = () =>
    cartItems?.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0) || 0;
  
  const shippingCost = (cartItems && cartItems.length > 0) ? 50 : 0;

  const handleRemove = (title) => {
    dispatch(removeFromCart({ title }));
  };

  const processOrder = async (orderData, paymentIntent) => {
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: paymentIntent.id,
          customerName: `${orderData.formData.firstName} ${orderData.formData.lastName}`.trim() || 'Guest',
          email: orderData.formData.email || 'customer@example.com',
          amount: orderData.total,
          status: paymentIntent.status === 'processing' ? 'Processing' : 'Paid',
          items: orderData.items
        })
      });
    } catch (err) {
      console.error("Error saving order:", err);
    }

    try {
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
          orderId: paymentIntent.id,
          enquiry: `Order successfully placed and paid. Order ID: ${paymentIntent.id}`,
          OrderProduct: orderData.items
        })
      });
    } catch (e) {
      console.error("Error sending confirmation email:", e);
    }

    dispatch(clearCart());
    sessionStorage.removeItem('pendingOrder');

    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart: [] })
      });
    } catch(e) {
      console.error(e);
    }

    window.location.href = '/thank-you';
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsLoading(true);
    setMessage(null);

    const orderData = {
      formData: { ...formData },
      items: cartItems,
      subtotal: getSubtotal(),
      shippingCost,
      total
    };
    sessionStorage.setItem('pendingOrder', JSON.stringify(orderData));

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/thank-you`,
      },
      redirect: 'if_required',
    });

    if (error && (error.type === "card_error" || error.type === "validation_error")) {
      setMessage(error.message);
      sessionStorage.removeItem('pendingOrder');
    } else if (error) {
      setMessage("An unexpected error occurred.");
      sessionStorage.removeItem('pendingOrder');
    } else if (paymentIntent && (paymentIntent.status === 'succeeded' || paymentIntent.status === 'processing')) {
      await processOrder(orderData, paymentIntent);
      return;
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleCheckout}>
      <Grid container spacing={{ xs: 2, md: 4 }} direction={{ xs: 'column-reverse', md: 'row' }}>
        {/* Left Column: Form Details */}
        <Grid item xs={12} md={7} lg={8}>
          {/* Contact Information */}
          <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, mb: 3, borderRadius: 4, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.03)" }}>
            <Typography variant="h6" fontWeight="600" mb={3}>
              Contact Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}><TextField fullWidth label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} variant="outlined" required /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} variant="outlined" required /></Grid>
              <Grid item xs={12}><TextField fullWidth label="Email Address" name="email" value={formData.email} onChange={handleChange} type="email" variant="outlined" required /></Grid>
              <Grid item xs={12}><TextField fullWidth label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} type="tel" variant="outlined" required /></Grid>
            </Grid>
          </Paper>

          {/* Shipping Address */}
          <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, mb: 3, borderRadius: 4, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.03)" }}>
            <Typography variant="h6" fontWeight="600" mb={3}>
              Shipping Address
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}><TextField fullWidth label="Street Address" name="address" value={formData.address} onChange={handleChange} variant="outlined" required /></Grid>
              <Grid item xs={12}><TextField fullWidth label="Apartment, suite, etc. (optional)" name="apartment" value={formData.apartment} onChange={handleChange} variant="outlined" /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="City" name="city" value={formData.city} onChange={handleChange} variant="outlined" required /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="State / Province" name="state" value={formData.state} onChange={handleChange} variant="outlined" required /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Postal / Zip Code" name="zip" value={formData.zip} onChange={handleChange} variant="outlined" required /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Country" name="country" value={formData.country} onChange={handleChange} variant="outlined" required /></Grid>
            </Grid>
          </Paper>

          {/* Payment Method - Stripe Element */}
          <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.03)" }}>
            <Typography variant="h6" fontWeight="600" mb={3}>
              Payment Details
            </Typography>
            <PaymentElement />
            {message && <Typography color="error" sx={{ mt: 2 }}>{message}</Typography>}

            {/* Mobile Pay Button */}
            <Box sx={{ mt: 4, display: { xs: 'block', md: 'none' } }}>
              <Button
                type="submit"
                disabled={isLoading || !stripe || !elements}
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  bgcolor: "#fab700",
                  color: "#fff",
                  py: 1.5,
                  fontWeight: 700,
                  borderRadius: 2,
                  fontSize: "1.1rem",
                  textTransform: "none",
                  boxShadow: "0 8px 16px rgba(250, 183, 0, 0.3)",
                  '&:hover': { bgcolor: "#e5a700", boxShadow: "0 10px 20px rgba(250, 183, 0, 0.4)" }
                }}
              >
                {isLoading ? <CircularProgress size={24} color="inherit" /> : "Pay & Place Order"}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column: Order Summary */}
        <Grid item xs={12} md={5} lg={4}>
          <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)", position: { md: "sticky" }, top: { md: 120 } }}>
            <Typography variant="h6" fontWeight="600" mb={3}>Order Summary</Typography>
            <Box sx={{ maxHeight: 350, overflowY: "auto", pr: 1, mb: 3 }}>
              {cartItems.map((item, idx) => (
                <Box key={idx} sx={{ display: "flex", alignItems: "center", mb: 2, pb: 2, borderBottom: "1px solid #f0f0f0" }}>
                  <Box sx={{ width: 60, height: 60, position: "relative", borderRadius: 2, overflow: "hidden", flexShrink: 0, bgcolor: "#f5f5f5" }}>
                    <Image src={item.featuredImage || "/images/no-image.png"} alt={item.title} fill style={{ objectFit: "cover" }} />
                  </Box>
                  <Box sx={{ flex: 1, ml: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2, mb: 0.5 }}>{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary">Qty: {item.quantity}</Typography>
                  </Box>
                  <Box sx={{ textAlign: "right", ml: 1 }}>
                    <Typography variant="subtitle2" fontWeight="600">₹{(item.price || 0) * (item.quantity || 1)}</Typography>
                    <IconButton size="small" onClick={() => handleRemove(item.title)} sx={{ color: "error.main", mt: 0.5, opacity: 0.7, '&:hover': { opacity: 1 } }}>
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              ))}
            </Box>

            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
                <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                <Typography variant="subtitle2" fontWeight="600">₹{getSubtotal()}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
                <Typography variant="body2" color="text.secondary">Shipping</Typography>
                <Typography variant="subtitle2" fontWeight="600">₹{shippingCost}</Typography>
              </Box>
            </Box>
            <Divider sx={{ my: 2, borderStyle: "dashed" }} />
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3, alignItems: "center" }}>
              <Typography variant="h6" fontWeight="700">Total</Typography>
              <Typography variant="h5" fontWeight="700" sx={{ color: "#fab700" }}>₹{total}</Typography>
            </Box>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Button
                type="submit"
                disabled={isLoading || !stripe || !elements}
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  bgcolor: "#fab700",
                  color: "#fff",
                  py: 1.5,
                  fontWeight: 700,
                  borderRadius: 2,
                  fontSize: "1.1rem",
                  textTransform: "none",
                  boxShadow: "0 8px 16px rgba(250, 183, 0, 0.3)",
                  '&:hover': { bgcolor: "#e5a700", boxShadow: "0 10px 20px rgba(250, 183, 0, 0.4)" }
                }}
              >
                {isLoading ? <CircularProgress size={24} color="inherit" /> : "Pay & Place Order"}
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </form>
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

export default function CheckoutPage({ layoutData }) {
  const [mounted, setMounted] = useState(false);
  const cartItems = useSelector(selectCartItems);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentSetupError, setPaymentSetupError] = useState(null);

  const getSubtotal = () => cartItems?.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0) || 0;
  const shippingCost = (cartItems && cartItems.length > 0) ? 50 : 0;
  const total = getSubtotal() + shippingCost;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (total > 0) {
      setPaymentSetupError(null);
      fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      })
        .then(async (res) => {
          const data = await res.json();
          if (!res.ok) throw new Error(data.message || "Failed to initialize payment");
          setClientSecret(data.clientSecret);
        })
        .catch((err) => {
          console.error("Error fetching client secret", err);
          setPaymentSetupError(err.message || "Could not initialize payment. Please try again.");
        });
    }
  }, [total]);

  if (!mounted) return null; // Prevent hydration mismatch

  const options = {
    clientSecret,
    appearance: {
      theme: 'stripe',
      variables: {
        colorPrimary: '#fab700',
      },
    },
  };

  const renderContent = () => {
    if (!cartItems || cartItems.length === 0) {
      return (
        <Paper elevation={0} sx={{ p: 5, textAlign: "center", borderRadius: 4, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.03)" }}>
          <Typography variant="h5" color="text.secondary" gutterBottom>Your cart is empty.</Typography>
          <Link href="/" passHref>
            <Button variant="contained" sx={{ mt: 2, bgcolor: "#fab700", color: "#fff", '&:hover': { bgcolor: "#e5a700" } }}>
              Continue Shopping
            </Button>
          </Link>
        </Paper>
      );
    }

    if (paymentSetupError) {
      return (
        <Paper elevation={0} sx={{ p: 5, textAlign: "center", borderRadius: 4 }}>
          <Typography color="error" variant="h6" gutterBottom>Payment Setup Failed</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>{paymentSetupError}</Typography>
          <Button variant="contained" onClick={() => window.location.reload()} sx={{ bgcolor: "#fab700", color: "#fff", '&:hover': { bgcolor: "#e5a700" } }}>
            Try Again
          </Button>
        </Paper>
      );
    }

    if (clientSecret) {
      return (
        <Elements stripe={stripePromise} options={options}>
          <CheckoutFormContent total={total} />
        </Elements>
      );
    }

    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress sx={{ color: "#fab700" }} />
        <Typography sx={{ ml: 2, color: "text.secondary" }}>Preparing payment...</Typography>
      </Box>
    );
  };

  return (
    <Layout layoutData={layoutData}>
      <Box sx={{ backgroundColor: "#f9f9f9", minHeight: "100vh", py: { xs: 4, md: 8 } }}>
        <Container maxWidth="lg">
          {renderContent()}
        </Container>
      </Box>
    </Layout>
  );
}