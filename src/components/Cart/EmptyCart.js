import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import Link from 'next/link';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

const EmptyCart = () => {
  return (
    <Box sx={{ textAlign: 'center', py: 10 }}>
      <Box 
        sx={{ 
          width: 120, 
          height: 120, 
          bgcolor: 'rgba(250, 183, 0, 0.1)', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          mx: 'auto',
          mb: 4
        }}
      >
        <ShoppingBagOutlinedIcon sx={{ fontSize: 60, color: '#fab700' }} />
      </Box>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
        Your cart is waiting for something amazing!
      </Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
        Looks like you haven't added anything to your cart yet. Let's fix that!
      </Typography>
      <Link href="/product" passHref>
        <Button 
          variant="contained" 
          sx={{ 
            bgcolor: '#1a1a1a', 
            color: '#fff', 
            borderRadius: '50px', 
            px: 6, 
            py: 1.5,
            fontWeight: 700,
            '&:hover': { bgcolor: '#333' }
          }}
        >
          Explore Products
        </Button>
      </Link>
    </Box>
  );
};

export default EmptyCart;
