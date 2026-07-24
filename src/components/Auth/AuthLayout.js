import React, { useEffect } from 'react';
import { Box, Container, Grid, IconButton } from '@mui/material';
import Link from 'next/link';
import CloseIcon from '@mui/icons-material/Close';
import AuthIllustration from './AuthIllustration';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AuthLayout = ({ children, hideClose = false }) => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#fbfbfb', py: { xs: 4, md: 8 } }}>
      <Container maxWidth="xl">
        <Box 
          sx={{ 
            bgcolor: '#fff', 
            borderRadius: { xs: '32px', md: '48px' },
            boxShadow: '0 20px 60px rgba(0,0,0,0.05)',
            overflow: 'hidden',
            position: 'relative',
            minHeight: '80vh',
            display: 'flex'
          }}
        >
          {/* Close Button */}
          {!hideClose && (
            <Link href="/" passHref>
              <IconButton 
                sx={{ 
                  position: 'absolute', 
                  top: 24, 
                  right: 24, 
                  zIndex: 10,
                  bgcolor: '#f5f5f5',
                  '&:hover': { bgcolor: '#eee' }
                }}
              >
                <CloseIcon />
              </IconButton>
            </Link>
          )}

          <Grid container sx={{ flexGrow: 1 }}>
            {/* Left Side: Illustration (Hidden on mobile) */}
            <Grid item xs={12} lg={5} sx={{ display: { xs: 'none', lg: 'block' }, p: 2 }}>
              <Box data-aos="fade-right" sx={{ height: '100%' }}>
                <AuthIllustration />
              </Box>
            </Grid>

            {/* Right Side: Form Content */}
            <Grid item xs={12} lg={7} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Box 
                data-aos="fade-left"
                sx={{ 
                  width: '100%', 
                  maxWidth: '500px', 
                  px: { xs: 4, md: 8 },
                  py: { xs: 8, md: 10 }
                }}
              >
                {children}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AuthLayout;
