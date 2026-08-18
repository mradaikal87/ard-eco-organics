import React from "react";
import { Box, Typography, Container, Divider } from "@mui/material";
import Link from "next/link";

const FooterBottom = ({ socials }) => {
  const currentYear = new Date().getFullYear();

  return (
    <Box sx={{ bgcolor: "#fbfbfb", pb: 4 }}>
      <Container maxWidth="xl">
        <Divider sx={{ mb: 4 }} />
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", fontWeight: 500 }}
          >
            © {currentYear} ARD Eco Organics. All Rights Reserved.
          </Typography>

          <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
            <Link
              href="/privacy-policy"
              style={{ textDecoration: "none", color: "#666" }}
            >
              <Typography
                variant="caption"
                sx={{ "&:hover": { color: "#1a1a1a" } }}
              >
                Privacy Policy
              </Typography>
            </Link>
            <Link
              href="/terms-of-service"
              style={{ textDecoration: "none", color: "#666" }}
            >
              <Typography
                variant="caption"
                sx={{ "&:hover": { color: "#1a1a1a" } }}
              >
                Terms of Service
              </Typography>
            </Link>
            <Link
              href="/cookie-policy"
              style={{ textDecoration: "none", color: "#666" }}
            >
              <Typography
                variant="caption"
                sx={{ "&:hover": { color: "#1a1a1a" } }}
              >
                Cookie Policy
              </Typography>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default FooterBottom;
