import React from 'react';
import { Box, Typography, Grid, Paper, Button } from '@mui/material';
import Link from 'next/link';

const MegaMenu = ({ categories, onClose }) => {
  if (!categories || categories.length === 0) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        bgcolor: '#fff',
        borderTop: '1px solid #eee',
        boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
        zIndex: 100,
        p: 4,
        display: 'block'
      }}
      onMouseLeave={onClose}
    >
      <Grid container spacing={4} justifyContent="center">
        {categories.map((cat, idx) => (
          <Grid item xs={3} key={idx}>
            <Link href={cat.link || '#'} passHref style={{ textDecoration: 'none' }} onClick={onClose}>
              <Box 
                sx={{ 
                  p: 2, 
                  borderRadius: '16px', 
                  transition: 'all 0.3s',
                  '&:hover': { bgcolor: '#fbfbfb', transform: 'translateY(-5px)' }
                }}
              >
                <Box 
                  sx={{ 
                    height: 120, 
                    mb: 2, 
                    borderRadius: '12px', 
                    bgcolor: '#f5f5f5',
                    overflow: 'hidden',
                    position: 'relative'
                  }} 
                >
                  <img 
                    src={cat.image || '/images/product/ard-coco-oil.png'} 
                    alt={cat.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.onerror = null; e.target.src = '/images/product/ard-coco-oil.png'; }}
                  />
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 1 }}>
                  {cat.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.4, mb: 2 }}>
                  {cat.desc}
                </Typography>
                <Button variant="text" sx={{ color: '#fab700', fontWeight: 600, p: 0, textTransform: 'none' }}>
                  Shop Now →
                </Button>
              </Box>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default MegaMenu;
