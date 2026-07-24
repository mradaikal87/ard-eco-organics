import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded';
import WarningRoundedIcon from '@mui/icons-material/WarningRounded';

const KPICard = ({ title, value, trend, isPositive, icon, color }) => (
  <Paper elevation={0} sx={{ p: 3, borderRadius: '24px', border: '1px solid #eee', position: 'relative', overflow: 'hidden' }}>
    <Box sx={{ position: 'absolute', top: -20, right: -20, opacity: 0.1, color: color }}>
      {React.cloneElement(icon, { sx: { fontSize: 100 } })}
    </Box>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Box sx={{ p: 1, borderRadius: '12px', bgcolor: `${color}15`, color: color, mr: 2 }}>
        {icon}
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>{title}</Typography>
    </Box>
    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>
      {value}
    </Typography>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', color: isPositive ? '#4caf50' : '#f44336', bgcolor: isPositive ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)', px: 1, py: 0.5, borderRadius: '8px' }}>
        {isPositive ? <TrendingUpRoundedIcon sx={{ fontSize: 16, mr: 0.5 }} /> : <TrendingDownRoundedIcon sx={{ fontSize: 16, mr: 0.5 }} />}
        <Typography variant="caption" sx={{ fontWeight: 700 }}>{trend}</Typography>
      </Box>
      <Typography variant="caption" color="text.secondary">vs last month</Typography>
    </Box>
  </Paper>
);

export default function KPICards({ metrics }) {
  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} sm={6} md={3}>
        <KPICard 
          title="Total Revenue" 
          value={formatCurrency(metrics?.revenue || 0)} 
          trend="+12.5%" 
          isPositive={true} 
          icon={<AttachMoneyRoundedIcon />} 
          color="#4caf50" 
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KPICard 
          title="Total Orders" 
          value={metrics?.totalOrders || 0} 
          trend="+8.2%" 
          isPositive={true} 
          icon={<ShoppingCartRoundedIcon />} 
          color="#2196f3" 
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KPICard 
          title="Pending Fulfillment" 
          value={metrics?.pendingOrders || 0} 
          trend="-2.1%" 
          isPositive={false} 
          icon={<LocalShippingRoundedIcon />} 
          color="#fab700" 
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KPICard 
          title="Low Stock Alerts" 
          value={metrics?.lowStock || 0} 
          trend="+3" 
          isPositive={false} 
          icon={<WarningRoundedIcon />} 
          color="#f44336" 
        />
      </Grid>
    </Grid>
  );
}
