import React from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/router';
import { Box, Typography, Container, Button, Paper, Grid, Avatar } from '@mui/material';
import Layout from '@/components/Layout';
import { getLayoutData } from '../../utils/layoutData';
import { Seo } from '@/components/Seo/Seo';
import LogoutIcon from '@mui/icons-material/Logout';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function ProfilePage({ layoutData }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect to login if not authenticated
  if (status === 'unauthenticated') {
    router.replace('/login');
    return null;
  }

  if (status === 'loading') {
    return (
      <Layout layoutData={layoutData}>
        <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="h6">Loading profile...</Typography>
        </Box>
      </Layout>
    );
  }

  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: "My Profile - ARD Eco Organics" }} />
      <Box sx={{ pt: { xs: 15, md: 20 }, pb: 10, bgcolor: '#fbfbfb', minHeight: '80vh' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 6, fontFamily: '"Outfit", sans-serif' }}>My Account</Typography>
          
          <Grid container spacing={4}>
            {/* Sidebar Profile Info */}
            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee', textAlign: 'center' }}>
                <Avatar 
                  src={session?.user?.image} 
                  sx={{ width: 100, height: 100, mx: 'auto', mb: 3, bgcolor: '#fab700', fontSize: '2rem', fontWeight: 800, color: '#1a1a1a' }}
                >
                  {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : session?.user?.email?.charAt(0).toUpperCase()}
                </Avatar>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>{session?.user?.name || 'Valued Customer'}</Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>{session?.user?.email}</Typography>
                
                <Button 
                  onClick={() => signOut({ callbackUrl: 'https://ard-eco-organics.vercel.app/' })}
                  fullWidth 
                  variant="outlined" 
                  startIcon={<LogoutIcon />}
                  sx={{ 
                    borderRadius: '50px', 
                    py: 1.5, 
                    fontWeight: 700, 
                    color: '#ff4d4f', 
                    borderColor: '#ff4d4f',
                    textTransform: 'none',
                    '&:hover': { bgcolor: 'rgba(255, 77, 79, 0.05)', borderColor: '#ff4d4f' }
                  }}
                >
                  Sign Out
                </Button>
              </Paper>
            </Grid>

            {/* Main Content Area */}
            <Grid item xs={12} md={8}>
              <Grid container spacing={4} sx={{ height: '100%' }}>
                <Grid item xs={12} sm={6}>
                  <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                      <Box sx={{ width: 50, height: 50, borderRadius: '50%', bgcolor: 'rgba(250, 183, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <ShoppingBagIcon sx={{ color: '#fab700' }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 800 }}>Order History</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, flexGrow: 1 }}>
                      View and track your past orders, download invoices, and request returns.
                    </Typography>
                    <Button variant="contained" disabled sx={{ borderRadius: '50px', textTransform: 'none', alignSelf: 'flex-start', mt: 'auto' }}>
                      Coming Soon
                    </Button>
                  </Paper>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                      <Box sx={{ width: 50, height: 50, borderRadius: '50%', bgcolor: 'rgba(250, 183, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <LocationOnIcon sx={{ color: '#fab700' }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 800 }}>Saved Addresses</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, flexGrow: 1 }}>
                      Manage your shipping addresses for a faster checkout experience.
                    </Typography>
                    <Button variant="contained" disabled sx={{ borderRadius: '50px', textTransform: 'none', alignSelf: 'flex-start', mt: 'auto' }}>
                      Coming Soon
                    </Button>
                  </Paper>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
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
