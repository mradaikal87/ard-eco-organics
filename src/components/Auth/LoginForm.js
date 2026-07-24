import React, { useState } from 'react';
import { Typography, TextField, Button, Box, Divider, InputAdornment, IconButton, Checkbox, FormControlLabel, CircularProgress } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Link from 'next/link';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';
import SocialLogin from './SocialLogin';

const validationSchema = Yup.object({
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: '', password: '', remember: false },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError(null);
      setLoading(true);
      try {
        const res = await signIn("credentials", {
          redirect: false,
          email: values.email,
          password: values.password,
        });

        if (!res?.error) {
          const { callbackUrl } = router.query;
          router.push(callbackUrl || "/profile");
        } else {
          setError(res.error || "Invalid credentials. Please try again.");
        }
      } catch (err) {
        setError("An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Box>
      <Box sx={{ mb: 5 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>Welcome back</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>Please enter your details to sign in.</Typography>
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
            id="email"
            name="email"
            label="Email Address"
            variant="outlined"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />

          <TextField
            fullWidth
            id="password"
            name="password"
            label="Password"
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
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', my: 2 }}>
          <FormControlLabel 
            control={<Checkbox id="remember" name="remember" checked={formik.values.remember} onChange={formik.handleChange} sx={{ color: '#fab700', '&.Mui-checked': { color: '#fab700' } }} />} 
            label={<Typography variant="body2" sx={{ fontWeight: 500 }}>Remember me</Typography>} 
          />
          <Link href="/reset-password" style={{ textDecoration: 'none' }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: '#1a1a1a', '&:hover': { color: '#fab700' } }}>Forgot Password?</Typography>
          </Link>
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
            mb: 3,
            '&:hover': { bgcolor: '#333' }
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
        </Button>
      </form>

      <SocialLogin label="Sign in with Google" />

      <Typography variant="body2" sx={{ textAlign: 'center', mt: 4, color: 'text.secondary', fontWeight: 500 }}>
        Don't have an account?{' '}
        <Link href="/signup" style={{ textDecoration: 'none' }}>
          <Box component="span" sx={{ color: '#fab700', fontWeight: 800, '&:hover': { textDecoration: 'underline' } }}>
            Sign up
          </Box>
        </Link>
      </Typography>
    </Box>
  );
};

export default LoginForm;
