import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

const VideoBanner = () => {
  return (
    <Box 
      sx={{ 
        position: 'relative', 
        width: '100%', 
        height: '70vh', 
        bgcolor: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Video Placeholder */}
      <Box 
        sx={{ 
          position: 'absolute', 
          inset: 0, 
          backgroundImage: 'url("/images/farm-video-placeholder.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          opacity: 0.6
        }} 
      />

      <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', color: '#fff' }} data-aos="zoom-in">
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, fontFamily: '"Outfit", sans-serif' }}>
          See How We Make It
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, fontWeight: 400, opacity: 0.9, maxWidth: '600px', mx: 'auto' }}>
          From our farm to your kitchen, experience the traditional extraction process of our pure coconut oil.
        </Typography>
        <Button
          variant="contained"
          startIcon={<PlayCircleOutlineIcon sx={{ fontSize: '2rem !important' }} />}
          sx={{
            bgcolor: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            color: '#fff',
            px: 4, py: 1.5,
            borderRadius: '30px',
            fontWeight: 600,
            fontSize: '1.1rem',
            textTransform: 'none',
            border: '1px solid rgba(255,255,255,0.5)',
            '&:hover': {
              bgcolor: '#fab700',
              color: '#000',
              border: '1px solid #fab700',
            }
          }}
        >
          Watch Our Story
        </Button>
      </Box>
    </Box>
  );
};

export default VideoBanner;
