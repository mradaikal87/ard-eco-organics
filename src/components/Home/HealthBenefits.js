import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocalDiningOutlinedIcon from '@mui/icons-material/LocalDiningOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';

const benefits = [
  { title: 'Heart Health', desc: 'Rich in Lauric acid which helps maintain healthy cholesterol levels.', icon: <FavoriteBorderIcon fontSize="large" /> },
  { title: 'Healthy Cooking', desc: 'High smoke point makes it ideal for deep frying and baking naturally.', icon: <LocalDiningOutlinedIcon fontSize="large" /> },
  { title: 'Skin & Hair Care', desc: 'Deeply nourishes and moisturizes skin and acts as a natural hair conditioner.', icon: <SpaOutlinedIcon fontSize="large" /> },
  { title: 'Immunity Booster', desc: 'Natural antimicrobial properties help fight infections and boost immunity.', icon: <VerifiedUserOutlinedIcon fontSize="large" /> },
];

const HealthBenefits = () => {
  return (
    <Box sx={{ py: 10, bgcolor: '#fbfbfb' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" align="center" sx={{ fontWeight: 800, mb: 8, fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          Nature's Perfect Superfood
        </Typography>

        <Grid container spacing={4}>
          {benefits.map((benefit, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx} data-aos="fade-up" data-aos-delay={idx * 150}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: '24px',
                  height: '100%',
                  bgcolor: '#fff',
                  border: '1px solid #f0f0f0',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#fab700',
                    boxShadow: '0 20px 40px rgba(250, 183, 0, 0.1)',
                    transform: 'translateY(-10px)'
                  }
                }}
              >
                <Box sx={{ color: '#fab700', mb: 3 }}>
                  {benefit.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  {benefit.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                  {benefit.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default HealthBenefits;
