import React, { useState } from 'react';
import { Box, Typography, Container, TextField, Button, Grid, Paper, CircularProgress, Alert, Snackbar } from '@mui/material';

const NewsletterSection = ({ data }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [alertInfo, setAlertInfo] = useState({ open: false, message: '', severity: 'success' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const result = await res.json();

      if (res.ok && result.success) {
        setAlertInfo({
          open: true,
          message: result.message || 'Thank you for subscribing to ARD Eco Organics!',
          severity: 'success'
        });
        setEmail('');
      } else {
        setAlertInfo({
          open: true,
          message: result.message || 'Failed to subscribe. Please try again.',
          severity: 'warning'
        });
      }
    } catch (err) {
      console.error("Subscription error:", err);
      setAlertInfo({
        open: true,
        message: 'Something went wrong. Please check your connection and try again.',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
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
                {data?.heading || "Stay Connected With Nature"}
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {data?.description || "Subscribe for new organic products, exclusive offers, and healthy lifestyle tips."}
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
                  disabled={loading}
                  sx={{ 
                    bgcolor: '#fff', 
                    borderRadius: '50px',
                    '& .MuiOutlinedInput-root': { borderRadius: '50px' }
                  }}
                />
                <Button 
                  type="submit"
                  variant="contained" 
                  disabled={loading}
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
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Subscribe'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      <Snackbar 
        open={alertInfo.open} 
        autoHideDuration={5000} 
        onClose={() => setAlertInfo({ ...alertInfo, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setAlertInfo({ ...alertInfo, open: false })} 
          severity={alertInfo.severity} 
          sx={{ width: '100%', borderRadius: '12px', fontWeight: 600 }}
        >
          {alertInfo.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default NewsletterSection;
