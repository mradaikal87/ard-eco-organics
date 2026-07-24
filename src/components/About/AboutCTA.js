import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import Link from 'next/link';

const AboutCTA = ({ data }) => {
  return (
    <Box sx={{ py: 10, px: 2, bgcolor: '#fff' }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 8 },
            borderRadius: '32px',
            bgcolor: '#e9f5ed', // Soft organic green texture
            textAlign: 'center',
            backgroundImage: 'radial-gradient(#4caf50 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            position: 'relative',
            overflow: 'hidden'
          }}
          data-aos="zoom-in"
        >
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, fontFamily: '"Outfit", sans-serif', color: '#1a1a1a' }}>
              {data.heading}
            </Typography>
            <Typography variant="h6" sx={{ color: '#444', mb: 5, fontWeight: 400, maxWidth: '600px', mx: 'auto' }}>
              {data.subheading}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={data.link1} passHref>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: '#1a1a1a',
                    color: '#fff',
                    px: 4, py: 1.5,
                    borderRadius: '30px',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': { bgcolor: '#333' }
                  }}
                >
                  {data.button1}
                </Button>
              </Link>
              <Link href={data.link2} passHref>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: '#1a1a1a',
                    color: '#1a1a1a',
                    px: 4, py: 1.5,
                    borderRadius: '30px',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': { bgcolor: '#1a1a1a', color: '#fff' }
                  }}
                >
                  {data.button2}
                </Button>
              </Link>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default AboutCTA;
