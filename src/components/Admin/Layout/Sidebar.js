import React from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider, IconButton, useTheme } from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import ReviewsRoundedIcon from '@mui/icons-material/ReviewsRounded';
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import Link from 'next/link';
import { useRouter } from 'next/router';

const drawerWidth = 260;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardRoundedIcon />, path: '/admin/dashboard' },
  { text: 'Orders', icon: <ShoppingCartRoundedIcon />, path: '/admin/orders' },
  { text: 'Products', icon: <Inventory2RoundedIcon />, path: '/admin/products' },
  { text: 'Categories', icon: <CategoryRoundedIcon />, path: '/admin/categories' },
  { text: 'Inventory', icon: <Inventory2RoundedIcon />, path: '/admin/inventory' },
  { text: 'Customers', icon: <PeopleRoundedIcon />, path: '/admin/customers' },
  { text: 'Coupons', icon: <LocalOfferRoundedIcon />, path: '/admin/coupons' },
  { text: 'Content', icon: <ArticleRoundedIcon />, path: '/admin/content' },
  { text: 'Reports', icon: <AssessmentRoundedIcon />, path: '/admin/reports' },
  { text: 'Settings', icon: <SettingsRoundedIcon />, path: '/admin/settings' },
];

export default function Sidebar({ mobileOpen, handleDrawerToggle }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    router.push('/admin/login');
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#fdfdfd' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', letterSpacing: '-0.5px' }}>
          ARD <span style={{ color: '#4caf50' }}>Eco</span>
        </Typography>
        <IconButton onClick={handleDrawerToggle} sx={{ display: { sm: 'none' } }}>
          <ChevronLeftIcon />
        </IconButton>
      </Box>
      <Divider sx={{ borderStyle: 'dashed', mx: 2 }} />
      <List sx={{ px: 2, py: 2, flex: 1, overflowY: 'auto' }}>
        {menuItems.map((item) => {
          const isActive = router.pathname.startsWith(item.path);
          return (
            <Link href={item.path} key={item.text} passHref style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  selected={isActive}
                  sx={{
                    borderRadius: '12px',
                    transition: 'all 0.2s',
                    '&.Mui-selected': {
                      bgcolor: '#1a1a1a',
                      color: '#fff',
                      '&:hover': { bgcolor: '#333' },
                    },
                    '&:hover': {
                      bgcolor: 'rgba(0,0,0,0.04)',
                    }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: isActive ? '#fff' : '#666' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: isActive ? 700 : 500 }} 
                  />
                </ListItemButton>
              </ListItem>
            </Link>
          );
        })}
      </List>
      <Box sx={{ p: 2 }}>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: '12px', color: '#d32f2f', '&:hover': { bgcolor: 'rgba(211, 47, 47, 0.08)' } }}>
            <ListItemIcon sx={{ minWidth: 40, color: '#d32f2f' }}>
              <LogoutRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none', boxShadow: '4px 0 24px rgba(0,0,0,0.05)' },
        }}
      >
        {drawerContent}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid #eee', bgcolor: '#fdfdfd' },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
