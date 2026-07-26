import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../../redux/slice/cartSlice';
import { useRouter } from 'next/router';

const StickyMobilePurchaseBar = ({ product }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleBuyNow = () => {
    dispatch(addToCart({
      id: product.slug,
      title: product.title,
      price: Number(product.price),
      featuredImage: product.featuredImage || '/images/product/default.png',
      quantity: 1,
    }));
    router.push('/checkout');
  };

  return (
    <Paper 
      elevation={10}
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        p: 2,
        display: { xs: 'flex', lg: 'none' },
        alignItems: 'center',
        justifyContent: 'space-between',
        bgcolor: '#fff',
        borderTop: '1px solid #eee',
      }}
    >
      <Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>Total Price</Typography>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>₹{product.price}</Typography>
          {product.mrp && (
            <Typography sx={{ textDecoration: 'line-through', color: 'text.secondary', fontSize: '0.9rem', mb: 0.25 }}>₹{product.mrp}</Typography>
          )}
        </Box>
      </Box>
      <Button 
        variant="contained" 
        onClick={handleBuyNow}
        sx={{ 
          bgcolor: '#fab700', 
          color: '#fff', 
          py: 1.5,
          px: 4,
          borderRadius: '50px',
          fontWeight: 800,
          textTransform: 'none',
          boxShadow: '0 8px 20px rgba(250, 183, 0, 0.3)',
          '&:hover': { bgcolor: '#e5a500' }
        }}
      >
        Buy Now
      </Button>
    </Paper>
  );
};

export default StickyMobilePurchaseBar;
