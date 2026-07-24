import React from 'react';
import { Box, Typography, Container, Paper, Grid } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const features = [
  { name: 'Extraction Method', ard: 'Cold Pressed (Wood Churn)', regular: 'Heat / Chemical Refined' },
  { name: 'Nutrient Retention', ard: '100% Retained', regular: 'Lost during heating' },
  { name: 'Preservatives', ard: 'Zero Added', regular: 'Often used for shelf life' },
  { name: 'Aroma & Taste', ard: 'Natural & Authentic', regular: 'Neutral / Artificial' },
  { name: 'Source', ard: 'Direct from organic farms', regular: 'Unknown mixed sources' }
];

const ComparisonTable = () => {
  return (
    <Box sx={{ py: 10, bgcolor: '#1a1a1a', color: '#fff' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" align="center" sx={{ fontWeight: 800, mb: 2, fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          Why ARD is Different
        </Typography>
        <Typography variant="h6" align="center" sx={{ color: 'rgba(255,255,255,0.7)', mb: 8, fontWeight: 400 }} data-aos="fade-up" data-aos-delay="100">
          We don't compromise on quality. See how we stack up against regular market oils.
        </Typography>

        <Paper 
          elevation={0}
          sx={{ 
            bgcolor: 'rgba(255,255,255,0.05)', 
            backdropFilter: 'blur(10px)', 
            borderRadius: '24px', 
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
          data-aos="fade-up" data-aos-delay="200"
        >
          {/* Header */}
          <Grid container sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <Grid item xs={4} sx={{ p: { xs: 2, md: 4 } }}></Grid>
            <Grid item xs={4} sx={{ p: { xs: 2, md: 4 }, bgcolor: 'rgba(250, 183, 0, 0.1)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#fab700' }}>ARD Eco</Typography>
            </Grid>
            <Grid item xs={4} sx={{ p: { xs: 2, md: 4 }, textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#aaa' }}>Regular Oil</Typography>
            </Grid>
          </Grid>

          {/* Rows */}
          {features.map((feature, idx) => (
            <Grid container key={idx} sx={{ borderBottom: idx !== features.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none', '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' } }}>
              <Grid item xs={4} sx={{ p: { xs: 2, md: 3 }, display: 'flex', alignItems: 'center' }}>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{feature.name}</Typography>
              </Grid>
              <Grid item xs={4} sx={{ p: { xs: 2, md: 3 }, bgcolor: 'rgba(250, 183, 0, 0.05)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircleIcon sx={{ color: '#4caf50', mb: 1 }} />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{feature.ard}</Typography>
              </Grid>
              <Grid item xs={4} sx={{ p: { xs: 2, md: 3 }, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <CancelIcon sx={{ color: '#f44336', mb: 1, opacity: 0.7 }} />
                <Typography variant="body2" sx={{ color: '#aaa' }}>{feature.regular}</Typography>
              </Grid>
            </Grid>
          ))}
        </Paper>
      </Container>
    </Box>
  );
};

export default ComparisonTable;
