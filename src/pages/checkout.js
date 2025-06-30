import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, removeFromCart } from "../../redux/slice/cartSlice";
import { Box, Typography, Button, Divider } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();

  useEffect(() => {
    setMounted(true);
  }, []);

  const getTotal = () =>
    cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  const handleRemove = (title) => {
    dispatch(removeFromCart({ title }));
  };

  const handleCheckout = () => {
    alert("Order placed! (Implement payment/confirmation here)");
   
  };

  if (!mounted) return null; // Prevent hydration mismatch

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>
      {cartItems.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <>
          {cartItems.map((item, idx) => (
            <Box
              key={idx}
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 2,
                p: 2,
                border: "1px solid #eee",
                borderRadius: 2,
                background: "#fff",
              }}
            >
              <Image
                src={item.featuredImage || "/images/no-image.png"}
                alt={item.title}
                width={80}
                height={80}
                style={{ borderRadius: 8, marginRight: 16 }}
              />
              <Box sx={{ flex: 1 }}>
                <Link href={`/product/${item.slug}`}>
                  <Typography variant="h6">{item.title}</Typography>
                </Link>
                <Typography>Quantity: {item.quantity}</Typography>
                <Typography>₹{item.price} <small>EXC. Taxes</small></Typography>
              </Box>
              <DeleteIcon
                sx={{ color: "red", cursor: "pointer", ml: 2 }}
                onClick={() => handleRemove(item.title)}
              />
            </Box>
          ))}
          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
            <Typography variant="h6">Total:</Typography>
            <Typography variant="h6" color="primary">
              ₹{getTotal()}
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            onClick={handleCheckout}
          >
            Place Order
          </Button>
        </>
      )}
    </Box>
  );
}