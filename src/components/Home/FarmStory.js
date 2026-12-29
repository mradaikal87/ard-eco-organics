import React from "react";
import { Box, Typography, Container, Button, Grid } from "@mui/material";
import Link from "next/link";

const FarmStory = () => {
  return (
    <Box sx={{ py: 12, bgcolor: "#fbfbfb", overflow: "hidden" }}>
      <Container maxWidth="xl">
        <Grid container spacing={8} alignItems="center">
          {/* Left - Drone Image */}
          <Grid item xs={12} md={6} data-aos="fade-right">
            <Box
              sx={{
                width: "100%",
                height: { xs: "400px", md: "600px" },
                borderRadius: "32px",
                backgroundImage: 'url("/images/coco-tree.jpeg")',
                backgroundColor: "#e0e0e0",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
                position: "relative",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  bottom: -30,
                  right: -30,
                  width: "200px",
                  height: "200px",
                  bgcolor: "#fab700",
                  borderRadius: "50%",
                  zIndex: -1,
                }}
              />
            </Box>
          </Grid>

          {/* Right - Story */}
          <Grid item xs={12} md={6} data-aos="fade-left">
            <Typography
              variant="overline"
              sx={{
                color: "#fab700",
                fontWeight: 800,
                fontSize: "1rem",
                letterSpacing: "2px",
              }}
            >
              OUR ROOTS
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                mt: 2,
                mb: 4,
                fontFamily: '"Outfit", sans-serif',
                lineHeight: 1.1,
              }}
            >
              From our fertile farms directly to your family.
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "text.secondary",
                mb: 3,
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              At ARD Eco Organics, we believe in the power of nature. For
              generations, our family has cultivated the finest coconuts using
              traditional, organic farming methods that respect the earth and
              enrich the soil.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "text.secondary", mb: 5, lineHeight: 1.8 }}
            >
              Our mission is to bring you cold-pressed coconut oil that is as
              pure as nature intended. No chemicals, no preservatives, just 100%
              natural goodness extracted with care.
            </Typography>

            <Link href="/about-us" passHref>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#1a1a1a",
                  color: "#fff",
                  px: 4,
                  py: 1.5,
                  borderRadius: "30px",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": { bgcolor: "#333" },
                }}
              >
                Read Our Full Timeline
              </Button>
            </Link>
            <Link href="/contact" passHref>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#1a1a1a",
                  color: "#fff",
                  px: 4,
                  py: 1.5,
                  borderRadius: "30px",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": { bgcolor: "#333" },
                }}
              >
                Get in Touch
              </Button>
            </Link>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FarmStory;
