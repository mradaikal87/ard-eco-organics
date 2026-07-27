import React, { useState, useEffect } from 'react';
import { Typography, Box, Paper, Grid, TextField, Button, Snackbar, Alert, CircularProgress, Divider } from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [form, setForm] = useState({
    storeName: '',
    contactEmail: '',
    contactPhone: '',
    storeAddress: '',
    shippingFlatRate: 0,
    currency: 'INR'
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        setForm(data);
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error);
    }
    setLoading(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setSnackbar({ open: true, message: 'Settings saved successfully', severity: 'success' });
      } else {
        setSnackbar({ open: true, message: 'Failed to save settings', severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'An error occurred', severity: 'error' });
    }
    setSaving(false);
  };

  return (
    <AdminLayout title="Settings - ARD Eco Organics">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 0.5 }}>
          Settings
        </Typography>
        <Typography color="text.secondary">
          Configure store preferences, emails, and shipping.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee' }}>
          <form onSubmit={handleSave}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>General Store Information</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Store Name" 
                  value={form.storeName || ''} 
                  onChange={(e) => setForm({ ...form, storeName: e.target.value })} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Currency" 
                  value={form.currency || ''} 
                  onChange={(e) => setForm({ ...form, currency: e.target.value })} 
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Contact Details</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Contact Email" type="email"
                  value={form.contactEmail || ''} 
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Contact Phone" 
                  value={form.contactPhone || ''} 
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} 
                />
              </Grid>
              <Grid item xs={12}>
                <TextField 
                  fullWidth label="Store Physical Address" multiline rows={3}
                  value={form.storeAddress || ''} 
                  onChange={(e) => setForm({ ...form, storeAddress: e.target.value })} 
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Shipping Preferences</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Flat Rate Shipping Fee (₹)" type="number"
                  value={form.shippingFlatRate || 0} 
                  onChange={(e) => setForm({ ...form, shippingFlatRate: Number(e.target.value) })} 
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 5, display: 'flex', justifyContent: 'flex-end' }}>
              <Button 
                type="submit" 
                variant="contained" 
                disabled={saving}
                sx={{ bgcolor: '#1a1a1a', color: '#fff', borderRadius: '50px', px: 5, py: 1.5, fontWeight: 700, textTransform: 'none' }}
              >
                {saving ? 'Saving...' : 'Save Settings'}
              </Button>
            </Box>
          </form>
        </Paper>
      )}

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </AdminLayout>
  );
}
