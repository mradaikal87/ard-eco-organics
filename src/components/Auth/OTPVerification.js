import React, { useState, useRef, useEffect } from 'react';
import { Typography, Button, Box, CircularProgress } from '@mui/material';

const OTPVerification = ({ email, onVerify }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    // Auto-focus first input
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (isNaN(value)) return;

    const newOtp = [...otp];
    // Take only the last character in case they type fast
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-advance
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').trim();
    if (/^\d{6}$/.test(pastedData)) {
      setOtp(pastedData.split(''));
      inputRefs.current[5].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const otpString = otp.join('');
    
    if (otpString.length < 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    setLoading(true);
    // Note: We don't verify it against a backend /verify-otp API here because the 
    // reset-password API expects both the token AND the new password at the same time.
    // So we just pass the OTP forward to the next step.
    onVerify(otpString);
  };

  const maskedEmail = email ? email.replace(/(.{2})(.*)(?=@)/, (gp1, gp2, gp3) => { 
    return gp2 + '*'.repeat(gp3.length); 
  }) : '';

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>Verify Email</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          We've sent a 6-digit verification code to <strong>{maskedEmail}</strong>.
        </Typography>
      </Box>

      <form onSubmit={handleSubmit}>
        {error && (
          <Box sx={{ bgcolor: 'rgba(255, 77, 79, 0.1)', color: '#ff4d4f', p: 2, borderRadius: '12px', mb: 3, fontWeight: 600 }}>
            {error}
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, mb: 4 }} onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              style={{
                width: '100%',
                aspectRatio: '1',
                fontSize: '24px',
                fontWeight: 'bold',
                textAlign: 'center',
                borderRadius: '12px',
                border: '1px solid #ddd',
                outline: 'none',
                transition: 'all 0.2s',
                backgroundColor: digit ? '#fbfbfb' : '#fff'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#fab700';
                e.target.style.boxShadow = '0 0 0 4px rgba(250, 183, 0, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
            />
          ))}
        </Box>

        <Button 
          type="submit" 
          fullWidth 
          disabled={loading || otp.join('').length < 6}
          variant="contained" 
          sx={{ 
            bgcolor: '#1a1a1a', 
            color: '#fff', 
            py: 1.5, 
            borderRadius: '50px',
            fontWeight: 700,
            fontSize: '1rem',
            textTransform: 'none',
            mb: 3,
            '&:hover': { bgcolor: '#333' }
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Verify Code'}
        </Button>
      </form>
    </Box>
  );
};

export default OTPVerification;
