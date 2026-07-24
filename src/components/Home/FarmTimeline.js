import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const stages = [
  { step: '1', title: 'Seed Selection', desc: 'Finest organic coconuts chosen.' },
  { step: '2', title: 'Cultivation', desc: 'Grown without chemicals.' },
  { step: '3', title: 'Harvest', desc: 'Handpicked at perfect maturity.' },
  { step: '4', title: 'Sun Drying', desc: 'Naturally dried copra.' },
  { step: '5', title: 'Wood Churning', desc: 'Cold pressed traditionally.' },
  { step: '6', title: 'Filtering', desc: 'Natural cotton filtering.' },
  { step: '7', title: 'Delivery', desc: 'Fresh to your doorstep.' },
];

const FarmTimeline = () => {
  return (
    <Box sx={{ py: 12, bgcolor: '#fff', overflow: 'hidden' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" align="center" sx={{ fontWeight: 800, mb: 10, fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          The Journey of Purity
        </Typography>

        <Box 
          sx={{ 
            display: 'flex', 
            position: 'relative',
            pb: 4,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            '&::-webkit-scrollbar': { height: '8px' },
            '&::-webkit-scrollbar-thumb': { bgcolor: '#fab700', borderRadius: '4px' },
          }}
        >
          {/* Horizontal Line */}
          <Box sx={{ position: 'absolute', top: '24px', left: 0, right: 0, height: '4px', bgcolor: '#f0f0f0', zIndex: 0 }} />

          {stages.map((stage, idx) => (
            <Box 
              key={idx} 
              sx={{ 
                minWidth: { xs: '250px', md: '300px' }, 
                flex: '0 0 auto',
                px: 3,
                position: 'relative',
                zIndex: 1,
                scrollSnapAlign: 'start'
              }}
              data-aos="fade-up" 
              data-aos-delay={idx * 100}
            >
              <Box 
                sx={{ 
                  width: '52px', 
                  height: '52px', 
                  borderRadius: '50%', 
                  bgcolor: '#fab700', 
                  color: '#fff', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  mb: 3,
                  boxShadow: '0 0 0 8px #fff, 0 4px 10px rgba(0,0,0,0.1)'
                }}
              >
                {stage.step}
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{stage.title}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>{stage.desc}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FarmTimeline;
