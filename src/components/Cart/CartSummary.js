import React from 'react';
import { Box, Typography, Button, Paper, Divider } from '@mui/material';
import Link from 'next/link';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import SecurityIcon from '@mui/icons-material/Security';

const CartSummary = ({ subtotal, shippingCost }) => {
  const total = subtotal + shippingCost;

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        p: 4, 
        borderRadius: '24px', 
        bgcolor: '#fbfbfb',
        border: '1px solid #eee',
        position: 'sticky',
        top: 100
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Order Summary</Typography>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography sx={{ color: 'text.secondary' }}>Subtotal</Typography>
        <Typography sx={{ fontWeight: 600 }}>₹{subtotal}</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography sx={{ color: 'text.secondary' }}>Delivery</Typography>
        <Typography sx={{ fontWeight: 600 }}>{shippingCost === 0 ? 'Free' : `₹${shippingCost}`}</Typography>
      </Box>
      
      <Divider sx={{ mb: 3 }} />
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Total</Typography>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#fab700' }}>₹{total}</Typography>
      </Box>

      <Link href="/checkout" passHref>
        <Button 
          fullWidth 
          variant="contained" 
          sx={{ 
            bgcolor: '#fab700', 
            color: '#1a1a1a', 
            borderRadius: '50px', 
            py: 1.5,
            fontWeight: 800,
            fontSize: '1.1rem',
            textTransform: 'none',
            '&:hover': { bgcolor: '#e5a700' }
          }}
        >
          Secure Checkout
        </Button>
      </Link>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mt: 3, opacity: 0.5, color: 'text.secondary' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><CreditCardIcon fontSize="small" /> <Typography variant="caption" sx={{fontWeight: 700}}>Card</Typography></Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><AccountBalanceIcon fontSize="small" /> <Typography variant="caption" sx={{fontWeight: 700}}>UPI</Typography></Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><SecurityIcon fontSize="small" /> <Typography variant="caption" sx={{fontWeight: 700}}>Secure</Typography></Box>
      </Box>
    </Paper>
  );
};

export default CartSummary;
