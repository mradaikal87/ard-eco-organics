import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';

const OurPromise = ({ data }) => {
  return (
    <Box sx={{ py: 12, bgcolor: '#fff' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" align="center" sx={{ fontWeight: 800, mb: 8, fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          {data.heading}
        </Typography>

        <Grid container spacing={3}>
          {data.promises?.map((promise, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '16px',
                  bgcolor: '#f5f5f5',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  transition: 'background-color 0.3s',
                  '&:hover': { bgcolor: '#fab700', color: '#1a1a1a' }
                }}
              >
                <VerifiedIcon sx={{ fontSize: '2rem', color: 'inherit' }} />
                <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                  {promise}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default OurPromise;
