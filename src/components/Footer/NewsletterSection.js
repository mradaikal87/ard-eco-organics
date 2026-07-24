import React, { useState } from 'react';
import { Box, Typography, Container, TextField, Button, Grid, Paper } from '@mui/material';

const NewsletterSection = ({ data }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Subscribed: ${email}`);
    setEmail('');
  };

  return (
    <Box sx={{ mt: 10, position: 'relative', zIndex: 10 }}>
      <Container maxWidth="lg">
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 5, md: 8 }, 
            bgcolor: '#1a1a1a', 
            color: '#fff', 
            borderRadius: '32px',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            transform: 'translateY(50%)',
          }}
          data-aos="fade-up"
        >
          <Grid container spacing={4} alignItems="center" justifyContent="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, fontFamily: '"Outfit", sans-serif' }}>
                {data?.heading}
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {data?.description}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, flexDirection: { xs: 'column', sm: 'row' } }}>
                <TextField 
                  fullWidth
                  variant="outlined" 
                  placeholder="Enter your email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  type="email"
                  sx={{ 
                    bgcolor: '#fff', 
                    borderRadius: '50px',
                    '& .MuiOutlinedInput-root': { borderRadius: '50px' }
                  }}
                />
                <Button 
                  type="submit"
                  variant="contained" 
                  sx={{ 
                    bgcolor: '#fab700', 
                    color: '#1a1a1a', 
                    px: 4, py: { xs: 1.5, sm: 0 }, 
                    borderRadius: '50px', 
                    fontWeight: 800,
                    textTransform: 'none',
                    minWidth: '150px',
                    '&:hover': { bgcolor: '#e5a700' }
                  }}
                >
                  Subscribe
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default NewsletterSection;
