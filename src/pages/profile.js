import React, { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/router';
import { Box, Typography, Container, Button, Paper, Grid, Avatar, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import Layout from '@/components/Layout';
import { getLayoutData } from '../../utils/layoutData';
import { Seo } from '@/components/Seo/Seo';
import LogoutIcon from '@mui/icons-material/Logout';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function ProfilePage({ layoutData }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.email) {
      fetchOrders(session.user.email);
    }
  }, [status, session]);

  const fetchOrders = async (email) => {
    try {
      setLoadingOrders(true);
      const res = await fetch(`/api/orders?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoadingOrders(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid': return { bg: '#e8f5e9', text: '#2e7d32' };
      case 'Pending': return { bg: '#fff3e0', text: '#ed6c02' };
      case 'Shipped': return { bg: '#e3f2fd', text: '#1565c0' };
      default: return { bg: '#f5f5f5', text: '#666' };
    }
  };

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
        <Container maxWidth="xl">
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 6, fontFamily: '"Outfit", sans-serif' }}>My Account</Typography>
          
          <Grid container spacing={4}>
            {/* Sidebar Profile Info */}
            <Grid item xs={12} md={3}>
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

              <Paper elevation={0} sx={{ p: 4, mt: 4, borderRadius: '24px', border: '1px solid #eee' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 2 }}>
                  <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: 'rgba(250, 183, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <LocationOnIcon sx={{ color: '#fab700', fontSize: 20 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>Addresses</Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                  Manage your shipping addresses.
                </Typography>
                <Button variant="outlined" size="small" disabled sx={{ borderRadius: '50px', textTransform: 'none', width: '100%' }}>
                  Coming Soon
                </Button>
              </Paper>
            </Grid>

            {/* Main Content Area - Order History */}
            <Grid item xs={12} md={9}>
              <Paper elevation={0} sx={{ p: { xs: 2, md: 4 }, borderRadius: '24px', border: '1px solid #eee', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 2 }}>
                  <Box sx={{ width: 50, height: 50, borderRadius: '50%', bgcolor: 'rgba(250, 183, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <ShoppingBagIcon sx={{ color: '#fab700' }} />
                  </Box>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>Order History</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Track your past orders and their status</Typography>
                  </Box>
                </Box>

                <TableContainer sx={{ flexGrow: 1 }}>
                  <Table sx={{ minWidth: 600 }}>
                    <TableHead sx={{ bgcolor: '#fbfbfb' }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700, color: '#666' }}>Order ID</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#666' }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#666' }}>Total Amount</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#666' }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {loadingOrders ? (
                        <TableRow>
                          <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                            <Typography color="text.secondary">Loading orders...</Typography>
                          </TableCell>
                        </TableRow>
                      ) : orders.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                            <Typography color="text.secondary">You haven't placed any orders yet.</Typography>
                            <Button href="/product" variant="contained" sx={{ mt: 2, bgcolor: '#1a1a1a', color: '#fff', borderRadius: '50px' }}>
                              Start Shopping
                            </Button>
                          </TableCell>
                        </TableRow>
                      ) : (
                        orders.map((order) => (
                          <TableRow key={order._id} hover sx={{ '&:last-child td': { border: 0 } }}>
                            <TableCell sx={{ fontWeight: 600 }}>{order.orderId}</TableCell>
                            <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                            <TableCell sx={{ fontWeight: 600 }}>₹{order.amount}</TableCell>
                            <TableCell>
                              <Chip 
                                label={order.status} 
                                size="small"
                                sx={{ 
                                  bgcolor: getStatusColor(order.status).bg, 
                                  color: getStatusColor(order.status).text,
                                  fontWeight: 700,
                                  borderRadius: '8px'
                                }} 
                              />
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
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
