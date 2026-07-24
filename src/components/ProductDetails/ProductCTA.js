import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../../redux/slice/cartSlice';
import { useRouter } from 'next/router';

const ProductCTA = ({ product }) => {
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
    <Box 
      sx={{ 
        py: { xs: 8, md: 12 }, 
        px: { xs: 3, md: 8 },
        bgcolor: '#fab700', 
        borderRadius: '40px',
        textAlign: 'center',
        color: '#fff',
        mt: 8,
        mb: 8,
        position: 'relative',
        overflow: 'hidden'
      }}
      data-aos="zoom-in"
    >
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(250, 183, 0, 0.1), rgba(0,0,0,0.4))' }} />
      
      <Box sx={{ position: 'relative', zIndex: 2 }}>
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, fontFamily: '"Outfit", sans-serif' }}>
          Experience Pure Organic Goodness
        </Typography>
        <Typography variant="body1" sx={{ mb: 6, maxWidth: '600px', mx: 'auto', fontSize: '1.1rem' }}>
          Don't settle for less. Treat yourself and your family to the highest quality, farm-fresh ingredients straight from nature.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button 
            variant="contained" 
            onClick={handleBuyNow}
            sx={{ 
              bgcolor: '#1a1a1a', 
              color: '#fff', 
              py: 2, 
              px: 6,
              borderRadius: '50px',
              fontWeight: 800,
              fontSize: '1.1rem',
              textTransform: 'none',
              '&:hover': { bgcolor: '#333' }
            }}
          >
            Buy Now
          </Button>
          <Button 
            variant="outlined" 
            onClick={() => router.push('/shop')}
            sx={{ 
              borderColor: '#fff', 
              color: '#fff', 
              py: 2, 
              px: 6,
              borderRadius: '50px',
              fontWeight: 700,
              fontSize: '1.1rem',
              textTransform: 'none',
              '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' }
            }}
          >
            Continue Shopping
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductCTA;
