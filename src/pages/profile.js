import React, { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/router';
import { Box, Typography, Container, Button, Paper, Grid, Avatar, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Dialog, DialogTitle, DialogContent, DialogActions, TextField, IconButton, CircularProgress, DialogContentText } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useFormik } from 'formik';
import * as Yup from 'yup';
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
  const [address, setAddress] = useState(null);
  const [loadingAddress, setLoadingAddress] = useState(true);
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  
  // Order Cancellation State
  const [cancellingOrderId, setCancellingOrderId] = useState(null);
  const [confirmCancelModal, setConfirmCancelModal] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState(null);
  const [cancelNote, setCancelNote] = useState('');

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.email) {
      fetchOrders(session.user.email);
      fetchAddress(session.user.email);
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

  const fetchAddress = async (email) => {
    try {
      setLoadingAddress(true);
      const res = await fetch(`/api/profile/address?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const data = await res.json();
        setAddress(data);
      }
    } catch (error) {
      console.error("Error fetching address:", error);
    } finally {
      setLoadingAddress(false);
    }
  };

  const addressValidationSchema = Yup.object({
    address1: Yup.string().required('Address is required'),
    city: Yup.string().required('City is required'),
    state: Yup.string().required('State is required'),
    zipCode: Yup.string().required('Pincode is required'),
    country: Yup.string().required('Country is required'),
  });

  const addressFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      address1: address?.address1 || '',
      address2: address?.address2 || '',
      city: address?.city || '',
      state: address?.state || '',
      zipCode: address?.zipCode || '',
      country: address?.country || 'India',
    },
    validationSchema: addressValidationSchema,
    onSubmit: async (values) => {
      setSavingAddress(true);
      try {
        const res = await fetch(`/api/profile/address?email=${encodeURIComponent(session.user.email)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        if (res.ok) {
          const updatedAddress = await res.json();
          setAddress(updatedAddress);
          setOpenAddressModal(false);
        }
      } catch (error) {
        console.error("Failed to save address", error);
      } finally {
        setSavingAddress(false);
      }
    },
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid': return { bg: '#e8f5e9', text: '#2e7d32' };
      case 'Pending': return { bg: '#fff3e0', text: '#ed6c02' };
      case 'Processing': return { bg: '#e3f2fd', text: '#1565c0' };
      case 'Shipped': return { bg: '#e3f2fd', text: '#1565c0' };
      case 'Cancelled': return { bg: '#ffebee', text: '#d32f2f' };
      default: return { bg: '#f5f5f5', text: '#666' };
    }
  };

  const handleCancelClick = (orderId) => {
    setOrderToCancel(orderId);
    setCancelNote(''); // Reset note on open
    setConfirmCancelModal(true);
  };

  const confirmCancellation = async () => {
    if (!orderToCancel) return;
    setCancellingOrderId(orderToCancel);
    setConfirmCancelModal(false);
    
    try {
      const res = await fetch('/api/orders/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: orderToCancel, cancelReason: cancelNote })
      });
      const data = await res.json();
      
      if (res.ok) {
        fetchOrders(session.user.email);
      } else {
        alert(data.message || 'Failed to cancel order');
      }
    } catch (error) {
      console.error('Error cancelling order:', error);
      alert('An error occurred while cancelling the order.');
    } finally {
      setCancellingOrderId(null);
      setOrderToCancel(null);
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
                
                {loadingAddress ? (
                  <Typography variant="body2" color="text.secondary">Loading...</Typography>
                ) : address ? (
                  <Box sx={{ mb: 3, textAlign: 'left', bgcolor: '#fbfbfb', p: 2, borderRadius: '12px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>{address.address1}</Typography>
                    {address.address2 && <Typography variant="body2" sx={{ color: '#1a1a1a' }}>{address.address2}</Typography>}
                    <Typography variant="body2" sx={{ color: '#1a1a1a' }}>{address.city}, {address.state} {address.zipCode}</Typography>
                    <Typography variant="body2" sx={{ color: '#1a1a1a' }}>{address.country}</Typography>
                  </Box>
                ) : (
                  <Typography variant="body2" sx={{ mb: 3, fontStyle: 'italic', color: 'text.secondary' }}>No address saved yet.</Typography>
                )}

                <Button 
                  onClick={() => setOpenAddressModal(true)} 
                  variant="outlined" 
                  size="small" 
                  sx={{ borderRadius: '50px', textTransform: 'none', width: '100%', borderColor: '#1a1a1a', color: '#1a1a1a', fontWeight: 700, '&:hover': { bgcolor: 'rgba(26,26,26,0.05)', borderColor: '#1a1a1a' } }}
                >
                  {address ? 'Edit Address' : 'Add Address'}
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
                        <TableCell sx={{ fontWeight: 700, color: '#666' }}>Action</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {loadingOrders ? (
                        <TableRow>
                          <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                            <Typography color="text.secondary">Loading orders...</Typography>
                          </TableCell>
                        </TableRow>
                      ) : orders.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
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
                            <TableCell>
                              {(!['Cancelled', 'Shipped', 'Delivered'].includes(order.status)) && (
                                <Button 
                                  variant="outlined" 
                                  color="error" 
                                  size="small"
                                  disabled={cancellingOrderId === order.orderId}
                                  onClick={() => handleCancelClick(order.orderId)}
                                  sx={{ textTransform: 'none', borderRadius: '50px', fontWeight: 600 }}
                                >
                                  {cancellingOrderId === order.orderId ? <CircularProgress size={16} /> : 'Cancel'}
                                </Button>
                              )}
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

      {/* Address Edit Modal */}
      <Dialog open={openAddressModal} onClose={() => setOpenAddressModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}>
        <DialogTitle sx={{ fontWeight: 800, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {address ? 'Edit Address' : 'Add Address'}
          <IconButton onClick={() => setOpenAddressModal(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <form onSubmit={addressFormik.handleSubmit}>
          <DialogContent dividers sx={{ border: 'none' }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth name="address1" label="Street Address" value={addressFormik.values.address1} onChange={addressFormik.handleChange} error={addressFormik.touched.address1 && Boolean(addressFormik.errors.address1)} helperText={addressFormik.touched.address1 && addressFormik.errors.address1} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth name="address2" label="Apartment, suite, etc. (optional)" value={addressFormik.values.address2} onChange={addressFormik.handleChange} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth name="city" label="City" value={addressFormik.values.city} onChange={addressFormik.handleChange} error={addressFormik.touched.city && Boolean(addressFormik.errors.city)} helperText={addressFormik.touched.city && addressFormik.errors.city} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth name="state" label="State" value={addressFormik.values.state} onChange={addressFormik.handleChange} error={addressFormik.touched.state && Boolean(addressFormik.errors.state)} helperText={addressFormik.touched.state && addressFormik.errors.state} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth name="zipCode" label="Pincode" value={addressFormik.values.zipCode} onChange={addressFormik.handleChange} error={addressFormik.touched.zipCode && Boolean(addressFormik.errors.zipCode)} helperText={addressFormik.touched.zipCode && addressFormik.errors.zipCode} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth name="country" label="Country" value={addressFormik.values.country} onChange={addressFormik.handleChange} error={addressFormik.touched.country && Boolean(addressFormik.errors.country)} helperText={addressFormik.touched.country && addressFormik.errors.country} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 0 }}>
            <Button onClick={() => setOpenAddressModal(false)} sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'none' }}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={savingAddress} sx={{ bgcolor: '#1a1a1a', color: '#fff', borderRadius: '50px', px: 4, fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#333' } }}>
              {savingAddress ? 'Saving...' : 'Save Address'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Confirmation Dialog for Order Cancellation */}
      <Dialog
        open={confirmCancelModal}
        onClose={() => setConfirmCancelModal(false)}
        PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Confirm Cancellation</DialogTitle>
        <DialogContent sx={{ border: 'none' }}>
          <DialogContentText sx={{ color: 'text.secondary', mb: 3 }}>
            Are you sure you want to cancel this order? This action cannot be undone and will automatically issue a full refund.
          </DialogContentText>
          <TextField
            fullWidth
            multiline
            rows={2}
            label="Reason for cancellation (Optional)"
            variant="outlined"
            value={cancelNote}
            onChange={(e) => setCancelNote(e.target.value)}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button onClick={() => setConfirmCancelModal(false)} sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'none' }}>
            Keep Order
          </Button>
          <Button onClick={confirmCancellation} variant="contained" color="error" sx={{ borderRadius: '50px', px: 4, fontWeight: 700, textTransform: 'none' }}>
            Yes, Cancel Order
          </Button>
        </DialogActions>
      </Dialog>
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
