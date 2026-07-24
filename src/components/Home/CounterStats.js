import React from 'react';
import { Box, Typography, Container, Grid } from '@mui/material';

const stats = [
  { num: '5,000+', label: 'Orders Delivered' },
  { num: '2,500+', label: 'Happy Families' },
  { num: '15+', label: 'Organic Products' },
  { num: '99%', label: 'Positive Reviews' },
];

const CounterStats = () => {
  return (
    <Box sx={{ py: 8, bgcolor: '#fab700', color: '#1a1a1a' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {stats.map((stat, idx) => (
            <Grid item xs={6} md={3} key={idx} textAlign="center" data-aos="zoom-in" data-aos-delay={idx * 150}>
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, fontFamily: '"Outfit", sans-serif' }}>
                {stat.num}
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, opacity: 0.9 }}>
                {stat.label}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CounterStats;
