import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { title: 'Cold Pressed Oil', image: '/images/Category-slider/cocoOil.webp', size: 8 },
  { title: 'Virgin Coconut Oil', image: '/images/Category-slider/coconut.jpg', size: 4 },
  { title: 'Fresh Coconut', image: '/images/banner/coconut-banner.png', size: 4 },
  { title: 'Cocopeat', image: '/images/Category-slider/cooopeat.jpg', size: 4 },
  { title: 'Vermi Compost', image: '/images/Category-slider/veri-banner.png', size: 4 },
];

const BentoCategories = () => {
  return (
    <Box sx={{ py: 10, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 6, textAlign: 'center', fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          Explore Our Collection
        </Typography>
        
        <Grid container spacing={3}>
          {categories.map((cat, index) => (
            <Grid item xs={12} md={cat.size} key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
              <Link href={`/products?category=${encodeURIComponent(cat.title)}`} passHref>
                <Paper
                  sx={{
                    position: 'relative',
                    height: cat.size === 8 ? '500px' : '240px',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    '&:hover': {
                      '& .overlay': { opacity: 0.6 },
                      '& .title': { transform: 'scale(1.05)' },
                      '& .img': { transform: 'scale(1.05)' }
                    }
                  }}
                >
                  <Box
                    className="img"
                    sx={{
                      position: 'absolute', inset: 0,
                      background: '#f0f0f0', // Placeholder
                      transition: 'transform 0.5s ease',
                      backgroundImage: `url(${cat.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  />
                  <Box
                    className="overlay"
                    sx={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                      opacity: 0.8,
                      transition: 'opacity 0.3s ease'
                    }}
                  />
                  <Box sx={{ position: 'absolute', bottom: 30, left: 30 }}>
                    <Typography className="title" variant="h4" sx={{ color: '#fff', fontWeight: 700, transition: 'transform 0.3s ease' }}>
                      {cat.title}
                    </Typography>
                  </Box>
                </Paper>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BentoCategories;
