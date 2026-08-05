import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import { useSelector } from "react-redux";
import { selectCartItems } from "../../redux/slice/cartSlice";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";

import CartItem from "@/components/Cart/CartItem";
import CartSummary from "@/components/Cart/CartSummary";
import EmptyCart from "@/components/Cart/EmptyCart";
import RecommendedProducts from "@/components/Cart/RecommendedProducts";
import { Seo } from "@/components/Seo/Seo";

export default function CartPage({ layoutData }) {
  const cartItems = useSelector(selectCartItems);

  const subtotal =
    cartItems?.reduce(
      (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
      0
    ) || 0;
  const shippingCost = cartItems?.length > 0 ? 50 : 0; // standard 50 INR shipping, could be dynamic

  return (
    <Layout layoutData={layoutData}>
      <Seo
        data={{
          metaTitle: "Your Shopping Cart - ARD Eco Organics",
          metaDescription:
            "Review your selected organic products before checkout.",
        }}
      />

      <Box
        sx={{
          pt: { xs: 12, md: 16 },
          pb: 10,
          bgcolor: "#fff",
          minHeight: "80vh",
        }}
      >
        <Container maxWidth="xl">
          <Typography
            variant="h3"
            align="center"
            sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}
          >
            Shopping Cart
          </Typography>
          <Typography
            variant="body1"
            align="center"
            sx={{ color: "text.secondary", mb: 6 }}
          >
            {cartItems?.length || 0} items in your cart
          </Typography>

          {cartItems?.length === 0 ? (
            <EmptyCart />
          ) : (
            <Grid container spacing={6}>
              <Grid item xs={12} lg={8}>
                {cartItems.map((item, index) => (
                  <CartItem key={index} item={item} />
                ))}
              </Grid>

              <Grid item xs={12} lg={4}>
                <CartSummary subtotal={subtotal} shippingCost={shippingCost} />
              </Grid>
            </Grid>
          )}

          <RecommendedProducts />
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
