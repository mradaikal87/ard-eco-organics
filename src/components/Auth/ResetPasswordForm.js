import React, { useState } from 'react';
import { Typography, TextField, Button, Box, CircularProgress, InputAdornment, IconButton } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  password: Yup.string()
    .min(8, 'Must be at least 8 characters')
    .matches(/[A-Z]/, 'Must contain uppercase')
    .matches(/[a-z]/, 'Must contain lowercase')
    .matches(/[0-9]/, 'Must contain a number')
    .matches(/[\^$*.\[\]{}()?\-"!@#%&/,><':;|_~`]/, 'Must contain special character')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});

const ResetPasswordForm = ({ otp, onResetComplete }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: { password: '', confirmPassword: '' },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError(null);
      setLoading(true);
      try {
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: otp, password: values.password }),
        });
        
        const result = await res.json();
        
        if (res.ok) {
          onResetComplete();
        } else {
          setError(result.message || "Error resetting password");
        }
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>New Password</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>Create a strong new password for your account.</Typography>
      </Box>

      <form onSubmit={formik.handleSubmit}>
        {error && (
          <Box sx={{ bgcolor: 'rgba(255, 77, 79, 0.1)', color: '#ff4d4f', p: 2, borderRadius: '12px', mb: 3, fontWeight: 600 }}>
            {error}
          </Box>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            id="password"
            name="password"
            label="New Password"
            type={showPassword ? 'text' : 'password'}
            variant="outlined"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />

          <TextField
            fullWidth
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            type={showConfirmPassword ? 'text' : 'password'}
            variant="outlined"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
            helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />
        </Box>

        <Button 
          type="submit" 
          fullWidth 
          disabled={loading}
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
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Update Password'}
        </Button>
      </form>
    </Box>
  );
};

export default ResetPasswordForm;
