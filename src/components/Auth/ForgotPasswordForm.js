import React, { useState } from 'react';
import { Typography, TextField, Button, Box, CircularProgress } from '@mui/material';
import Link from 'next/link';

const ForgotPasswordForm = ({ onEmailSent }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      const result = await res.json();
      if (res.ok) {
        onEmailSent(email);
      } else {
        setError(result.message || "Error sending reset email");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>Forgot Password</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>Enter your email address and we'll send you a secure 6-digit OTP to reset your password.</Typography>
      </Box>

      <form onSubmit={handleSubmit}>
        {error && (
          <Box sx={{ bgcolor: 'rgba(255, 77, 79, 0.1)', color: '#ff4d4f', p: 2, borderRadius: '12px', mb: 3, fontWeight: 600 }}>
            {error}
          </Box>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="Email Address"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />
        </Box>

        <Button 
          type="submit" 
          fullWidth 
          disabled={loading || !email}
          variant="contained" 
          sx={{ 
            bgcolor: '#1a1a1a', 
            color: '#fff', 
            py: 1.5, 
            borderRadius: '50px',
            fontWeight: 700,
            fontSize: '1rem',
            textTransform: 'none',
            mt: 4,
            mb: 3,
            '&:hover': { bgcolor: '#333' }
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Send OTP'}
        </Button>
      </form>

      <Typography variant="body2" sx={{ textAlign: 'center', mt: 4, color: 'text.secondary', fontWeight: 500 }}>
        Remember your password?{' '}
        <Link href="/login" style={{ textDecoration: 'none' }}>
          <Box component="span" sx={{ color: '#fab700', fontWeight: 800, '&:hover': { textDecoration: 'underline' } }}>
            Sign in
          </Box>
        </Link>
      </Typography>
    </Box>
  );
};

export default ForgotPasswordForm;
