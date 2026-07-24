import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Box, InputBase, Badge, Avatar, Menu, MenuItem, Typography, Divider } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { useRouter } from 'next/router';

const drawerWidth = 260;

export default function Topbar({ handleDrawerToggle }) {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchorEl, setNotifAnchorEl] = useState(null);

  // Mock Notifications
  const notifications = [
    { id: 1, text: "New Order #1024 Placed", time: "5m ago" },
    { id: 2, text: "Stock running low: Coconut Oil", time: "1h ago" },
  ];

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleProfileMenuClose = () => setAnchorEl(null);
  
  const handleNotifMenuOpen = (event) => setNotifAnchorEl(event.currentTarget);
  const handleNotifMenuClose = () => setNotifAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    router.push('/admin/login');
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
        bgcolor: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #eee',
        color: '#1a1a1a'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuRoundedIcon />
          </IconButton>
          
          {/* Global Search */}
          <Box sx={{ 
            display: { xs: 'none', md: 'flex' }, 
            alignItems: 'center', 
            bgcolor: '#f5f5f5', 
            borderRadius: '50px', 
            px: 2, 
            py: 0.5,
            width: '300px',
            transition: 'all 0.2s',
            '&:focus-within': { bgcolor: '#fff', boxShadow: '0 0 0 2px #fab700' }
          }}>
            <SearchRoundedIcon sx={{ color: '#999', mr: 1, fontSize: 20 }} />
            <InputBase placeholder="Search orders, products..." sx={{ width: '100%', fontSize: '0.9rem' }} />
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton onClick={handleNotifMenuOpen}>
            <Badge badgeContent={notifications.length} color="error" sx={{ '& .MuiBadge-badge': { right: 2, top: 2 } }}>
              <NotificationsRoundedIcon sx={{ color: '#666' }} />
            </Badge>
          </IconButton>

          <Menu
            anchorEl={notifAnchorEl}
            open={Boolean(notifAnchorEl)}
            onClose={handleNotifMenuClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{ elevation: 3, sx: { mt: 1, borderRadius: '12px', minWidth: 250, p: 1 } }}
          >
            <Typography variant="subtitle2" sx={{ px: 2, py: 1, fontWeight: 700 }}>Notifications</Typography>
            <Divider sx={{ mb: 1 }} />
            {notifications.map((n) => (
              <MenuItem key={n.id} onClick={handleNotifMenuClose} sx={{ borderRadius: '8px', mb: 0.5 }}>
                <Box>
                  <Typography variant="body2">{n.text}</Typography>
                  <Typography variant="caption" color="text.secondary">{n.time}</Typography>
                </Box>
              </MenuItem>
            ))}
          </Menu>

          <IconButton onClick={handleProfileMenuOpen} sx={{ p: 0.5, ml: 1, border: '2px solid transparent', '&:hover': { borderColor: '#eee' } }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: '#1a1a1a', fontSize: '0.9rem', fontWeight: 700 }}>A</Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileMenuClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{ elevation: 3, sx: { mt: 1, borderRadius: '12px', minWidth: 200, p: 1 } }}
          >
            <Box sx={{ px: 2, py: 1, mb: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Admin User</Typography>
              <Typography variant="caption" color="text.secondary">admin@ard.com</Typography>
            </Box>
            <Divider sx={{ mb: 1 }} />
            <MenuItem onClick={() => { router.push('/admin/settings'); handleProfileMenuClose(); }} sx={{ borderRadius: '8px' }}>
              <SettingsRoundedIcon sx={{ mr: 1, fontSize: 20, color: '#666' }} /> Settings
            </MenuItem>
            <MenuItem onClick={handleLogout} sx={{ color: '#d32f2f', borderRadius: '8px' }}>
              <LogoutRoundedIcon sx={{ mr: 1, fontSize: 20 }} /> Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
