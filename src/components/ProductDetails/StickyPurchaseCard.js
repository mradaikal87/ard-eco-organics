import React, { useState } from 'react';
import { Box, Typography, Button, Divider, IconButton } from '@mui/material';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../../redux/slice/cartSlice';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import { useRouter } from 'next/router';

const StickyPurchaseCard = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleDecrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));
  const handleIncrease = () => setQuantity((q) => q + 1);

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.slug, // using slug as ID for simplicity
      title: product.title,
      price: Number(product.price),
      featuredImage: product.featuredImage || '/images/product/default.png',
      quantity,
    }));
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  return (
    <Box sx={{ 
      position: 'sticky', 
      top: 100, 
      bgcolor: '#fff', 
      borderRadius: '24px', 
      p: { xs: 3, lg: 4 },
      border: '1px solid #eee',
      boxShadow: '0 20px 40px rgba(0,0,0,0.04)'
    }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, mb: 1 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif' }}>
          ₹{product.price}
        </Typography>
        {product.mrp && (
          <Typography sx={{ textDecoration: 'line-through', color: 'text.secondary', fontSize: '1.2rem', fontWeight: 600, mb: 0.5 }}>
            ₹{product.mrp}
          </Typography>
        )}
      </Box>
      
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        Inclusive of all taxes. Free shipping on orders over ₹500.
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Quantity</Typography>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          border: '1px solid #ddd', 
          borderRadius: '50px',
          bgcolor: '#fafafa'
        }}>
          <IconButton onClick={handleDecrease} size="small" sx={{ p: 1 }}>
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Typography sx={{ width: 40, textAlign: 'center', fontWeight: 600 }}>
            {quantity}
          </Typography>
          <IconButton onClick={handleIncrease} size="small" sx={{ p: 1 }}>
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
        <Button 
          variant="contained" 
          fullWidth 
          onClick={handleAddToCart}
          sx={{ 
            bgcolor: '#1a1a1a', 
            color: '#fff', 
            py: 1.5, 
            borderRadius: '50px',
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { bgcolor: '#333' }
          }}
        >
          Add to Cart
        </Button>
        <Button 
          variant="contained" 
          fullWidth 
          onClick={handleBuyNow}
          sx={{ 
            bgcolor: '#fab700', 
            color: '#fff', 
            py: 1.5, 
            borderRadius: '50px',
            fontWeight: 700,
            textTransform: 'none',
            boxShadow: '0 8px 20px rgba(250, 183, 0, 0.3)',
            '&:hover': { bgcolor: '#e5a500' }
          }}
        >
          Buy Now
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: 'rgba(250, 183, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LocalShippingOutlinedIcon sx={{ color: '#fab700' }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>Fast Delivery</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>Estimated 2-4 business days.</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: 'rgba(250, 183, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SecurityOutlinedIcon sx={{ color: '#fab700' }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>Secure Checkout</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>SSL Encrypted Payment Gateways.</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default StickyPurchaseCard;
