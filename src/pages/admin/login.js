import { useState } from 'react';
import { useRouter } from 'next/router';
import { Box, Button, Container, TextField, Typography, Alert, Paper } from '@mui/material';
import Layout from "@/components/Layout";
import { getLayoutData } from "../../../utils/layoutData";

export default function AdminLogin({ layoutData }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@ard.com' && password === 'admin@123') {
      localStorage.setItem('isAdmin', 'true');
      router.push('/admin/dashboard');
    } else {
      setError('Invalid admin credentials');
    }
  };

  return (
    <Layout layoutData={layoutData}>
      <Box
        sx={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: 'url(/images/contact-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Container maxWidth="xs">
          <Paper elevation={3} sx={{ p: 4, borderRadius: 2, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(5px)', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <Typography variant="h5" align="center" gutterBottom fontWeight="bold">
              Admin Portal
            </Typography>
            <Typography variant="body2" align="center" color="text.secondary" mb={3}>
              Enter the admin credentials to access the dashboard.
            </Typography>
            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                type="email"
                label="Admin Email"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{ mb: 3 }}
              />
              <TextField
                fullWidth
                type="password"
                label="Admin Password"
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{ mb: 3 }}
              />
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{ py: 1.5, backgroundColor: "#000", '&:hover': { backgroundColor: "#333" } }}
              >
                Login
              </Button>
            </form>
          </Paper>
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();
  return {
    props: {
      layoutData,
    },
  };
}
