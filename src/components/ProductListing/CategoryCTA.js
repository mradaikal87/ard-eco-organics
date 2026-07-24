import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import Link from 'next/link';

const CategoryCTA = ({ data }) => {
  return (
    <Box sx={{ py: 10, px: 2, bgcolor: '#fff' }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 5, md: 8 },
            borderRadius: '32px',
            bgcolor: '#1a1a1a', 
            color: '#fff',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
          data-aos="zoom-in"
        >
          {/* Subtle decoration */}
          <Box sx={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, bgcolor: 'rgba(250, 183, 0, 0.1)', borderRadius: '50%' }} />
          
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, fontFamily: '"Outfit", sans-serif' }}>
              {data.heading}
            </Typography>
            <Typography variant="h6" sx={{ color: '#ccc', mb: 5, fontWeight: 400, maxWidth: '600px', mx: 'auto' }}>
              {data.subheading}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={data.link1} passHref>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: '#fab700',
                    color: '#1a1a1a',
                    px: 4, py: 1.5,
                    borderRadius: '30px',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': { bgcolor: '#e5a700' }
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
                    borderColor: '#fff',
                    color: '#fff',
                    px: 4, py: 1.5,
                    borderRadius: '30px',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', borderColor: '#fab700', color: '#fab700' }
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

export default CategoryCTA;
