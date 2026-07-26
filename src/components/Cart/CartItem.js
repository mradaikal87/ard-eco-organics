import React from 'react';
import { Box, Typography, IconButton, Paper } from '@mui/material';
import Image from 'next/image';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useDispatch } from 'react-redux';
import { addToCart, removeSingleItem, removeFromCart } from '../../../redux/slice/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(addToCart(item));
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      dispatch(removeSingleItem({ title: item.title }));
    } else {
      dispatch(removeFromCart({ title: item.title }));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart({ title: item.title }));
  };

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        display: 'flex', 
        flexWrap: { xs: 'wrap', sm: 'nowrap' },
        alignItems: 'center', 
        p: { xs: 2, sm: 3 }, 
        mb: 2, 
        borderRadius: '24px',
        border: '1px solid #eee',
        transition: 'transform 0.3s, box-shadow 0.3s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
        }
      }}
    >
      <Box sx={{ width: { xs: 80, sm: 100 }, height: { xs: 80, sm: 100 }, borderRadius: '16px', overflow: 'hidden', mr: { xs: 2, sm: 3 }, bgcolor: '#fbfbfb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Image src={item.featuredImage || item.image || '/images/product/coconut-oil-500ml.png'} alt={item.title} width={80} height={80} style={{ objectFit: 'contain' }} />
      </Box>
      
      <Box sx={{ flexGrow: 1, minWidth: { xs: 'calc(100% - 100px)', sm: 'auto' }, mb: { xs: 2, sm: 0 } }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a', fontSize: { xs: '1rem', sm: '1.25rem' }, lineHeight: 1.2, mb: 0.5 }}>{item.title}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>{item.category || 'Organic Product'}</Typography>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#fab700' }}>₹{item.price}</Typography>
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, width: { xs: '100%', sm: 'auto' }, justifyContent: { xs: 'space-between', sm: 'flex-start' }, mt: { xs: 1, sm: 0 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #eee', borderRadius: '50px', p: 0.5 }}>
          <IconButton size="small" onClick={handleDecrease}><RemoveIcon fontSize="small" /></IconButton>
          <Typography sx={{ px: 2, fontWeight: 700 }}>{item.quantity}</Typography>
          <IconButton size="small" onClick={handleIncrease}><AddIcon fontSize="small" /></IconButton>
        </Box>
        <IconButton onClick={handleRemove} sx={{ color: '#ff4d4f', bgcolor: 'rgba(255, 77, 79, 0.1)', '&:hover': { bgcolor: 'rgba(255, 77, 79, 0.2)' } }}>
          <DeleteOutlineIcon />
        </IconButton>
      </Box>
    </Paper>
  );
};

export default CartItem;
