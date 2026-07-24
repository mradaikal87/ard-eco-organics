import React from 'react';
import { Typography, Box, Paper } from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';

export default function AdminContent() {
  return (
    <AdminLayout title="Content - ARD Eco Organics">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 0.5 }}>
          Content Management
        </Typography>
        <Typography color="text.secondary">
          Manage your homepage, about page, and text content.
        </Typography>
      </Box>
      <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee', textAlign: 'center', py: 10 }}>
        <Typography variant="h6" color="text.secondary">Content module is coming soon.</Typography>
      </Paper>
    </AdminLayout>
  );
}
