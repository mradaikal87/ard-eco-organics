import React, { useState } from 'react';
import { Typography, TextField, Button, Box, CircularProgress, InputAdornment, IconButton, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, FormHelperText } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Link from 'next/link';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/router';
import SocialLogin from './SocialLogin';

const validationSchema = Yup.object({
  name: Yup.string().required('Full Name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  mobile: Yup.string().min(10, 'Mobile must be at least 10 digits').required('Mobile is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  gender: Yup.string().required('Gender is required'),
});

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const formik = useFormik({
    initialValues: { name: '', email: '', mobile: '', password: '', gender: '' },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setError(null);
      setLoading(true);
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            password: values.password,
            phone: values.mobile,
            gender: values.gender
          }),
        });

        const data = await res.json();
        
        if (res.ok) {
          router.push("/login?registered=true");
        } else {
          setError(data.message || "Registration failed. Please try again.");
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
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>Create Account</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>Join ARD Eco Organics today.</Typography>
      </Box>

      <form onSubmit={formik.handleSubmit}>
        {error && (
          <Box sx={{ bgcolor: 'rgba(255, 77, 79, 0.1)', color: '#ff4d4f', p: 2, borderRadius: '12px', mb: 3, fontWeight: 600 }}>
            {error}
          </Box>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            fullWidth
            id="name"
            name="name"
            label="Full Name"
            variant="outlined"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />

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
            id="mobile"
            name="mobile"
            label="Mobile Number"
            variant="outlined"
            value={formik.values.mobile}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.mobile && Boolean(formik.errors.mobile)}
            helperText={formik.touched.mobile && formik.errors.mobile}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />

          <FormControl component="fieldset" error={formik.touched.gender && Boolean(formik.errors.gender)}>
            <FormLabel component="legend" sx={{ fontSize: '0.875rem', fontWeight: 600, color: 'text.secondary' }}>Gender</FormLabel>
            <RadioGroup
              row
              id="gender"
              name="gender"
              value={formik.values.gender}
              onChange={formik.handleChange}
            >
              <FormControlLabel value="Male" control={<Radio sx={{ color: '#fab700', '&.Mui-checked': { color: '#fab700' } }} />} label="Male" />
              <FormControlLabel value="Female" control={<Radio sx={{ color: '#fab700', '&.Mui-checked': { color: '#fab700' } }} />} label="Female" />
              <FormControlLabel value="Other" control={<Radio sx={{ color: '#fab700', '&.Mui-checked': { color: '#fab700' } }} />} label="Other" />
            </RadioGroup>
            {formik.touched.gender && formik.errors.gender && (
              <FormHelperText>{formik.errors.gender}</FormHelperText>
            )}
          </FormControl>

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
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
        </Button>
      </form>

      <SocialLogin label="Sign up with Google" />

      <Typography variant="body2" sx={{ textAlign: 'center', mt: 4, color: 'text.secondary', fontWeight: 500 }}>
        Already have an account?{' '}
        <Link href="/login" style={{ textDecoration: 'none' }}>
          <Box component="span" sx={{ color: '#fab700', fontWeight: 800, '&:hover': { textDecoration: 'underline' } }}>
            Sign in
          </Box>
        </Link>
      </Typography>
    </Box>
  );
};

export default SignupForm;
