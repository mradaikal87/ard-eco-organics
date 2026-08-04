import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Box, Typography, Button, Container, Paper, Grid, Divider, Chip } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import Link from "next/link";
import { Seo } from "@/components/Seo/Seo";

export default function ThanksForSubscribePage({ layoutData }) {
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const emailParam = params.get("email");
      if (emailParam) setEmail(emailParam);
    }
  }, []);

  return (
    <Layout layoutData={layoutData}>
      <Seo
        data={{
          metaTitle: "Thanks for Subscribing - ARD Eco Organics",
          metaDescription: "Thank you for subscribing to ARD Eco Organics newsletter.",
        }}
      />
      <Box sx={{ pt: { xs: 15, md: 20 }, pb: 10, bgcolor: "#fbfbfb", minHeight: "80vh" }}>
        <Container maxWidth="md">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 8 },
              borderRadius: "32px",
              border: "1px solid #eee",
              overflow: "hidden",
              textAlign: "center",
              bgcolor: "#ffffff",
              boxShadow: "0 20px 40px rgba(0,0,0,0.03)",
            }}
          >
            {/* Success Icon & Header */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <CheckCircleIcon sx={{ fontSize: 90, color: "#4caf50", mb: 2 }} />
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  mb: 1.5,
                  fontFamily: '"Outfit", sans-serif',
                  color: "#1a1a1a",
                }}
              >
                Thanks for Subscribing! 🌿
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
                Welcome to the <strong>ARD Eco Organics</strong> family.
              </Typography>
              {email && (
                <Chip
                  label={`Subscribed: ${email}`}
                  sx={{
                    mt: 2,
                    px: 2,
                    py: 2.5,
                    borderRadius: "50px",
                    fontWeight: 700,
                    bgcolor: "#e8f5e9",
                    color: "#2e7d32",
                    fontSize: "0.95rem",
                  }}
                />
              )}
            </Box>

            <Divider sx={{ mb: 5, borderStyle: "dashed" }} />

            {/* Subscriber Benefits */}
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, color: "#1a1a1a" }}>
              What You Can Expect
            </Typography>

            <Grid container spacing={3} sx={{ mb: 6 }}>
              <Grid item xs={12} sm={4}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: "20px",
                    bgcolor: "#f9f9f9",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <LocalOfferOutlinedIcon sx={{ fontSize: 40, color: "#fab700", mb: 1.5 }} />
                  <Typography variant="subtitle1" fontWeight={800} gutterBottom>
                    Exclusive Offers
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Get special discounts and early subscriber access to sale events.
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={4}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: "20px",
                    bgcolor: "#f9f9f9",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <WorkspacePremiumOutlinedIcon sx={{ fontSize: 40, color: "#fab700", mb: 1.5 }} />
                  <Typography variant="subtitle1" fontWeight={800} gutterBottom>
                    Organic Harvests
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    First look at new cold-pressed oils & traditional farm products.
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={4}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: "20px",
                    bgcolor: "#f9f9f9",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <LocalShippingOutlinedIcon sx={{ fontSize: 40, color: "#fab700", mb: 1.5 }} />
                  <Typography variant="subtitle1" fontWeight={800} gutterBottom>
                    Healthy Living Tips
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Farming insights, wellness tips, and chemical-free recipes.
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            {/* Action Buttons */}
            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/product" passHref>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: "#fab700",
                    color: "#1a1a1a",
                    borderRadius: "50px",
                    px: 5,
                    py: 1.5,
                    fontWeight: 800,
                    textTransform: "none",
                    "&:hover": { bgcolor: "#e5a700" },
                  }}
                >
                  Explore Products
                </Button>
              </Link>
              <Link href="/" passHref>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: "#1a1a1a",
                    color: "#1a1a1a",
                    borderRadius: "50px",
                    px: 5,
                    py: 1.5,
                    fontWeight: 700,
                    textTransform: "none",
                    "&:hover": { bgcolor: "#1a1a1a", color: "#fff" },
                  }}
                >
                  Back to Home
                </Button>
              </Link>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  return { props: { layoutData: getLayoutData() } };
}
