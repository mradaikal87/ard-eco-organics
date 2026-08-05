import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

const HeroCinematic = () => {
  return (
    <Box
      sx={{
        position: "relative",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        background:
          'linear-gradient(to right, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.3)), url("/images/coco-banner.jpeg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed", // Parallax effect
      }}
    >
      {/* Soft moving leaves / sunlight effect (simulated with CSS overlay) */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)",
          pointerEvents: "none",
          animation: "pulseSunlight 5s infinite alternate",
          "@keyframes pulseSunlight": {
            "0%": { opacity: 0.5 },
            "100%": { opacity: 1 },
          },
        }}
      />

      {/* Floating particles effect placeholder */}
      <Box
        className="particles"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 2, color: "#fff" }}
      >
        <Box
          sx={{ maxWidth: { xs: "100%", md: "60%" } }}
          data-aos="fade-up"
          data-aos-duration="1200"
        >
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2.8rem", md: "4.8rem" },
              lineHeight: 1.15,
              mb: 2,
              fontFamily: '"Outfit", "Inter", sans-serif',
              textShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
          >
            100% Pure & Natural Coconut Products
          </Typography>

          <Typography
            variant="h5"
            sx={{
              fontWeight: 400,
              fontSize: { xs: "1.2rem", md: "1.5rem" },
              mb: 4,
              opacity: 0.9,
              letterSpacing: "1px",
            }}
          >
            100% Natural • Farm Fresh • Traditionally Cold-Pressed
          </Typography>

          <Box
            sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <Link href="/product" passHref>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#fab700",
                  color: "#1a1a1a",
                  px: 4,
                  py: 1.5,
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  borderRadius: "30px",
                  textTransform: "none",
                  boxShadow: "0 8px 20px rgba(250, 183, 0, 0.4)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    bgcolor: "#e5a700",
                    transform: "translateY(-3px)",
                    boxShadow: "0 12px 25px rgba(250, 183, 0, 0.6)",
                  },
                }}
              >
                Shop Collection
              </Button>
            </Link>
            <Link href="/about-us" passHref>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  color: "#fff",
                  borderColor: "#fff",
                  px: 4,
                  py: 1.5,
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  borderRadius: "30px",
                  textTransform: "none",
                  transition: "all 0.3s",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "#fab700",
                    color: "#fab700",
                  },
                }}
              >
                Our Story
              </Button>
            </Link>
          </Box>

          <Box
            sx={{
              mt: 6,
              display: "flex",
              gap: 3,
              flexWrap: "wrap",
              alignItems: "center",
            }}
            data-aos="fade-in"
            data-aos-delay="800"
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography sx={{ color: "#fab700", fontSize: "1.2rem" }}>
                ★★★★★
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Rated
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.5 }}>
              |
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <span style={{ fontSize: "1.2rem" }}>🌱</span> 100% Organic
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.5 }}>
              |
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <span style={{ fontSize: "1.2rem" }}>🇮🇳</span> Made in India
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroCinematic;
