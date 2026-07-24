import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Button,
  Drawer, List, ListItem, ListItemIcon, ListItemText,
  AppBar, Toolbar, IconButton, Grid, Card, CardContent,
  Dialog, DialogTitle, DialogContent, DialogActions, Autocomplete,
  Avatar, Badge, Menu, MenuItem, Divider, Tooltip as MuiTooltip, InputAdornment
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import InventoryIcon from '@mui/icons-material/Inventory';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import SaveIcon from '@mui/icons-material/Save';
import EditIcon from '@mui/icons-material/Edit';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import DeleteIcon from '@mui/icons-material/Delete';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const drawerWidth = 260;

export default function AdminDashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeView, setActiveView] = useState('Overview');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState([]);
  const [metrics, setMetrics] = useState({ revenue: 0, totalOrders: 0, avgValue: 0 });
  
  // Add Product Modal State
  const [openAddModal, setOpenAddModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [newProduct, setNewProduct] = useState({
    title: '', slug: '', category: 'coconut', price: '', weight: '', stock: '', content: '', featuredImage: ''
  });

  // Edit Product Modal State
  const [openEditModal, setOpenEditModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [editImageFile, setEditImageFile] = useState(null);

  // Search State
  const [productSearch, setProductSearch] = useState('');

  // Notification State
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const handleNotificationClick = (event) => {
    setNotificationAnchorEl(event.currentTarget);
    // Mark all as read (not new) when the menu opens
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, isNew: false }));
      localStorage.setItem('adminNotifications', JSON.stringify(updated));
      return updated;
    });
  };
  const handleNotificationClose = () => setNotificationAnchorEl(null);
  const handleNotificationRead = (index) => {
    const updated = [...notifications];
    updated.splice(index, 1);
    setNotifications(updated);
    localStorage.setItem('adminNotifications', JSON.stringify(updated));
    if (updated.length === 0) {
      setNotificationAnchorEl(null);
    }
  };

  const existingCategories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
  if (existingCategories.length === 0) {
    existingCategories.push('coconut', 'coconutOil', 'vermiCompost');
  }

  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem('isAdmin') !== 'true') {
      router.push('/admin/login');
    } else {
      fetchData();
      const storedNotifs = localStorage.getItem('adminNotifications');
      if (storedNotifs) {
        setNotifications(JSON.parse(storedNotifs));
      } else {
        setNotifications([
          { text: 'New order #1234 received', isNew: true },
          { text: 'Product "Coconut Oil" is low on stock', isNew: true },
          { text: 'New user registered', isNew: true }
        ]);
      }
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const resOrders = await fetch('/api/orders?t=' + Date.now());
      if (resOrders.ok) {
        const data = await resOrders.json();
        setOrders(data);
        processMetrics(data);
      }

      const resProducts = await fetch('/api/admin/products?t=' + Date.now());
      if (resProducts.ok) {
        const pData = await resProducts.json();
        // Sort products by category
        pData.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
        setProducts(pData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  const processMetrics = (data) => {
    let rev = 0;
    const monthlySales = {};

    data.forEach(order => {
      rev += Number(order.amount);
      const d = new Date(order.date);
      const monthYear = d.toLocaleString('default', { month: 'short', year: 'numeric' });
      
      if (!monthlySales[monthYear]) {
        monthlySales[monthYear] = 0;
      }
      monthlySales[monthYear] += Number(order.amount);
    });

    const cData = Object.keys(monthlySales).map(key => ({
      name: key,
      sales: monthlySales[key]
    })).reverse(); // Assuming orders are fetched latest first

    setChartData(cData);
    setMetrics({
      revenue: rev,
      totalOrders: data.length,
      avgValue: data.length > 0 ? (rev / data.length) : 0
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    router.push('/admin/login');
  };

  const handlePriceChange = (index, value) => {
    const updatedProducts = [...products];
    updatedProducts[index].price = value;
    setProducts(updatedProducts);
  };

  const handleStockChange = (index, value) => {
    const updatedProducts = [...products];
    updatedProducts[index].stock = value;
    setProducts(updatedProducts);
  };

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const res = await fetch('/api/admin/upload-image', {
      method: 'POST',
      body: formData
    });
    
    if (res.ok) {
      const data = await res.json();
      return data.imageUrl;
    }
    throw new Error('Image upload failed');
  };

  const handleSaveProduct = async (productToSave) => {
    try {
      let finalImageUrl = productToSave.featuredImage || productToSave.image;

      // Upload new image if selected
      if (editImageFile) {
        finalImageUrl = await uploadImage(editImageFile);
      }

      // Create a clean object of updated data
      const updatedData = { ...productToSave, featuredImage: finalImageUrl };
      delete updatedData.filePath; // Don't save filePath in frontmatter
      delete updatedData.image; // Cleanup old image key

      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filePath: productToSave.filePath,
          updatedData
        })
      });
      if (res.ok) {
        alert('Product updated successfully!');
        setOpenEditModal(false);
        setEditImageFile(null);
        fetchData(); // Refresh list to get updated frontmatter
      } else {
        alert('Failed to update product');
      }
    } catch (err) {
      alert('Error updating product');
    }
  };

  const handleAddProduct = async () => {
    try {
      let finalImageUrl = newProduct.featuredImage || newProduct.image;

      if (imageFile) {
        finalImageUrl = await uploadImage(imageFile);
      }

      const productDataToSave = { ...newProduct, featuredImage: finalImageUrl };
      delete productDataToSave.image;

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productDataToSave)
      });
      if (res.ok) {
        alert('Product added successfully!');
        setOpenAddModal(false);
        setImageFile(null);
        setNewProduct({ title: '', slug: '', category: 'coconut', price: '', weight: '', stock: '', content: '', featuredImage: '' });
        fetchData(); // refresh products
      } else {
        alert('Failed to add product');
      }
    } catch (err) {
      alert('Error adding product');
    }
  };

  const handleDeleteProduct = async (productToDelete) => {
    if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      return;
    }
    try {
      const res = await fetch('/api/admin/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath: productToDelete.filePath })
      });
      if (res.ok) {
        alert('Product deleted successfully!');
        fetchData(); // refresh products
      } else {
        alert('Failed to delete product');
      }
    } catch (err) {
      alert('Error deleting product');
    }
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: 'Overview', icon: <DashboardIcon /> },
    { text: 'Orders', icon: <ShoppingCartIcon /> },
    { text: 'Products', icon: <InventoryIcon /> },
  ];

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2, pb: 4, pt: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: '#2e7d32' }}>
          ARD ADMIN
        </Typography>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem 
            button 
            key={item.text} 
            onClick={() => setActiveView(item.text)}
            sx={{
              bgcolor: activeView === item.text ? 'rgba(46, 125, 50, 0.1)' : 'transparent',
              borderRight: activeView === item.text ? '4px solid #2e7d32' : '4px solid transparent',
              '&:hover': { bgcolor: 'rgba(46, 125, 50, 0.05)' }
            }}
          >
            <ListItemIcon sx={{ color: activeView === item.text ? '#2e7d32' : 'inherit' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} sx={{ color: activeView === item.text ? '#2e7d32' : 'inherit' }} />
          </ListItem>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <List>
        <ListItem button onClick={handleLogout} sx={{ '&:hover': { bgcolor: '#ffebee' } }}>
          <ListItemIcon sx={{ color: '#d32f2f' }}><LogoutIcon /></ListItemIcon>
          <ListItemText primary="Logout" sx={{ color: '#d32f2f' }} />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ 
      display: 'flex', 
      minHeight: '100vh', 
      bgcolor: '#f8fafc',
      backgroundImage: 'radial-gradient(at 0% 0%, hsla(145, 50%, 92%, 1) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(210, 40%, 95%, 1) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(145, 30%, 95%, 1) 0px, transparent 50%)',
    }}>
      {/* AppBar */}
      <AppBar 
        position="fixed" 
        sx={{ 
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: '#fff',
          color: '#333',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" fontWeight="600" sx={{ flexGrow: 1 }}>
            {activeView}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton color="inherit" aria-label="notifications" onClick={handleNotificationClick}>
              <Badge badgeContent={notifications.filter(n => n.isNew).length} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            
            <Menu
              anchorEl={notificationAnchorEl}
              open={Boolean(notificationAnchorEl)}
              onClose={handleNotificationClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              PaperProps={{
                elevation: 3,
                sx: { mt: 1.5, minWidth: 200 }
              }}
            >
              {notifications.length === 0 ? (
                <MenuItem onClick={handleNotificationClose}>No new notifications</MenuItem>
              ) : (
                notifications.map((notif, idx) => (
                  <Box key={idx}>
                    <MenuItem onClick={() => handleNotificationRead(idx)}>
                      <Typography variant="body2">{notif.text}</Typography>
                    </MenuItem>
                    {idx < notifications.length - 1 && <Divider />}
                  </Box>
                ))
              )}
            </Menu>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={handleLogout}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: '#2e7d32' }}>A</Avatar>
              <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 600 }}>
                Admin User
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }} // Better open performance on mobile.
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid rgba(0,0,0,0.08)' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}>
        <Toolbar /> {/* Spacer for AppBar */}
        
        {loading ? (
          <Typography>Loading Data...</Typography>
        ) : (
          <>
            {/* OVERVIEW VIEW */}
            {activeView === 'Overview' && (
              <Box>
                <Grid container spacing={3} mb={4}>
                  <Grid item xs={12} sm={4}>
                    <Card elevation={0} sx={{ borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                      <CardContent>
                        <Typography color="text.secondary" variant="subtitle2" gutterBottom>Total Revenue</Typography>
                        <Typography variant="h4" fontWeight="bold">₹{metrics.revenue.toLocaleString()}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Card elevation={0} sx={{ borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                      <CardContent>
                        <Typography color="text.secondary" variant="subtitle2" gutterBottom>Total Orders</Typography>
                        <Typography variant="h4" fontWeight="bold">{metrics.totalOrders}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Card elevation={0} sx={{ borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                      <CardContent>
                        <Typography color="text.secondary" variant="subtitle2" gutterBottom>Avg. Order Value</Typography>
                        <Typography variant="h4" fontWeight="bold">₹{Math.round(metrics.avgValue).toLocaleString()}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>

                <Paper elevation={0} sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                  <Typography variant="h6" mb={3} fontWeight="bold">Monthly Sales Flow</Typography>
                  <Box sx={{ width: '100%', height: 350 }}>
                    <ResponsiveContainer>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip 
                          cursor={{ fill: 'rgba(46, 125, 50, 0.05)' }}
                          contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Bar dataKey="sales" fill="#2e7d32" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </Paper>
              </Box>
            )}

            {/* ORDERS VIEW */}
            {activeView === 'Orders' && (
              <Paper elevation={0} sx={{ borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
                <TableContainer>
                  <Table>
                    <TableHead sx={{ bgcolor: '#f9fafa' }}>
                      <TableRow>
                        <TableCell><strong>Order ID</strong></TableCell>
                        <TableCell><strong>Date</strong></TableCell>
                        <TableCell><strong>Customer</strong></TableCell>
                        <TableCell><strong>Email</strong></TableCell>
                        <TableCell><strong>Amount (₹)</strong></TableCell>
                        <TableCell><strong>Status</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {orders.length === 0 ? (
                        <TableRow><TableCell colSpan={6} align="center">No orders found.</TableCell></TableRow>
                      ) : (
                        orders.map((order, idx) => (
                          <TableRow key={idx} hover>
                            <TableCell sx={{ fontSize: '0.85rem' }}>{order.orderId}</TableCell>
                            <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                            <TableCell>{order.customerName}</TableCell>
                            <TableCell>{order.email}</TableCell>
                            <TableCell>₹{order.amount}</TableCell>
                            <TableCell>
                              <Box sx={{ 
                                bgcolor: order.status === 'succeeded' ? '#e8f5e9' : '#ffebee',
                                color: order.status === 'succeeded' ? '#2e7d32' : '#c62828',
                                px: 1, py: 0.5, borderRadius: 1, display: 'inline-block', fontSize: '0.8rem'
                              }}>
                                {order.status}
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            )}

            {/* PRODUCTS VIEW */}
            {activeView === 'Products' && (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <TextField 
                    size="small" 
                    placeholder="Search products..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon fontSize="small" />
                        </InputAdornment>
                      )
                    }}
                    sx={{ width: { xs: '100%', sm: 300 }, bgcolor: '#fff', borderRadius: 1 }}
                  />
                  <Button variant="contained" color="primary" onClick={() => setOpenAddModal(true)}>
                    + Add Product
                  </Button>
                </Box>
                <Paper elevation={0} sx={{ borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
                  <TableContainer sx={{ maxHeight: 'calc(100vh - 220px)' }}>
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow sx={{ '& th': { bgcolor: '#f9fafa' } }}>
                          <TableCell><strong>Product Title</strong></TableCell>
                          <TableCell><strong>Category</strong></TableCell>
                          <TableCell><strong>Image</strong></TableCell>
                          <TableCell><strong>Weight / Qty</strong></TableCell>
                          <TableCell><strong>Stock</strong></TableCell>
                          <TableCell><strong>Price (₹)</strong></TableCell>
                          <TableCell><strong>Actions</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {products.length === 0 ? (
                          <TableRow><TableCell colSpan={5} align="center">No products found.</TableCell></TableRow>
                        ) : (
                          products.map((product, idx) => {
                            if (productSearch && !(product.Title || product.title || '').toLowerCase().includes(productSearch.toLowerCase())) {
                              return null;
                            }
                            return (
                              <TableRow key={idx} hover>
                              <TableCell>{product.Title || product.title}</TableCell>
                              <TableCell>
                                <Box sx={{ 
                                  bgcolor: '#e8eaf6', color: '#3f51b5', px: 1, py: 0.5, 
                                  borderRadius: 1, display: 'inline-block', fontSize: '0.75rem', fontWeight: 600,
                                  textTransform: 'uppercase'
                                }}>
                                  {product.category || 'Uncategorized'}
                                </Box>
                              </TableCell>
                              <TableCell>
                                {product.featuredImage || product.image ? (
                                  <img 
                                    src={product.featuredImage || product.image} 
                                    alt={product.Title || product.title} 
                                    style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }} 
                                  />
                                ) : (
                                  <Box sx={{ width: 40, height: 40, bgcolor: '#e0e0e0', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Typography variant="caption" color="text.secondary">No Img</Typography>
                                  </Box>
                                )}
                              </TableCell>
                              <TableCell>{product.weight}</TableCell>
                              <TableCell>
                                <TextField 
                                  size="small" 
                                  type="number" 
                                  value={product.stock !== undefined ? product.stock : ''}
                                  onChange={(e) => handleStockChange(idx, e.target.value)}
                                  sx={{ width: 80 }}
                                />
                              </TableCell>
                              <TableCell>
                                <TextField 
                                  size="small" 
                                  type="number" 
                                  value={product.price || ''}
                                  onChange={(e) => handlePriceChange(idx, e.target.value)}
                                  sx={{ width: 100 }}
                                />
                              </TableCell>
                              <TableCell>
                                <MuiTooltip title="Edit Details">
                                  <IconButton 
                                    color="primary"
                                    onClick={() => {
                                      setEditProduct({ ...product, title: product.Title || product.title || '' });
                                      setOpenEditModal(true);
                                    }}
                                  >
                                    <EditIcon />
                                  </IconButton>
                                </MuiTooltip>
                                
                                <MuiTooltip title="Quick Save Price & Stock">
                                  <IconButton 
                                    color="success"
                                    onClick={() => handleSaveProduct(product)}
                                  >
                                    <SaveIcon />
                                  </IconButton>
                                </MuiTooltip>
                                
                                <MuiTooltip title="View Live">
                                  <IconButton 
                                    color="info"
                                    href={`/product/${product.slug || product.filePath.split(/[\\/]/).pop().replace('.md', '')}`}
                                    target="_blank"
                                  >
                                    <OpenInNewIcon />
                                  </IconButton>
                                </MuiTooltip>
                                
                                <MuiTooltip title="Delete Product">
                                  <IconButton 
                                    color="error"
                                    onClick={() => handleDeleteProduct(product)}
                                  >
                                    <DeleteIcon />
                                  </IconButton>
                                </MuiTooltip>
                              </TableCell>
                            </TableRow>
                            );
                          })
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              </Box>
            )}
          </>
        )}
      </Box>

      {/* ADD PRODUCT MODAL */}
      <Dialog open={openAddModal} onClose={() => setOpenAddModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Product</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField 
                fullWidth label="Product Title" 
                value={newProduct.title} 
                onChange={(e) => setNewProduct({...newProduct, title: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Slug (e.g. fresh-coconut)" 
                value={newProduct.slug} 
                onChange={(e) => setNewProduct({...newProduct, slug: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Autocomplete
                freeSolo
                options={existingCategories}
                value={newProduct.category}
                onInputChange={(event, newInputValue) => {
                  setNewProduct({ ...newProduct, category: newInputValue });
                }}
                renderInput={(params) => <TextField {...params} label="Category (Select or Type New)" />}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField 
                fullWidth label="Price (₹)" type="number"
                value={newProduct.price} 
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField 
                fullWidth label="Weight/Qty (e.g. 1kg)" 
                value={newProduct.weight} 
                onChange={(e) => setNewProduct({...newProduct, weight: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField 
                fullWidth label="Stock" type="number"
                value={newProduct.stock} 
                onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button variant="outlined" component="label">
                  Upload Image
                  <input type="file" hidden accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
                </Button>
                {imageFile && <Typography variant="body2">{imageFile.name}</Typography>}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth label="Description / Content" 
                multiline rows={3}
                value={newProduct.content} 
                onChange={(e) => setNewProduct({...newProduct, content: e.target.value})} 
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddModal(false)}>Cancel</Button>
          <Button onClick={handleAddProduct} variant="contained" color="primary">Add Product</Button>
        </DialogActions>
      </Dialog>

      {/* EDIT PRODUCT MODAL */}
      <Dialog open={openEditModal} onClose={() => setOpenEditModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Product</DialogTitle>
        <DialogContent dividers>
          {editProduct && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField 
                  fullWidth label="Product Title" 
                  value={editProduct.title || editProduct.Title || ''} 
                  onChange={(e) => setEditProduct({...editProduct, title: e.target.value, Title: e.target.value})} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  freeSolo
                  options={existingCategories}
                  value={editProduct.category || ''}
                  onInputChange={(event, newInputValue) => {
                    setEditProduct({ ...editProduct, category: newInputValue });
                  }}
                  renderInput={(params) => <TextField {...params} label="Category" />}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField 
                  fullWidth label="Price (₹)" type="number"
                  value={editProduct.price || ''} 
                  onChange={(e) => setEditProduct({...editProduct, price: e.target.value})} 
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField 
                  fullWidth label="Weight/Qty (e.g. 1kg)" 
                  value={editProduct.weight || ''} 
                  onChange={(e) => setEditProduct({...editProduct, weight: e.target.value})} 
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField 
                  fullWidth label="Stock" type="number"
                  value={editProduct.stock !== undefined ? editProduct.stock : ''} 
                  onChange={(e) => setEditProduct({...editProduct, stock: e.target.value})} 
                />
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Button variant="outlined" component="label">
                    Upload New Image
                    <input type="file" hidden accept="image/*" onChange={(e) => setEditImageFile(e.target.files[0])} />
                  </Button>
                  {editImageFile ? (
                    <Typography variant="body2">{editImageFile.name}</Typography>
                  ) : (
                    <Typography variant="body2">Current: {editProduct.featuredImage || editProduct.image}</Typography>
                  )}
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditModal(false)}>Cancel</Button>
          <Button onClick={() => handleSaveProduct(editProduct)} variant="contained" color="primary">Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
