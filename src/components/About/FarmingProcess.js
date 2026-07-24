import React from 'react';
import { Box, Typography, Container, Paper } from '@mui/material';

const FarmingProcess = ({ data }) => {
  return (
    <Box sx={{ py: 12, bgcolor: '#1a1a1a', color: '#fff', overflow: 'hidden' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" align="center" sx={{ fontWeight: 800, mb: 10, fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          {data.heading}
        </Typography>

        <Box 
          sx={{ 
            display: 'flex', 
            position: 'relative',
            pb: 4,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            '&::-webkit-scrollbar': { height: '6px' },
            '&::-webkit-scrollbar-thumb': { bgcolor: '#fab700', borderRadius: '3px' },
          }}
        >
          {/* Connecting Line */}
          <Box sx={{ position: 'absolute', top: '40px', left: 0, right: 0, height: '2px', bgcolor: 'rgba(255,255,255,0.1)', zIndex: 0 }} />

          {data.steps?.map((step, idx) => (
            <Box 
              key={idx} 
              sx={{ 
                minWidth: { xs: '250px', md: '280px' }, 
                flex: '0 0 auto',
                px: 2,
                position: 'relative',
                zIndex: 1,
                scrollSnapAlign: 'start',
                textAlign: 'center'
              }}
              data-aos="fade-up" 
              data-aos-delay={idx * 150}
            >
              <Paper 
                elevation={0}
                sx={{ 
                  width: '80px', height: '80px', 
                  borderRadius: '50%', 
                  bgcolor: '#333', 
                  color: '#fab700', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontSize: '2rem',
                  fontWeight: 800,
                  margin: '0 auto 24px',
                  border: '4px solid #1a1a1a',
                  transition: 'all 0.3s',
                  '&:hover': { bgcolor: '#fab700', color: '#1a1a1a' }
                }}
              >
                {step.icon}
              </Paper>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{step.title}</Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', px: 2 }}>{step.desc}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FarmingProcess;
