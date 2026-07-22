import React from "react";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Box, Typography, Button, Container, Paper } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Link from "next/link";

export default function ThankYouPage({ layoutData }) {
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
            <CheckCircleOutlineIcon sx={{ fontSize: 80, color: "#4caf50", mb: 2 }} />
            <Typography variant="h4" fontWeight="700" gutterBottom sx={{ color: "#333" }}>
              Thank You!
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
              Your order has been placed successfully.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              We will contact you soon with the details.
            </Typography>
            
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
