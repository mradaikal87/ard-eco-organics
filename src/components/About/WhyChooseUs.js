import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';

const WhyChooseUs = ({ data }) => {
  return (
    <Box sx={{ py: 12, bgcolor: '#fbfbfb' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" align="center" sx={{ fontWeight: 800, mb: 8, fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          {data.heading}
        </Typography>

        <Grid container spacing={4}>
          {data.cards?.map((card, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx} data-aos="zoom-in" data-aos-delay={idx * 100}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: '24px',
                  bgcolor: '#fff',
                  border: '1px solid #eee',
                  textAlign: 'center',
                  height: '100%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#fab700',
                    boxShadow: '0 20px 40px rgba(250, 183, 0, 0.1)',
                    transform: 'translateY(-10px)',
                    '& .icon-box': { transform: 'scale(1.1)', bgcolor: '#fab700', color: '#fff' }
                  }
                }}
              >
                <Box 
                  className="icon-box"
                  sx={{ 
                    fontSize: '2.5rem', 
                    width: '80px', height: '80px', 
                    margin: '0 auto 24px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    bgcolor: 'rgba(250, 183, 0, 0.1)',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {card.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  {card.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                  {card.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyChooseUs;
