import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import DeleteIcon from "@mui/icons-material/Delete";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";

import { selectCartItems, removeFromCart, setCart, clearCart } from "../../../redux/slice/cartSlice";

// New Components
import AnnouncementBar from "./AnnouncementBar";
import MainHeader from "./MainHeader";
import MobileMenu from "./MobileMenu";

export default function Header({ data: headerData }) {
  const { data: session } = useSession();
  const cartItems = useSelector(selectCartItems); 
  const itemCount = cartItems?.reduce((total, item) => total + item?.quantity, 0) || 0;
  const dispatch = useDispatch();
  const roueter = useRouter();

  const [openCart, setOpencart] = useState(false);
  const [fixedHeader, setFixedHeader] = useState(false);
  const [anchorElNav, setAnchorElNav] = useState(false);
  const [initialCartFetched, setInitialCartFetched] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleOpenCart = () => {
    roueter.push("/cart");
  };

  const handleCloseNavMenu = () => setAnchorElNav(false);

  useEffect(() => {
    if (session?.user?.email && !initialCartFetched) {
      fetch("/api/cart")
        .then(res => res.json())
        .then(data => {
          if (data.cart) dispatch(setCart(data.cart));
          setInitialCartFetched(true);
        })
        .catch(err => console.error("Error syncing cart:", err));
    }
  }, [session, initialCartFetched, dispatch]);

  useEffect(() => {
    if (session?.user?.email && initialCartFetched && !isLoggingOut) {
      fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart: cartItems || [] }),
      }).catch(err => console.error("Error updating cart:", err));
    }
  }, [cartItems, session, initialCartFetched, isLoggingOut]);

  useEffect(() => {
    setOpencart(false);
  }, [roueter.query.slug]);

  useEffect(() => {
    const handleScroll = () => setFixedHeader(window.scrollY > 50);
    const handleStorageChange = e => {
      if (e.key === "cart") {
        try {
          dispatch(setCart(e.newValue ? JSON.parse(e.newValue) : []));
        } catch (error) {}
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("storage", handleStorageChange);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [dispatch]);

  return (
    <>
      <AnnouncementBar messages={headerData?.announcements} />
      
      <Box sx={{ 
        position: fixedHeader ? 'fixed' : 'relative', 
        top: 0, left: 0, right: 0, 
        zIndex: 1000, 
        boxShadow: fixedHeader ? '0 10px 30px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.3s ease'
      }}>
        <MainHeader 
          menu={headerData?.menu} 
          megaMenuData={headerData?.megaMenu}
          itemCount={itemCount} 
          session={session} 
          handleOpenCart={handleOpenCart} 
          onOpenMobileMenu={() => setAnchorElNav(true)} 
        />
      </Box>

      <MobileMenu 
        open={anchorElNav} 
        onClose={handleCloseNavMenu} 
        menu={headerData?.menu} 
        megaMenuData={headerData?.megaMenu} 
      />

    </>
  );
}
