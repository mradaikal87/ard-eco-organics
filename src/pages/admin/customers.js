import React, { useState, useEffect } from 'react';
import { Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, InputBase, IconButton, Avatar } from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import FilterListRoundedIcon from '@mui/icons-material/FilterListRounded';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/customers?t=' + Date.now());
      if (res.ok) {
        const data = await res.json();
        setCustomers(data);
      }
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
    setLoading(false);
  };

  const filteredCustomers = customers.filter(c => 
    c.name?.toLowerCase().includes(search.toLowerCase()) || 
    c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Customers - ARD Eco Organics">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 0.5 }}>
            Customers
          </Typography>
          <Typography color="text.secondary">
            View customer profiles and manage accounts.
          </Typography>
        </Box>
      </Box>

      <Paper elevation={0} sx={{ borderRadius: '24px', border: '1px solid #eee', overflow: 'hidden' }}>
        <Box sx={{ p: 2, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'space-between', alignItems: { xs: 'stretch', sm: 'center' }, borderBottom: '1px solid #eee', bgcolor: '#fff' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f5f5f5', borderRadius: '50px', px: 2, py: 0.5, flexGrow: 1, maxWidth: { sm: '400px' }, transition: 'all 0.2s', '&:focus-within': { bgcolor: '#fff', boxShadow: '0 0 0 2px #fab700' } }}>
            <SearchRoundedIcon sx={{ color: '#999', mr: 1, fontSize: 20 }} />
            <InputBase 
              placeholder="Search by name or email..." 
              sx={{ width: '100%', fontSize: '0.9rem' }} 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton sx={{ border: '1px solid #eee', borderRadius: '12px' }}>
              <FilterListRoundedIcon sx={{ fontSize: 20 }} />
            </IconButton>
            <IconButton sx={{ border: '1px solid #eee', borderRadius: '12px' }}>
              <FileDownloadRoundedIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Box>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 800 }}>
            <TableHead sx={{ bgcolor: '#f9f9f9' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: '#666', borderBottom: '1px solid #eee' }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666', borderBottom: '1px solid #eee' }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666', borderBottom: '1px solid #eee' }}>Phone</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666', borderBottom: '1px solid #eee' }}>Location</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666', borderBottom: '1px solid #eee' }}>Joined</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666', borderBottom: '1px solid #eee' }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                    <Typography color="text.secondary">Loading customers...</Typography>
                  </TableCell>
                </TableRow>
              ) : filteredCustomers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                    <Typography color="text.secondary">No customers found.</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCustomers.map((customer) => (
                  <TableRow key={customer._id} sx={{ '&:hover': { bgcolor: '#fbfbfb' } }}>
                    <TableCell sx={{ borderBottom: '1px solid #eee' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar src={customer.profilePicture || ''} alt={customer.name} sx={{ width: 40, height: 40, bgcolor: '#1a1a1a', fontWeight: 700, fontSize: '1.2rem' }}>
                          {customer.name?.charAt(0).toUpperCase()}
                        </Avatar>
                        <Typography sx={{ fontWeight: 600 }}>{customer.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ borderBottom: '1px solid #eee' }}>{customer.email}</TableCell>
                    <TableCell sx={{ borderBottom: '1px solid #eee' }}>{customer.phoneNumber || 'N/A'}</TableCell>
                    <TableCell sx={{ borderBottom: '1px solid #eee' }}>
                      {customer.address ? `${customer.address.city || ''}${customer.address.city && customer.address.state ? ', ' : ''}${customer.address.state || ''}` || 'N/A' : 'N/A'}
                    </TableCell>
                    <TableCell sx={{ borderBottom: '1px solid #eee', color: 'text.secondary' }}>
                      {new Date(customer.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell sx={{ borderBottom: '1px solid #eee' }}>
                      <Chip 
                        label={customer.isVerified ? "Verified" : "Unverified"} 
                        size="small" 
                        sx={{ 
                          bgcolor: customer.isVerified ? '#e8f5e9' : '#fff3e0', 
                          color: customer.isVerified ? '#2e7d32' : '#ed6c02',
                          fontWeight: 600,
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
    </AdminLayout>
  );
}
