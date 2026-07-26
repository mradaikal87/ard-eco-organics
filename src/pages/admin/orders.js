import { useState, useEffect } from 'react';
import { Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, InputBase, IconButton, Select, MenuItem, Snackbar, Alert } from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import FilterListRoundedIcon from '@mui/icons-material/FilterListRounded';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import Head from 'next/head';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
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
          <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-end', sm: 'flex-start' } }}>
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
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={5} align="center" sx={{ py: 4 }}>Loading orders...</TableCell></TableRow>
              ) : filteredOrders.map((order) => (
                <TableRow key={order._id} hover sx={{ '&:last-child td': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 600 }}>{order.orderId}</TableCell>
                  <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{order.customerName}</Typography>
                    <Typography variant="caption" color="text.secondary">{order.email}</Typography>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>₹{order.amount}</TableCell>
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
                  </TableCell>
                </TableRow>
              ))}
              {!loading && filteredOrders.length === 0 && (
                <TableRow><TableCell colSpan={5} align="center" sx={{ py: 4 }}>No orders found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </AdminLayout>
  );
}
