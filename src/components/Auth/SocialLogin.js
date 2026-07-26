import React from 'react';
import { Button } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { signIn } from 'next-auth/react';

const SocialLogin = ({ label = "Continue with Google", callbackUrl = "/profile" }) => {
  return (
    <Button 
      fullWidth 
      variant="outlined" 
      startIcon={<GoogleIcon sx={{ color: '#DB4437' }} />}
      onClick={() => signIn('google', { callbackUrl })}
      sx={{ 
        py: 1.5, 
        borderRadius: '12px', 
        borderColor: '#eee', 
        color: '#1a1a1a', 
        fontWeight: 600,
        textTransform: 'none',
        fontSize: '1rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
        '&:hover': { 
          borderColor: '#ddd',
          bgcolor: '#fcfcfc'
        }
      }}
    >
      {label}
    </Button>
  );
};

export default SocialLogin;
