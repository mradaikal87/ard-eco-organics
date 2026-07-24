import React from 'react';
import { Box, Typography, Button, Container, Breadcrumbs } from '@mui/material';
import Link from 'next/link';

const ContactHero = ({ data }) => {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '60vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        paddingTop: { xs: 12, md: 15 },
        paddingBottom: { xs: 8, md: 10 },
        background: `linear-gradient(to right, rgba(26, 26, 26, 0.8), rgba(26, 26, 26, 0.4)), url("${data.backgroundImage || '/images/contact-bg.png'}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, color: '#fff' }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4, color: 'rgba(255,255,255,0.7)' }} data-aos="fade-down">
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <Typography color="#fff" sx={{ fontWeight: 600 }}>Contact</Typography>
        </Breadcrumbs>

        <Box data-aos="fade-right">
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '3rem', md: '5rem' },
              lineHeight: 1.1,
              mb: 3,
              fontFamily: '"Outfit", "Inter", sans-serif',
            }}
          >
            {data.heading}
          </Typography>
          
          <Typography
            variant="h5"
            sx={{
              fontWeight: 400,
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              mb: 5,
              opacity: 0.9,
              maxWidth: '600px',
            }}
          >
            {data.subheading}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Link href={data.link1 || '/products'} passHref>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#fab700', color: '#1a1a1a', px: 4, py: 1.5,
                  fontSize: '1.1rem', fontWeight: 600, borderRadius: '30px', textTransform: 'none',
                  '&:hover': { bgcolor: '#e5a700' }
                }}
              >
                {data.button1}
              </Button>
            </Link>
            <Link href={data.link2 || 'tel:'} passHref>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  color: '#fff', borderColor: '#fff', px: 4, py: 1.5,
                  fontSize: '1.1rem', fontWeight: 600, borderRadius: '30px', textTransform: 'none',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
                }}
              >
                {data.button2}
              </Button>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactHero;
