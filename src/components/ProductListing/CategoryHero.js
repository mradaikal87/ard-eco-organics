import React from 'react';
import { Box, Typography, Container, Breadcrumbs } from '@mui/material';
import Link from 'next/link';

const CategoryHero = ({ data }) => {
  return (
    <Box
      sx={{
        pt: 15,
        pb: 10,
        bgcolor: '#f5faeb', // natural green tint
        backgroundImage: `linear-gradient(to right, rgba(245,250,235,0.95), rgba(245,250,235,0.8)), url("${data.backgroundImage}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
      }}
    >
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4 }} data-aos="fade-down">
          <Link href="/" style={{ color: '#666', textDecoration: 'none' }}>Home</Link>
          <Typography color="text.primary" sx={{ fontWeight: 600 }}>Products</Typography>
        </Breadcrumbs>
        
        <Box sx={{ maxWidth: '800px' }} data-aos="fade-up">
          <Typography variant="h1" sx={{ fontWeight: 800, mb: 3, fontFamily: '"Outfit", sans-serif', color: '#1a1a1a', fontSize: { xs: '3rem', md: '4.5rem' } }}>
            {data.heading}
          </Typography>
          <Typography variant="h6" sx={{ color: '#555', fontWeight: 400, lineHeight: 1.6, fontSize: '1.2rem' }}>
            {data.subheading}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default CategoryHero;
