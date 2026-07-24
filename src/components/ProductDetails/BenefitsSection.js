import React from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';

const BenefitsSection = ({ benefits }) => {
  if (!benefits || benefits.length === 0) return null;

  return (
    <Box sx={{ py: { xs: 8, md: 12 } }} data-aos="fade-up">
      <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 800, mb: 2, fontFamily: '"Outfit", sans-serif' }}>
        Why You'll Love It
      </Typography>
      <Typography variant="body1" sx={{ textAlign: 'center', color: 'text.secondary', mb: 8, maxWidth: '600px', mx: 'auto' }}>
        Experience the true difference of 100% natural, farm-fresh ingredients carefully processed for your wellness.
      </Typography>

      <Grid container spacing={4}>
        {benefits.map((benefit, idx) => (
          <Grid item xs={12} md={4} key={idx}>
            <Paper 
              elevation={0}
              sx={{ 
                p: 5, 
                height: '100%', 
                borderRadius: '24px', 
                bgcolor: '#fbfbfb',
                border: '1px solid #eee',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                  borderColor: '#fab700'
                }
              }}
            >
              <Box sx={{ width: 60, height: 60, borderRadius: '16px', bgcolor: 'rgba(250, 183, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
                <AutoAwesomeOutlinedIcon sx={{ color: '#fab700', fontSize: 32 }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
                {benefit.title}
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                {benefit.description}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default BenefitsSection;
