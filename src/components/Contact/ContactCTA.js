import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import Link from 'next/link';

const ContactCTA = ({ data }) => {
  return (
    <Box sx={{ py: 10, px: 2, bgcolor: '#fff' }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 5, md: 8 },
            borderRadius: '32px',
            bgcolor: '#e9f5ed',
            color: '#1a1a1a',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            backgroundImage: 'radial-gradient(#4caf50 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          data-aos="zoom-in"
        >
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h2" sx={{ fontWeight: 800, mb: 4, fontFamily: '"Outfit", sans-serif' }}>
              {data?.heading}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={data?.link1 || '/products'} passHref>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: '#1a1a1a', color: '#fff', px: 4, py: 1.5,
                    borderRadius: '30px', fontWeight: 600, textTransform: 'none',
                    '&:hover': { bgcolor: '#333' }
                  }}
                >
                  {data?.button1 || 'Shop Now'}
                </Button>
              </Link>
              <Link href={data?.link2 || 'tel:'} passHref>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: '#1a1a1a', color: '#1a1a1a', px: 4, py: 1.5,
                    borderRadius: '30px', fontWeight: 600, textTransform: 'none',
                    '&:hover': { bgcolor: '#1a1a1a', color: '#fff' }
                  }}
                >
                  {data?.button2 || 'Call Now'}
                </Button>
              </Link>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default ContactCTA;
