import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import Image from 'next/image';

const OrderSummary = ({ cartItems, subtotal, shippingCost }) => {
  const total = subtotal + shippingCost;

  return (
    <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', bgcolor: '#fbfbfb', border: '1px solid #eee', position: 'sticky', top: 100 }}>
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Your Order</Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4, maxHeight: 300, overflowY: 'auto', pr: 1 }}>
        {cartItems?.map((item, idx) => (
          <Box key={idx} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ position: 'relative', width: 60, height: 60, bgcolor: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #eee' }}>
              <Image src={item.featuredImage || item.image || '/images/product/coconut-oil-500ml.png'} alt={item.title} layout="fill" objectFit="contain" />
              <Box sx={{ position: 'absolute', top: -5, right: -5, bgcolor: '#1a1a1a', color: '#fff', width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800 }}>
                {item.quantity}
              </Box>
            </Box>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#1a1a1a', lineHeight: 1.2 }}>{item.title}</Typography>
            </Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>₹{item.price * item.quantity}</Typography>
          </Box>
        ))}
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography sx={{ color: 'text.secondary' }}>Subtotal</Typography>
        <Typography sx={{ fontWeight: 600 }}>₹{subtotal}</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography sx={{ color: 'text.secondary' }}>Delivery</Typography>
        <Typography sx={{ fontWeight: 600 }}>{shippingCost === 0 ? 'Free' : `₹${shippingCost}`}</Typography>
      </Box>
      
      <Divider sx={{ mb: 3 }} />
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>Total</Typography>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#fab700' }}>₹{total}</Typography>
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 4, opacity: 0.7, justifyContent: 'center' }}>
        <Typography variant="caption" sx={{ fontWeight: 600 }}>🔒 Secure SSL Checkout</Typography>
      </Box>
    </Paper>
  );
};

export default OrderSummary;
