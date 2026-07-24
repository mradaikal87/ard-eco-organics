import { useState } from 'react';
import { useRouter } from 'next/router';
import { Box, Button, TextField, Typography, Alert, Paper, Grid, Checkbox, FormControlLabel, IconButton, InputAdornment } from '@mui/material';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import Head from 'next/head';
import Layout from "@/components/Layout";

export default function AdminLogin({ layoutData }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    if (email === 'admin@ard.com' && password === 'admin@123') {
      localStorage.setItem('isAdmin', 'true');
      router.push('/admin/dashboard');
    } else {
      setError('Invalid admin credentials. Please try again.');
      setLoading(false);
    }
  };

  return (
    <Layout layoutData={layoutData}>
      <Head>
        <title>Admin Login - ARD Eco Organics</title>
      </Head>
      <Grid container sx={{ minHeight: '100vh', bgcolor: '#fbfbfb' }}>
        
        {/* Left Panel - Branding */}
        <Grid item xs={12} md={6} sx={{ 
          display: { xs: 'none', md: 'flex' }, 
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: '#1a1a1a', 
          color: '#fff',
          p: 8,
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle background circles */}
          <Box sx={{ position: 'absolute', top: -100, left: -100, width: 400, height: 400, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.03)' }} />
          <Box sx={{ position: 'absolute', bottom: -50, right: -50, width: 300, height: 300, borderRadius: '50%', bgcolor: 'rgba(250, 183, 0, 0.1)' }} />
          
          <Box sx={{ zIndex: 1, maxWidth: 500 }}>
            <Typography variant="h2" sx={{ fontWeight: 900, fontFamily: '"Outfit", sans-serif', mb: 2 }}>
              ARD <span style={{ color: '#fab700' }}>Eco</span>
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 300, color: '#aaa', mb: 6 }}>
              Enterprise Operating System
            </Typography>

            <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', bgcolor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <LockRoundedIcon sx={{ color: '#4caf50', fontSize: 32 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Bank-Grade Security</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#aaa', lineHeight: 1.7 }}>
                This portal is strictly restricted to authorized ARD personnel. All activities are logged and monitored. SSL encryption is active.
              </Typography>
            </Paper>
          </Box>
        </Grid>

        {/* Right Panel - Login Form */}
        <Grid item xs={12} md={6} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 4 }}>
          <Box sx={{ width: '100%', maxWidth: 450 }}>
            <Box sx={{ mb: 6, textAlign: { xs: 'center', md: 'left' } }}>
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>
                Welcome back
              </Typography>
              <Typography color="text.secondary">
                Sign in to access your admin dashboard.
              </Typography>
            </Box>

            <form onSubmit={handleLogin}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  fullWidth
                  type="email"
                  label="Admin Email"
                  variant="outlined"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  InputProps={{ sx: { borderRadius: '12px' } }}
                />
                
                <TextField
                  fullWidth
                  type={showPassword ? "text" : "password"}
                  label="Password"
                  variant="outlined"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputProps={{ 
                    sx: { borderRadius: '12px' },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: -1 }}>
                  <FormControlLabel control={<Checkbox size="small" />} label={<Typography variant="body2" color="text.secondary">Remember me</Typography>} />
                  <Typography variant="body2" sx={{ color: '#1a1a1a', fontWeight: 600, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
                    Forgot Password?
                  </Typography>
                </Box>

                {error && <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>}

                <Button
                  fullWidth
                  variant="contained"
                  type="submit"
                  disabled={loading}
                  sx={{ 
                    py: 1.5, 
                    mt: 2,
                    borderRadius: '12px',
                    backgroundColor: "#1a1a1a", 
                    color: '#fff',
                    fontWeight: 700,
                    textTransform: 'none',
                    fontSize: '1rem',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                    '&:hover': { backgroundColor: "#333", boxShadow: '0 8px 16px rgba(0,0,0,0.2)' } 
                  }}
                >
                  {loading ? 'Authenticating...' : 'Secure Login'}
                </Button>
              </Box>
            </form>
          </Box>
        </Grid>
      </Grid>
    </Layout>
  );
}

export async function getStaticProps() {
  const { getLayoutData } = require("../../../utils/layoutData");
  const layoutData = getLayoutData();
  return {
    props: {
      layoutData,
    },
  };
}
