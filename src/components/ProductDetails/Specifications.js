import React from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';

const Specifications = ({ specs }) => {
  if (!specs || specs.length === 0) return null;

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#1a1a1a', color: '#fff', borderRadius: '40px', px: { xs: 3, md: 8 } }} data-aos="fade-up">
      <Typography variant="h3" sx={{ fontWeight: 800, mb: 8, fontFamily: '"Outfit", sans-serif' }}>
        Product Specifications
      </Typography>

      <Grid container spacing={4}>
        {specs.map((spec, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Box>
              <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5, fontWeight: 700 }}>
                {spec.label}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, mt: 1 }}>
                {spec.value}
              </Typography>
              <Box sx={{ height: '2px', width: '40px', bgcolor: '#fab700', mt: 2 }} />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Specifications;
