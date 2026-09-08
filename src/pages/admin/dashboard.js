import { useState, useEffect } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';
import KPICards from '@/components/Admin/Dashboard/KPICards';
import SalesChart from '@/components/Admin/Dashboard/SalesChart';
import Head from 'next/head';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({ revenue: 0, totalOrders: 0, pendingOrders: 0, lowStock: 0 });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const resOrders = await fetch('/api/orders?t=' + Date.now());
      if (resOrders.ok) {
        const data = await resOrders.json();
        processMetrics(data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  const processMetrics = (data) => {
    let rev = 0;
    let pending = 0;
    const monthlySales = {};

    data.forEach(order => {
      if (order.status !== 'Cancelled') {
        rev += Number(order.amount);
        
        const d = new Date(order.date);
        const monthYear = d.toLocaleString('default', { month: 'short', year: 'numeric' });
        
        if (!monthlySales[monthYear]) monthlySales[monthYear] = 0;
        monthlySales[monthYear] += Number(order.amount);
      }

      if (order.status !== 'Delivered' && order.status !== 'Cancelled') pending++;
    });

    const cData = Object.keys(monthlySales).map(key => ({
      name: key,
      sales: monthlySales[key]
    })).reverse();

    setChartData(cData);
    setMetrics({
      revenue: rev,
      totalOrders: data.length,
      pendingOrders: pending,
      lowStock: 2 // Mocked for now until inventory module is built
    });
  };

  return (
    <AdminLayout title="Dashboard - ARD Eco Organics">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 0.5 }}>
            Overview
          </Typography>
          <Typography color="text.secondary">
            Here&apos;s what&apos;s happening with your store today.
          </Typography>
        </Box>
      </Box>

      {/* KPI Cards */}
      <KPICards metrics={metrics} />

      {/* Main Content Grid */}
      <Grid container spacing={4}>
        <Grid item xs={12} lg={8}>
          <SalesChart data={chartData} />
        </Grid>
        <Grid item xs={12} lg={4}>
          <Box sx={{ p: 4, bgcolor: '#fff', borderRadius: '24px', border: '1px solid #eee', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Recent Activity</Typography>
            <Typography variant="body2" color="text.secondary">Activity feed will be populated here.</Typography>
          </Box>
        </Grid>
      </Grid>
    </AdminLayout>
  );
}
