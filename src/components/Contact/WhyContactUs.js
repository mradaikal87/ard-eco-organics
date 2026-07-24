import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';

const WhyContactUs = ({ data }) => {
  return (
    <Box sx={{ py: 10, bgcolor: '#fbfbfb' }}>
      <Container maxWidth="xl">
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 6, fontFamily: '"Outfit", sans-serif', textAlign: 'center' }} data-aos="fade-up">
          {data?.heading}
        </Typography>

        <Grid container spacing={3}>
          {data?.cards?.map((card, idx) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  bgcolor: '#fff',
                  border: '1px solid #eee',
                  transition: 'all 0.3s ease',
                  height: '100%',
                  textAlign: 'center',
                  '&:hover': {
                    borderColor: '#fab700',
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                  }
                }}
              >
                <Typography sx={{ fontSize: '2.5rem', mb: 2 }}>{card.icon}</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                  {card.title}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyContactUs;
