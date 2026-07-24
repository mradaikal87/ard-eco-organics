import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';

const AboutHero = ({ data }) => {
  return (
    <Box
      sx={{
        position: 'relative',
        height: '80vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        background: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url("${data.backgroundImage}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, color: '#fff', textAlign: 'center' }}>
        <Box data-aos="fade-up" data-aos-duration="1200">
          <Typography
            variant="overline"
            sx={{ letterSpacing: '3px', fontWeight: 600, color: '#fab700', mb: 2, display: 'block' }}
          >
            ARD ECO ORGANICS
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '4.5rem' },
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
              fontSize: { xs: '1.1rem', md: '1.4rem' },
              mb: 5,
              opacity: 0.9,
              maxWidth: '800px',
              mx: 'auto'
            }}
          >
            {data.subheading}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }} data-aos="fade-up" data-aos-delay="400">
            <Link href={data.buttonLink} passHref>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#fab700',
                  color: '#1a1a1a',
                  px: 4, py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: '30px',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#e5a700' }
                }}
              >
                {data.buttonText}
              </Button>
            </Link>
            <Link href={data.contactLink} passHref>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  color: '#fff',
                  borderColor: '#fff',
                  px: 4, py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: '30px',
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', borderColor: '#fab700', color: '#fab700' }
                }}
              >
                {data.contactText}
              </Button>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutHero;
