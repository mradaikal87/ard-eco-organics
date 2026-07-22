import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Button,
  Drawer, List, ListItem, ListItemIcon, ListItemText,
  AppBar, Toolbar, IconButton, Grid, Card, CardContent,
  Dialog, DialogTitle, DialogContent, DialogActions, Autocomplete
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import InventoryIcon from '@mui/icons-material/Inventory';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import SaveIcon from '@mui/icons-material/Save';
import EditIcon from '@mui/icons-material/Edit';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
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
    title: '', slug: '', category: 'coconut', price: '', weight: '', content: '', image: ''
  });

  // Edit Product Modal State
  const [openEditModal, setOpenEditModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [editImageFile, setEditImageFile] = useState(null);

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
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const resOrders = await fetch('/api/orders');
      if (resOrders.ok) {
        const data = await resOrders.json();
        setOrders(data);
        processMetrics(data);
      }

      const resProducts = await fetch('/api/admin/products');
      if (resProducts.ok) {
        setProducts(await resProducts.json());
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
      let finalImageUrl = productToSave.image;

      // Upload new image if selected
      if (editImageFile) {
        finalImageUrl = await uploadImage(editImageFile);
      }

      // Create a clean object of updated data
      const updatedData = { ...productToSave, image: finalImageUrl };
      delete updatedData.filePath; // Don't save filePath in frontmatter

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
      let finalImageUrl = newProduct.image;

      if (imageFile) {
        finalImageUrl = await uploadImage(imageFile);
      }

      const productDataToSave = { ...newProduct, image: finalImageUrl };

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productDataToSave)
      });
      if (res.ok) {
        alert('Product added successfully!');
        setOpenAddModal(false);
        setImageFile(null);
        setNewProduct({ title: '', slug: '', category: 'coconut', price: '', weight: '', content: '', image: '' });
        fetchData(); // refresh products
      } else {
        alert('Failed to add product');
      }
    } catch (err) {
      alert('Error adding product');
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
      bgcolor: '#f4f6f8',
      backgroundImage: `linear-gradient(rgba(244, 246, 248, 0.9), rgba(244, 246, 248, 0.95)), url('/images/contact-bg.png')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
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
          <Typography variant="h6" noWrap component="div" fontWeight="600">
            {activeView}
          </Typography>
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
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                  <Button variant="contained" color="primary" onClick={() => setOpenAddModal(true)}>
                    + Add Product
                  </Button>
                </Box>
                <Paper elevation={0} sx={{ borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
                  <TableContainer>
                    <Table>
                      <TableHead sx={{ bgcolor: '#f9fafa' }}>
                        <TableRow>
                          <TableCell><strong>Product Title</strong></TableCell>
                          <TableCell><strong>File Path</strong></TableCell>
                          <TableCell><strong>Weight / Qty</strong></TableCell>
                          <TableCell><strong>Price (₹)</strong></TableCell>
                          <TableCell><strong>Actions</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {products.length === 0 ? (
                          <TableRow><TableCell colSpan={5} align="center">No products found.</TableCell></TableRow>
                        ) : (
                          products.map((product, idx) => (
                            <TableRow key={idx} hover>
                              <TableCell>{product.Title || product.title}</TableCell>
                              <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{product.filePath}</TableCell>
                              <TableCell>{product.weight}</TableCell>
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
                                <Button 
                                  variant="outlined" 
                                  size="small" 
                                  startIcon={<EditIcon />}
                                  onClick={() => {
                                    setEditProduct({ ...product, title: product.Title || product.title || '' });
                                    setOpenEditModal(true);
                                  }}
                                  sx={{ mr: 1, mb: 1 }}
                                >
                                  Edit Details
                                </Button>
                                <Button 
                                  variant="contained" 
                                  size="small" 
                                  startIcon={<SaveIcon />}
                                  onClick={() => handleSaveProduct(product)}
                                  sx={{ bgcolor: '#2e7d32', '&:hover': { bgcolor: '#1b5e20' }, mb: 1, mr: 1 }}
                                >
                                  Quick Save Price
                                </Button>
                                <Button 
                                  variant="outlined" 
                                  size="small" 
                                  startIcon={<OpenInNewIcon />}
                                  href={`/product/${product.slug || product.filePath.split(/[\\/]/).pop().replace('.md', '')}`}
                                  target="_blank"
                                  sx={{ mb: 1 }}
                                >
                                  View Live
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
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
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Price (₹)" type="number"
                value={newProduct.price} 
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Weight/Qty (e.g. 1kg)" 
                value={newProduct.weight} 
                onChange={(e) => setNewProduct({...newProduct, weight: e.target.value})} 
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
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Price (₹)" type="number"
                  value={editProduct.price} 
                  onChange={(e) => setEditProduct({...editProduct, price: e.target.value})} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Weight/Qty (e.g. 1kg)" 
                  value={editProduct.weight} 
                  onChange={(e) => setEditProduct({...editProduct, weight: e.target.value})} 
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
                    <Typography variant="body2">Current: {editProduct.image}</Typography>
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
