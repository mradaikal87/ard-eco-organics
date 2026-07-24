import React from 'react';
import { Box, Fab } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const FloatingContactButtons = ({ phone }) => {
  const cleanPhone = phone?.replace(/[^0-9+]/g, '') || '';
  
  return (
    <Box 
      sx={{ 
        position: 'fixed', 
        bottom: 24, 
        right: 24, 
        zIndex: 1000,
        display: { xs: 'flex', md: 'none' }, // Only show on mobile as requested
        flexDirection: 'column',
        gap: 2
      }}
    >
      <Fab 
        color="primary" 
        aria-label="whatsapp" 
        href={`https://wa.me/${cleanPhone.replace('+', '')}`}
        target="_blank"
        sx={{ bgcolor: '#25D366', color: '#fff', '&:hover': { bgcolor: '#1ebe57' } }}
      >
        <WhatsAppIcon />
      </Fab>
      <Fab 
        color="secondary" 
        aria-label="call" 
        href={`tel:${cleanPhone}`}
        sx={{ bgcolor: '#fab700', color: '#1a1a1a', '&:hover': { bgcolor: '#e5a700' } }}
      >
        <PhoneIcon />
      </Fab>
    </Box>
  );
};

export default FloatingContactButtons;
