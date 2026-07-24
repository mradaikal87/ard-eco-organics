import { useState, useEffect } from 'react';
import { 
  Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  InputBase, IconButton, Button, Avatar, Chip, Dialog, DialogTitle, DialogContent, DialogActions,
  Grid, TextField, Autocomplete, Tabs, Tab
} from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import Head from 'next/head';

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const [formData, setFormData] = useState({
    title: '', slug: '', category: 'coconut', price: '', stock: '', weight: '', content: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products?t=' + Date.now());
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
    setLoading(false);
  };

  const filteredProducts = products.filter(p => 
    p.title?.toLowerCase().includes(search.toLowerCase()) || 
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenModal = () => {
    setFormData({ title: '', slug: '', category: 'coconut', price: '', stock: '', weight: '', content: '' });
    setTabValue(0);
    setModalOpen(true);
  };

  return (
    <AdminLayout title="Products - ARD Eco Organics">
      <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 0.5 }}>
            Products
          </Typography>
          <Typography color="text.secondary">
            Manage your catalog and inventory.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<AddRoundedIcon />}
          onClick={handleOpenModal}
          sx={{ bgcolor: '#1a1a1a', color: '#fff', borderRadius: '12px', px: 3, py: 1.5, textTransform: 'none', fontWeight: 700, '&:hover': { bgcolor: '#333' } }}
        >
          Add Product
        </Button>
      </Box>

      <Paper elevation={0} sx={{ borderRadius: '24px', border: '1px solid #eee', overflow: 'hidden' }}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', bgcolor: '#fff' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f5f5f5', borderRadius: '12px', px: 2, width: { xs: '100%', sm: 350 } }}>
            <SearchRoundedIcon sx={{ color: '#999', mr: 1, fontSize: 20 }} />
            <InputBase 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ width: '100%', fontSize: '0.9rem', py: 1 }} 
            />
          </Box>
        </Box>

        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#fbfbfb' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Product</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Stock</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: '#666' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={5} align="center" sx={{ py: 4 }}>Loading products...</TableCell></TableRow>
              ) : filteredProducts.map((p) => (
                <TableRow key={p.slug} hover sx={{ '&:last-child td': { border: 0 } }}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar src={p.featuredImage || p.image} variant="rounded" sx={{ width: 48, height: 48, borderRadius: '12px' }} />
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{p.title}</Typography>
                        <Typography variant="caption" color="text.secondary">{p.slug}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip label={p.category} size="small" sx={{ bgcolor: '#f5f5f5', fontWeight: 600, borderRadius: '8px' }} />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>₹{p.price}</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: Number(p.stock) < 10 ? '#f44336' : 'inherit' }}>{p.stock}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" sx={{ mr: 1 }}><EditRoundedIcon fontSize="small" /></IconButton>
                    <IconButton size="small" color="error"><DeleteRoundedIcon fontSize="small" /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Product Modal */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: '24px' } }}>
        <DialogTitle sx={{ fontWeight: 800, borderBottom: '1px solid #eee' }}>Product Configuration</DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 3, pt: 2, bgcolor: '#fbfbfb' }}>
            <Tabs value={tabValue} onChange={(e, val) => setTabValue(val)}>
              <Tab label="Basic Info" sx={{ textTransform: 'none', fontWeight: 600 }} />
              <Tab label="Pricing & Inventory" sx={{ textTransform: 'none', fontWeight: 600 }} />
              <Tab label="Images & SEO" sx={{ textTransform: 'none', fontWeight: 600 }} />
            </Tabs>
          </Box>
          <Box sx={{ px: 3, pb: 3 }}>
            <TabPanel value={tabValue} index={0}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Product Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="URL Slug" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth multiline rows={4} label="Description" value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value={tabValue} index={1}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth type="number" label="Price (₹)" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth type="number" label="Stock Quantity" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="Weight (e.g. 500ml)" value={formData.weight} onChange={(e) => setFormData({...formData, weight: e.target.value})} />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
              <Typography color="text.secondary">Upload functionality and SEO metadata goes here.</Typography>
            </TabPanel>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #eee' }}>
          <Button onClick={() => setModalOpen(false)} sx={{ color: '#666', fontWeight: 600 }}>Cancel</Button>
          <Button variant="contained" sx={{ bgcolor: '#1a1a1a', borderRadius: '8px' }}>Save Product</Button>
        </DialogActions>
      </Dialog>
    </AdminLayout>
  );
}
