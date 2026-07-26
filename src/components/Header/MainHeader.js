import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  IconButton,
  Badge,
  Button,
} from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import MegaMenu from "./MegaMenu";

const MainHeader = ({
  menu,
  megaMenuData,
  itemCount,
  session,
  handleOpenCart,
  onOpenMobileMenu,
}) => {
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const logo = "/header/company_logo.png";

  return (
    <Box
      sx={{
        bgcolor: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #eee",
        position: "relative",
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2, lg: 3 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            height: 80,
            width: "100%",
          }}
        >
          {/* Left: Mobile Menu */}
          <Box
            sx={{
              display: { xs: "flex", lg: "none" },
              flex: 1,
              justifyContent: "flex-start",
            }}
          >
            <IconButton
              onClick={onOpenMobileMenu}
              sx={{ p: { xs: 0.5, sm: 1 } }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          {/* Center: Logo (Mobile) / Left: Logo (Desktop) */}
          <Box
            sx={{
              display: "flex",
              flex: { xs: "0 0 auto", lg: 1 },
              justifyContent: { xs: "center", lg: "flex-start" },
            }}
          >
            <Link
              href="/"
              passHref
              style={{ display: "flex", alignItems: "center" }}
            >
              <Image
                src={logo}
                alt="ARD Eco Organics"
                width={120}
                height={60}
                style={{ objectFit: "contain" }}
              />
            </Link>
          </Box>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: "none", lg: "flex" },
              flex: 2,
              justifyContent: "center",
              gap: 4,
              height: "100%",
              alignItems: "center",
            }}
          >
            {menu?.map((item, idx) =>
              item.title === "Shop" ? (
                <Box
                  key={idx}
                  onMouseEnter={() => setShowMegaMenu(true)}
                  sx={{
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      color: "#1a1a1a",
                      "&:hover": { color: "#fab700" },
                    }}
                  >
                    {item.title} ▾
                  </Typography>
                </Box>
              ) : (
                <Link
                  href={item.link || "#"}
                  key={idx}
                  passHref
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      color: "#1a1a1a",
                      "&:hover": { color: "#fab700" },
                    }}
                  >
                    {item.title}
                  </Typography>
                </Link>
              )
            )}
          </Box>

          {/* Right Icons */}
          <Box
            sx={{
              display: "flex",
              flex: 1,
              justifyContent: "flex-end",
              gap: { xs: 0, sm: 1 },
              alignItems: "center",
            }}
          >
            <IconButton sx={{ color: "#1a1a1a", p: { xs: 0.5, sm: 1 } }}>
              <SearchIcon />
            </IconButton>

            <IconButton
              component={Link}
              href={session ? "/profile" : "/login"}
              sx={{ color: "#1a1a1a", p: { xs: 0.5, sm: 1 } }}
            >
              <PersonOutlineIcon />
            </IconButton>

            <IconButton
              onClick={handleOpenCart}
              sx={{ color: "#1a1a1a", p: { xs: 0.5, sm: 1 } }}
            >
              <Badge
                badgeContent={itemCount}
                sx={{
                  "& .MuiBadge-badge": {
                    bgcolor: "#fab700",
                    color: "#1a1a1a",
                    fontWeight: 800,
                    top: "28%",
                    right: "64%",
                  },
                }}
              >
                <Image
                  src="/images/cart.png"
                  alt="Cart"
                  width={60}
                  height={40}
                />
              </Badge>
            </IconButton>
          </Box>
        </Box>
      </Container>

      {/* Mega Menu Overlay */}
      {showMegaMenu && (
        <Box
          onMouseLeave={() => setShowMegaMenu(false)}
          sx={{ display: { xs: "none", lg: "block" } }}
        >
          <MegaMenu
            categories={megaMenuData}
            onClose={() => setShowMegaMenu(false)}
          />
        </Box>
      )}
    </Box>
  );
};

export default MainHeader;
