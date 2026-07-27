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

const CategoryCard = ({ cat, height }) => (
  <Link href={`/product?category=${encodeURIComponent(cat.title)}`} passHref style={{ display: 'block', height: '100%', textDecoration: 'none' }}>
    <Paper
      sx={{
        position: 'relative',
        height: height,
        borderRadius: '24px',
        overflow: 'hidden',
        cursor: 'pointer',
        width: '100%',
        display: 'block',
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
          backgroundColor: '#f0f0f0',
          transition: 'transform 0.5s ease',
          backgroundImage: `url('${cat.image}')`,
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
);

const BentoCategories = () => {
  return (
    <Box sx={{ py: 10, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 6, textAlign: 'center', fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          Explore Our Collection
        </Typography>
        
        <Grid container spacing={3}>
          {/* Left Large Card */}
          <Grid item xs={12} md={8} data-aos="zoom-in" data-aos-delay="0">
            <CategoryCard cat={categories[0]} height={{ xs: '240px', md: '504px' }} />
          </Grid>
          
          {/* Right Stacked Cards */}
          <Grid item xs={12} md={4}>
            <Grid container spacing={3}>
              <Grid item xs={12} data-aos="zoom-in" data-aos-delay="100">
                <CategoryCard cat={categories[1]} height="240px" />
              </Grid>
              <Grid item xs={12} data-aos="zoom-in" data-aos-delay="200">
                <CategoryCard cat={categories[2]} height="240px" />
              </Grid>
            </Grid>
          </Grid>

          {/* Bottom Row Cards */}
          <Grid item xs={12} md={6} data-aos="zoom-in" data-aos-delay="300">
            <CategoryCard cat={categories[3]} height="240px" />
          </Grid>
          <Grid item xs={12} md={6} data-aos="zoom-in" data-aos-delay="400">
            <CategoryCard cat={categories[4]} height="240px" />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BentoCategories;
