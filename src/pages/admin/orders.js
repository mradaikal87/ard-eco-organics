import { useState, useEffect } from 'react';
import { Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, InputBase, IconButton, Select, MenuItem, Snackbar, Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Grid } from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import FilterListRoundedIcon from '@mui/icons-material/FilterListRounded';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded';
import Head from 'next/head';
import { PDFDownloadLink } from '@react-pdf/renderer';
import InvoicePDF from '@/components/Invoice/InvoicePDF';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [isClient, setIsClient] = useState(false);

  // Manual Order Form State
  const [openManualOrder, setOpenManualOrder] = useState(false);
  const [manualOrderForm, setManualOrderForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    productName: '',
    category: '',
    quantity: 1,
    totalPrice: '',
    paidAmount: '',
    address: ''
  });
  const [submittingManual, setSubmittingManual] = useState(false);

  useEffect(() => {
    setIsClient(true);
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      if (res.ok) {
        setSnackbar({ open: true, message: 'Status updated successfully', severity: 'success' });
        fetchOrders(); // Refresh orders
      } else {
        setSnackbar({ open: true, message: 'Failed to update status', severity: 'error' });
      }
    } catch (error) {
      console.error(error);
      setSnackbar({ open: true, message: 'An error occurred', severity: 'error' });
    }
  };

  const handleClearBalance = async (order) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: order.orderId, paidAmount: order.amount, balanceAmount: 0 }),
      });
      if (res.ok) {
        setSnackbar({ open: true, message: 'Payment cleared successfully', severity: 'success' });
        fetchOrders();
      } else {
        setSnackbar({ open: true, message: 'Failed to clear payment', severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'An error occurred', severity: 'error' });
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders?t=' + Date.now());
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
    setLoading(false);
  };

  const handleManualOrderSubmit = async (e) => {
    e.preventDefault();
    setSubmittingManual(true);

    const balanceAmount = Number(manualOrderForm.totalPrice || 0) - Number(manualOrderForm.paidAmount || 0);
    const orderId = 'MAN-' + Math.floor(Math.random() * 1000000000);

    const payload = {
      orderId,
      customerName: manualOrderForm.customerName,
      email: manualOrderForm.email || 'manual@ardeco.com',
      phone: manualOrderForm.phone,
      amount: Number(manualOrderForm.totalPrice),
      subtotal: Number(manualOrderForm.totalPrice),
      status: 'Pending',
      orderType: 'Manual',
      paidAmount: Number(manualOrderForm.paidAmount),
      balanceAmount,
      shippingDetails: {
        address: manualOrderForm.address,
      },
      items: [{
        title: manualOrderForm.productName,
        category: manualOrderForm.category,
        quantity: Number(manualOrderForm.quantity),
        price: Number(manualOrderForm.totalPrice) / (Number(manualOrderForm.quantity) || 1)
      }]
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setSnackbar({ open: true, message: 'Manual Order created successfully', severity: 'success' });
        setOpenManualOrder(false);
        setManualOrderForm({ customerName: '', email: '', phone: '', productName: '', category: '', quantity: 1, totalPrice: '', paidAmount: '', address: '' });
        fetchOrders();
      } else {
        setSnackbar({ open: true, message: 'Failed to create manual order', severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'An error occurred', severity: 'error' });
    }
    setSubmittingManual(false);
  };

  const filteredOrders = orders.filter(o => 
    o.orderId?.toLowerCase().includes(search.toLowerCase()) || 
    o.customerName?.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid': return { bg: '#e8f5e9', text: '#2e7d32' };
      case 'Pending': return { bg: '#fff3e0', text: '#ed6c02' };
      case 'Shipped': return { bg: '#e3f2fd', text: '#1565c0' };
      default: return { bg: '#f5f5f5', text: '#666' };
    }
  };

  const prepareOrderForInvoice = (order) => {
    return {
      formData: {
        firstName: order.customerName || '',
        email: order.email || '',
        phone: order.phone || '',
        address: order.shippingDetails?.address || '',
        city: order.shippingDetails?.city || '',
        state: order.shippingDetails?.state || '',
        zip: order.shippingDetails?.zip || ''
      },
      customerName: order.customerName,
      email: order.email,
      phone: order.phone,
      items: (order.items || []).map(item => ({
        title: item.title || item.name || item.productName || 'Product',
        price: Number(item.price || 0),
        quantity: Number(item.quantity || 1)
      })),
      subtotal: Number(order.subtotal || order.amount || 0),
      shippingCost: Number(order.shippingCost || 0),
      total: Number(order.amount || 0),
      orderId: order.orderId,
      date: order.date
    };
  };

  return (
    <AdminLayout title="Orders - ARD Eco Organics">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 0.5 }}>
            Orders
          </Typography>
          <Typography color="text.secondary">
            Manage and track all customer orders.
          </Typography>
        </Box>
      </Box>

      <Paper elevation={0} sx={{ borderRadius: '24px', border: '1px solid #eee', overflow: 'hidden' }}>
        <Box sx={{ p: 2, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'space-between', alignItems: { xs: 'stretch', sm: 'center' }, borderBottom: '1px solid #eee', bgcolor: '#fff' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f5f5f5', borderRadius: '12px', px: 2, width: { xs: '100%', sm: 300 } }}>
            <SearchRoundedIcon sx={{ color: '#999', mr: 1, fontSize: 20 }} />
            <InputBase 
              placeholder="Search by order ID or name..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ width: '100%', fontSize: '0.9rem', py: 1 }} 
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-end', sm: 'flex-start' }, alignItems: 'center' }}>
            <Button variant="contained" onClick={() => setOpenManualOrder(true)} sx={{ bgcolor: '#1a1a1a', color: '#fff', borderRadius: '12px', mr: 2, textTransform: 'none', fontWeight: 600 }}>
              + Add Manual Order
            </Button>
            <IconButton sx={{ border: '1px solid #eee', borderRadius: '12px', mr: 1 }}><FilterListRoundedIcon /></IconButton>
            <IconButton sx={{ border: '1px solid #eee', borderRadius: '12px' }}><FileDownloadRoundedIcon /></IconButton>
          </Box>
        </Box>

        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#fbfbfb' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Order ID</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Products Ordered</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666', textAlign: 'center' }}>Invoice</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={7} align="center" sx={{ py: 4 }}>Loading orders...</TableCell></TableRow>
              ) : filteredOrders.map((order) => {
                const formattedOrderForPdf = prepareOrderForInvoice(order);
                return (
                  <TableRow key={order._id} hover sx={{ '&:last-child td': { border: 0 }, bgcolor: (order.orderType === 'Manual' && order.balanceAmount > 0) ? '#fff3e0' : 'inherit' }}>
                    <TableCell sx={{ fontWeight: 600 }}>#{order.orderId}</TableCell>
                    <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{order.customerName}</Typography>
                      <Typography variant="caption" color="text.secondary" display="block">{order.email}</Typography>
                      {order.phone && <Typography variant="caption" display="block" color="text.secondary">Phone: {order.phone}</Typography>}
                      {order.shippingDetails?.address && (
                        <Typography variant="caption" display="block" color="text.secondary" sx={{ fontStyle: 'italic', maxWidth: 160 }}>
                          Addr: {order.shippingDetails.address}
                        </Typography>
                      )}
                    </TableCell>

                    {/* Products Ordered Column */}
                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, maxWidth: 240 }}>
                        {order.items && order.items.length > 0 ? (
                          order.items.map((item, idx) => (
                            <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Chip 
                                label={`${item.quantity || 1}x`} 
                                size="small" 
                                sx={{ height: 20, fontSize: '11px', fontWeight: 700, bgcolor: '#f0f0f0' }} 
                              />
                              <Typography variant="body2" sx={{ fontSize: '0.85rem', fontWeight: 500 }}>
                                {item.title || item.name || item.productName || 'Product'}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                (₹{item.price})
                              </Typography>
                            </Box>
                          ))
                        ) : (
                          <Typography variant="caption" color="text.secondary">No items listed</Typography>
                        )}
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontWeight: 700 }}>₹{order.amount}</Typography>
                      {order.shippingCost ? (
                        <Typography variant="caption" display="block" color="text.secondary">
                          (Shipping: ₹{order.shippingCost})
                        </Typography>
                      ) : null}
                      {order.orderType === 'Manual' && (
                        <Box sx={{ mt: 0.5 }}>
                          <Chip label="Manual" size="small" sx={{ fontSize: '10px', height: '20px', mr: 1, bgcolor: '#f0f0f0' }} />
                          <Typography variant="caption" display="block" sx={{ color: 'success.main', fontWeight: 600 }}>Paid: ₹{order.paidAmount || 0}</Typography>
                          <Typography variant="caption" display="block" sx={{ color: 'error.main', fontWeight: 600 }}>Balance: ₹{order.balanceAmount || 0}</Typography>
                          {order.balanceAmount > 0 && (
                            <Button size="small" variant="outlined" color="success" onClick={() => handleClearBalance(order)} sx={{ mt: 1, textTransform: 'none', fontSize: '11px', p: '2px 8px' }}>
                              Clear Payment
                            </Button>
                          )}
                        </Box>
                      )}
                    </TableCell>

                    <TableCell>
                      <Select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                        size="small"
                        sx={{ 
                          bgcolor: getStatusColor(order.status).bg, 
                          color: getStatusColor(order.status).text,
                          fontWeight: 700,
                          borderRadius: '8px',
                          '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                          '& .MuiSelect-select': { py: 0.5, px: 2 }
                        }}
                      >
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="Paid">Paid</MenuItem>
                        <MenuItem value="Shipped">Shipped</MenuItem>
                        <MenuItem value="Delivered">Delivered</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                      </Select>
                      {order.status === 'Cancelled' && order.cancelReason && (
                        <Typography variant="caption" display="block" sx={{ mt: 1, color: '#d32f2f', fontWeight: 500, maxWidth: 200, lineHeight: 1.2 }}>
                          Note: {order.cancelReason}
                        </Typography>
                      )}
                    </TableCell>

                    {/* PDF Download Action Cell */}
                    <TableCell align="center">
                      {isClient ? (
                        <PDFDownloadLink
                          document={<InvoicePDF orderDetails={formattedOrderForPdf} orderId={order.orderId} />}
                          fileName={`Invoice-${order.orderId || 'Order'}.pdf`}
                          style={{ textDecoration: 'none' }}
                        >
                          {({ loading }) => (
                            <Button
                              disabled={loading}
                              variant="outlined"
                              size="small"
                              startIcon={<PictureAsPdfRoundedIcon />}
                              sx={{ 
                                borderRadius: '20px', 
                                textTransform: 'none', 
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                borderColor: '#fab700',
                                color: '#1a1a1a',
                                '&:hover': { bgcolor: '#fff9e6', borderColor: '#e5a700' }
                              }}
                            >
                              {loading ? 'PDF...' : 'Download PDF'}
                            </Button>
                          )}
                        </PDFDownloadLink>
                      ) : (
                        <Typography variant="caption" color="text.secondary">Loading...</Typography>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {!loading && filteredOrders.length === 0 && (
                <TableRow><TableCell colSpan={7} align="center" sx={{ py: 4 }}>No orders found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Manual Order Modal */}
      <Dialog open={openManualOrder} onClose={() => setOpenManualOrder(false)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}>
        <form onSubmit={handleManualOrderSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Add Manual Order</DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField required fullWidth label="Customer Name" value={manualOrderForm.customerName} onChange={(e) => setManualOrderForm({ ...manualOrderForm, customerName: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField required fullWidth label="Phone Number" value={manualOrderForm.phone} onChange={(e) => setManualOrderForm({ ...manualOrderForm, phone: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Email ID (Optional)" type="email" value={manualOrderForm.email} onChange={(e) => setManualOrderForm({ ...manualOrderForm, email: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField required fullWidth label="Product Description / Name" value={manualOrderForm.productName} onChange={(e) => setManualOrderForm({ ...manualOrderForm, productName: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField required fullWidth label="Category" value={manualOrderForm.category} onChange={(e) => setManualOrderForm({ ...manualOrderForm, category: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField required fullWidth label="Quantity" type="number" inputProps={{ min: 1 }} value={manualOrderForm.quantity} onChange={(e) => setManualOrderForm({ ...manualOrderForm, quantity: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Delivery Address (Optional)" multiline rows={1} value={manualOrderForm.address} onChange={(e) => setManualOrderForm({ ...manualOrderForm, address: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField required fullWidth label="Total Price (₹)" type="number" value={manualOrderForm.totalPrice} onChange={(e) => setManualOrderForm({ ...manualOrderForm, totalPrice: e.target.value })} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField required fullWidth label="Advance / Paid Amount (₹)" type="number" value={manualOrderForm.paidAmount} onChange={(e) => setManualOrderForm({ ...manualOrderForm, paidAmount: e.target.value })} />
              </Grid>
              <Grid item xs={12}>
                <Paper elevation={0} sx={{ p: 2, bgcolor: '#fbfbfb', border: '1px solid #eee', borderRadius: '12px' }}>
                  <Typography variant="subtitle2" color="text.secondary">Balance Calculation</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: (Number(manualOrderForm.totalPrice || 0) - Number(manualOrderForm.paidAmount || 0)) > 0 ? 'error.main' : 'success.main' }}>
                    Balance: ₹{Number(manualOrderForm.totalPrice || 0) - Number(manualOrderForm.paidAmount || 0)}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setOpenManualOrder(false)} color="inherit">Cancel</Button>
            <Button type="submit" variant="contained" disabled={submittingManual} sx={{ bgcolor: '#1a1a1a', color: '#fff', borderRadius: '50px', px: 4 }}>
              {submittingManual ? 'Saving...' : 'Save Order'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </AdminLayout>
  );
}
