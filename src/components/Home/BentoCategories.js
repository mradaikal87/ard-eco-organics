import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';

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
          backgroundImage: `url('${cat.image || '/images/product/ard-coco-oil.png'}')`,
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

const BentoCategories = ({ activeCategories = [] }) => {
  if (activeCategories.length === 0) return null;

  return (
    <Box sx={{ py: 10, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 6, textAlign: 'center', fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          Explore Our Collection
        </Typography>
        
        <Grid container spacing={3}>
          {/* Case 1: Only 1 item */}
          {activeCategories.length === 1 && (
            <Grid item xs={12} md={12} data-aos="zoom-in">
              <CategoryCard cat={activeCategories[0]} height={{ xs: '240px', md: '504px' }} />
            </Grid>
          )}

          {/* Case 2: Exactly 2 items */}
          {activeCategories.length === 2 && activeCategories.map((cat, idx) => (
            <Grid item xs={12} md={6} key={cat.title} data-aos="zoom-in" data-aos-delay={idx * 100}>
              <CategoryCard cat={cat} height={{ xs: '240px', md: '400px' }} />
            </Grid>
          ))}

          {/* Case 3: 3 or more items (The Bento Layout) */}
          {activeCategories.length >= 3 && (
            <>
              {/* Left Large Card */}
              <Grid item xs={12} md={8} data-aos="zoom-in">
                <CategoryCard cat={activeCategories[0]} height={{ xs: '240px', md: '504px' }} />
              </Grid>

              {/* Right Stacked Cards */}
              <Grid item xs={12} md={4}>
                <Grid container spacing={3}>
                  <Grid item xs={12} data-aos="zoom-in" data-aos-delay="100">
                    <CategoryCard cat={activeCategories[1]} height="240px" />
                  </Grid>
                  <Grid item xs={12} data-aos="zoom-in" data-aos-delay="200">
                    <CategoryCard cat={activeCategories[2]} height="240px" />
                  </Grid>
                </Grid>
              </Grid>

              {/* Any remaining items below (Row 2, Row 3...) */}
              {activeCategories.slice(3).map((cat, idx) => {
                // If there's an odd number of remaining items, the last one takes full width
                const isLastAndOdd = activeCategories.length % 2 === 0 && idx === activeCategories.length - 4;
                const mdSize = isLastAndOdd ? 12 : 6;
                
                return (
                  <Grid item xs={12} md={mdSize} key={cat.title} data-aos="zoom-in" data-aos-delay={300 + (idx * 100)}>
                    <CategoryCard cat={cat} height="240px" />
                  </Grid>
                );
              })}
            </>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default BentoCategories;
