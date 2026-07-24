import React from 'react';
import { Box, Typography, Container, Paper } from '@mui/material';

const trustItems = [
  { icon: '🚚', title: 'Fast Delivery', desc: 'Across India' },
  { icon: '🌱', title: 'Organic Farming', desc: '100% Chemical Free' },
  { icon: '💳', title: 'Secure Payments', desc: 'Safe & Encrypted' },
  { icon: '🔄', title: 'Easy Returns', desc: 'No Questions Asked' },
  { icon: '❤️', title: 'Trusted Customers', desc: 'Over 2,500 Families' },
];

const TrustStrip = () => {
  return (
    <Box sx={{ py: 6, bgcolor: '#f9f9f9', position: 'relative', zIndex: 10, mt: { xs: 0, md: '-50px' } }}>
      <Container maxWidth="xl">
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            flexWrap: 'wrap', 
            gap: 2,
            bgcolor: '#fff',
            p: { xs: 2, md: 4 },
            borderRadius: '24px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.05)'
          }}
        >
          {trustItems.map((item, index) => (
            <Box 
              key={index} 
              data-aos="fade-up" 
              data-aos-delay={index * 100}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                flex: '1 1 auto',
                minWidth: '200px',
                p: 2,
                borderRadius: '16px',
                transition: 'transform 0.3s, background-color 0.3s',
                '&:hover': {
                  bgcolor: '#f5f5f5',
                  transform: 'translateY(-5px)',
                }
              }}
            >
              <Box 
                sx={{ 
                  fontSize: '2.5rem', 
                  bgcolor: 'rgba(250, 183, 0, 0.1)', 
                  width: '60px', 
                  height: '60px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  borderRadius: '50%' 
                }}
              >
                {item.icon}
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default TrustStrip;
