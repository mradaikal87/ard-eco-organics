import React, { useState } from 'react';
import { Box, Toolbar } from '@mui/material';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function AdminLayout({ children, title = "Admin Portal - ARD Eco Organics" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  // Basic Auth Check
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      if (localStorage.getItem('isAdmin') !== 'true' && router.pathname !== '/admin/login') {
        router.push('/admin/login');
      }
    }
  }, [router]);

  // Don't render layout wrapper on login page
  if (router.pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f7f9' }}>
      <Head>
        <title>{title}</title>
      </Head>

      <Topbar handleDrawerToggle={handleDrawerToggle} />
      
      <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} />
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 4 },
          width: { sm: `calc(100% - 260px)` },
          mt: 8 // Adjust for Topbar
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
