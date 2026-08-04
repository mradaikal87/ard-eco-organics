import React, { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, removeFromCart, clearCart } from "../../redux/slice/cartSlice";
import {
  Box, Typography, Button, Grid, Paper, Container, CircularProgress, Divider
} from "@mui/material";
import Link from "next/link";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Seo } from "@/components/Seo/Seo";

// New Components
import CheckoutProgress from "@/components/Checkout/CheckoutProgress";
import AddressForm from "@/components/Checkout/AddressForm";
import OrderSummary from "@/components/Checkout/OrderSummary";
import { useSession } from "next-auth/react";

const stripeKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const isValidStripeKey = typeof stripeKey === "string" && (stripeKey.startsWith("pk_test_") || stripeKey.startsWith("pk_live_"));
const stripePromise = isValidStripeKey ? loadStripe(stripeKey) : null;

const fetchWithTimeout = (url, options, timeout = 8000) => {
  return Promise.race([
    fetch(url, options),
    new Promise((_, reject) => setTimeout(() => reject(new Error(`Request to ${url} timed out`)), timeout))
  ]);
};

function CheckoutFormContent({ total }) {
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();
  
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  
  const [step, setStep] = useState('Address');
  const [shippingDetails, setShippingDetails] = useState({});
  const { data: session } = useSession();
  const [profileAddress, setProfileAddress] = useState({});

  useEffect(() => {
    if (session?.user?.email) {
      fetch(`/api/profile/address?email=${session.user.email}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.address1) {
            setProfileAddress({
              name: session.user.name,
              email: session.user.email,
              phone: data.phone || '', // Assuming you might add phone later
              ...data
            });
          } else {
            setProfileAddress({
              name: session.user.name,
              email: session.user.email
            });
          }
        })
        .catch(err => console.error("Error fetching address:", err));
    }
  }, [session]);

  const [isStripeReady, setIsStripeReady] = useState(false);
  const [stripeReadyTimedOut, setStripeReadyTimedOut] = useState(false);
  const [stripeLoadError, setStripeLoadError] = useState(null);
  const [paymentElementKey, setPaymentElementKey] = useState(0);

  useEffect(() => {
    if (step === 'Payment' && !isStripeReady && !stripeLoadError) {
      setStripeReadyTimedOut(false);
      const timer = setTimeout(() => setStripeReadyTimedOut(true), 15000);
      return () => clearTimeout(timer);
    }
  }, [step, isStripeReady, stripeLoadError]);

  const getSubtotal = () => cartItems?.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0) || 0;
  const shippingCost = (cartItems && cartItems.length > 0) ? 50 : 0;

  const processOrder = async (orderData, paymentIntent) => {
    const promises = [];

    // 1. Save Order
    promises.push(
      fetchWithTimeout('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: paymentIntent.id,
          customerName: `${orderData.formData.firstName || ''} ${orderData.formData.lastName || ''}`.trim() || 'Guest',
          email: orderData.formData.email || 'customer@example.com',
          phone: orderData.formData.phone || '',
          amount: orderData.total,
          subtotal: orderData.subtotal,
          shippingCost: orderData.shippingCost,
          shippingDetails: orderData.formData,
          status: paymentIntent.status === 'processing' ? 'Processing' : 'Paid',
          items: orderData.items
        })
      }).catch(err => console.error("Error saving order:", err))
    );

    // 2. Send Confirmation Email with PDF invoice
    promises.push(
      fetchWithTimeout('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...orderData.formData,
          totalAmount: orderData.total,
          subtotal: orderData.subtotal,
          shippingCost: orderData.shippingCost,
          orderId: paymentIntent.id,
          enquiry: `Order successfully placed and paid. Order ID: ${paymentIntent.id}`,
          OrderProduct: orderData.items
        })
      }).catch(e => console.error("Error sending confirmation email:", e))
    );

    // 3. Clear Cart in Backend
    promises.push(
      fetchWithTimeout('/api/cart', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ cart: [] }) 
      }).catch(e => {})
    );

    // Run all APIs concurrently with timeout protection
    await Promise.allSettled(promises);

    dispatch(clearCart());
    sessionStorage.removeItem('pendingOrder');
    window.location.href = `/thank-you?payment_intent=${paymentIntent.id}`;
  };

  const handleCheckout = async () => {
    if (!stripe || !elements) return;
    
    if (!isStripeReady) {
      setMessage("Stripe is still loading or failed to connect. Please check your API keys or refresh.");
      return;
    }

    setIsLoading(true);
    setMessage(null);

    const orderData = {
      formData: shippingDetails,
      items: cartItems,
      subtotal: getSubtotal(),
      shippingCost,
      total
    };
    sessionStorage.setItem('pendingOrder', JSON.stringify(orderData));

    try {

      let { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: `${window.location.origin}/thank-you` },
        redirect: 'if_required',
      });

      // Complete any required next actions (e.g. 3DS) before checking the final status.
      if (!error && paymentIntent?.status === 'requires_action') {
        const next = await stripe.handleNextAction({ clientSecret: paymentIntent.client_secret });
        error = next.error;
        paymentIntent = next.paymentIntent;
      }

      if (error) {
        setMessage(error.message || "An unexpected error occurred.");
        sessionStorage.removeItem('pendingOrder');
        setStep('Payment');
      } else if (paymentIntent && (paymentIntent.status === 'succeeded' || paymentIntent.status === 'processing')) {
        await processOrder(orderData, paymentIntent);
        return; // processOrder handles the redirect
      }
    } catch (err) {
      console.error("Payment error:", err);
      setMessage(err.message || "Something went wrong during payment. Please try again.");
      sessionStorage.removeItem('pendingOrder');
      setStep('Payment');
    }

    setIsLoading(false);
  };

  return (
    <Grid container spacing={{ xs: 4, lg: 8 }}>
      <Grid item xs={12} lg={7}>
        <CheckoutProgress currentStep={step} />

        <Box sx={{ display: step === 'Address' ? 'block' : 'none' }}>
          <AddressForm 
            initialData={profileAddress} 
            onSubmit={(values) => { 
              setShippingDetails(values); 
              setStep('Review'); 
            }} 
          />
        </Box>

        <Box sx={{ display: step === 'Review' ? 'block' : 'none' }}>
          <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee' }}>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 4 }}>Review Your Order</Typography>
            
            <Box sx={{ bgcolor: '#fbfbfb', p: 3, borderRadius: '16px', mb: 4 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>Shipping To:</Typography>
              <Typography variant="body2" color="text.secondary">
                {shippingDetails.firstName} {shippingDetails.lastName} <br/>
                {shippingDetails.address}, {shippingDetails.city}, {shippingDetails.state} - {shippingDetails.zip} <br/>
                {shippingDetails.email} | {shippingDetails.phone}
              </Typography>
            </Box>

            <Box sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'space-between' }}>
              <Button onClick={() => setStep('Address')} sx={{ color: 'text.secondary', fontWeight: 600 }}>← Back to Address</Button>
              <Button variant="contained" onClick={() => setStep('Payment')} sx={{ bgcolor: '#1a1a1a', color: '#fff', px: 6, py: 1.5, borderRadius: '50px', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#333' } }}>
                Proceed to Payment
              </Button>
            </Box>
          </Paper>
        </Box>

        {step === 'Payment' && (
          <Box>
            <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 4 }}>Payment Method</Typography>
              <div style={{ minHeight: '300px', width: '100%', position: 'relative' }}>
                {!isStripeReady && !stripeReadyTimedOut && !stripeLoadError && (
                  <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', bgcolor: '#fff', zIndex: 1 }}>
                    <CircularProgress sx={{ color: '#fab700' }} />
                    <Typography color="text.secondary" sx={{ mt: 2 }}>Connecting to Stripe...</Typography>
                  </Box>
                )}
                {(stripeReadyTimedOut || stripeLoadError) && (
                  <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', bgcolor: '#fff', zIndex: 1, p: 3, textAlign: 'center' }}>
                    <Typography color="error" sx={{ mb: 1, fontWeight: 600 }}>
                      {stripeLoadError || "Could not load the payment form. Please check your connection and try again."}
                    </Typography>
                    <Button variant="outlined" onClick={() => { setIsStripeReady(false); setStripeReadyTimedOut(false); setStripeLoadError(null); setPaymentElementKey((k) => k + 1); }} sx={{ mt: 2, borderRadius: '50px', textTransform: 'none' }}>Retry</Button>
                  </Box>
                )}
                <PaymentElement 
                  key={paymentElementKey} 
                  onReady={() => {
                    setIsStripeReady(true);
                    setStripeLoadError(null);
                  }}
                  onLoadError={(event) => {
                    console.error("Stripe PaymentElement onLoadError:", event);
                    setStripeLoadError(event.error?.message || "Failed to load payment form from Stripe. Please verify your Stripe API keys.");
                  }}
                />
              </div>
              {message && <Typography color="error" sx={{ mt: 2 }}>{message}</Typography>}
              
              <Box sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'space-between' }}>
                <Button onClick={() => setStep('Review')} disabled={isLoading} sx={{ color: 'text.secondary', fontWeight: 600 }}>← Back to Review</Button>
              </Box>

              <Button
                onClick={handleCheckout}
                disabled={isLoading || !stripe || !elements}
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  bgcolor: "#fab700", color: "#fff", py: 2, fontWeight: 800, borderRadius: '50px', fontSize: "1.1rem", textTransform: "none",
                  boxShadow: "0 8px 16px rgba(250, 183, 0, 0.3)",
                  '&:hover': { bgcolor: "#e5a700", boxShadow: "0 10px 20px rgba(250, 183, 0, 0.4)" }
                }}
              >
                {isLoading ? <CircularProgress size={24} color="inherit" /> : `Pay Now • ₹${total}`}
              </Button>
            </Paper>
          </Box>
        )}
      </Grid>

      <Grid item xs={12} lg={5}>
        <OrderSummary cartItems={cartItems} subtotal={getSubtotal()} shippingCost={shippingCost} />
      </Grid>
    </Grid>
  );
}

export default function CheckoutPage({ layoutData }) {
  const [mounted, setMounted] = useState(false);
  const cartItems = useSelector(selectCartItems);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentSetupError, setPaymentSetupError] = useState(null);

  const getSubtotal = () => cartItems?.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0) || 0;
  const shippingCost = (cartItems && cartItems.length > 0) ? 50 : 0;
  const total = getSubtotal() + shippingCost;

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (total > 0) {
      setPaymentSetupError(null);
      fetchWithTimeout("/api/create-payment-intent", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: total }),
      })
        .then(async (res) => {
          const data = await res.json();
          if (!res.ok) throw new Error(data.message || "Failed to initialize payment");
          setClientSecret(data.clientSecret);
        })
        .catch((err) => {
          setPaymentSetupError(err.message || "Could not initialize payment. Please try again.");
        });
    }
  }, [total]);

  const options = useMemo(() => ({
    clientSecret,
    appearance: { theme: 'stripe', variables: { colorPrimary: '#fab700', borderRadius: '12px' } },
  }), [clientSecret]);

  const renderContent = () => {
    if (!isValidStripeKey) {
      return (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography color="error" variant="h6" gutterBottom>Payment Configuration Error</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {!stripeKey 
              ? "Stripe publishable key is missing. Please configure NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY."
              : "Invalid Stripe publishable key format. The key must start with 'pk_test_' or 'pk_live_'."}
          </Typography>
        </Box>
      );
    }
    if (!cartItems || cartItems.length === 0) {
      return (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h5" color="text.secondary" gutterBottom>Your cart is empty.</Typography>
          <Link href="/product" passHref><Button variant="contained" sx={{ mt: 2, bgcolor: "#1a1a1a", color: "#fff", borderRadius: '50px', px: 4 }}>Continue Shopping</Button></Link>
        </Box>
      );
    }
    if (paymentSetupError) {
      return (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography color="error" variant="h6" gutterBottom>Payment Setup Failed</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>{paymentSetupError}</Typography>
          <Button variant="contained" onClick={() => window.location.reload()} sx={{ bgcolor: "#fab700", color: "#fff" }}>Try Again</Button>
        </Box>
      );
    }
    if (clientSecret) {
      return (
        <Elements key={clientSecret} stripe={stripePromise} options={options}>
          <CheckoutFormContent total={total} />
        </Elements>
      );
    }
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
        <CircularProgress sx={{ color: "#fab700" }} />
      </Box>
    );
  };

  if (!mounted) return null;

  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: "Secure Checkout - ARD Eco Organics", metaDescription: "Complete your purchase securely." }} />
      <Box sx={{ pt: { xs: 15, md: 20 }, pb: 10, bgcolor: '#fff', minHeight: '80vh' }}>
        <Container maxWidth="xl">
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 6, fontFamily: '"Outfit", sans-serif' }}>Checkout</Typography>
          {renderContent()}
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  return { props: { layoutData: getLayoutData() } };
}