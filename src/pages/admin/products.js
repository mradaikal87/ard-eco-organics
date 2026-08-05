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
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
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
  const [isEditing, setIsEditing] = useState(false);
  const [currentFilePath, setCurrentFilePath] = useState(null);

  const [formData, setFormData] = useState({
    title: '', slug: '', category: 'coconut', mrp: '', price: '', stock: '', weight: '', content: '', featuredImage: ''
  });

  const [existingImages, setExistingImages] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchExistingImages();
  }, []);

  const fetchExistingImages = async () => {
    try {
      const res = await fetch('/api/admin/existing-images');
      if (res.ok) {
        const data = await res.json();
        setExistingImages(data);
      }
    } catch (e) {
      console.error("Error fetching existing images:", e);
    }
  };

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

  const filteredProducts = products.filter(p => {
    const searchLower = search.toLowerCase();
    const titleMatch = p.title ? p.title.toLowerCase().includes(searchLower) : false;
    const categoryMatch = p.category ? p.category.toLowerCase().includes(searchLower) : false;
    return titleMatch || categoryMatch;
  });

  const handleOpenModal = () => {
    setFormData({ title: '', slug: '', category: 'coconut', mrp: '', price: '', stock: '', weight: '', content: '', featuredImage: '' });
    setIsEditing(false);
    setCurrentFilePath(null);
    setTabValue(0);
    setModalOpen(true);
  };

  const handleEdit = (p) => {
    setFormData({ 
      title: p.title || '', 
      slug: p.slug || '', 
      category: p.category || 'coconut', 
      mrp: p.mrp || '',
      price: p.price || '', 
      stock: p.stock || '', 
      weight: p.weight || '', 
      content: p.content || '',
      featuredImage: p.featuredImage || p.image || ''
    });
    setIsEditing(true);
    setCurrentFilePath(p.filePath);
    setTabValue(0);
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. Instant Data URL conversion for reliable client-side preview & saving
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFormData((prev) => ({ ...prev, featuredImage: event.target.result }));
      }
    };
    reader.readAsDataURL(file);

    // 2. Attempt server storage upload
    const formDataUpload = new FormData();
    formDataUpload.append('image', file);

    try {
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formDataUpload,
      });

      if (res.ok) {
        const data = await res.json();
        if (data.imageUrl) {
          setFormData((prev) => ({ ...prev, featuredImage: data.imageUrl }));
        }
      }
    } catch (error) {
      console.warn("Server upload notice (using Data URL):", error);
    } finally {
      e.target.value = '';
    }
  };

  const handleDelete = async (filePath) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch('/api/admin/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath })
      });
      if (res.ok) fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleSaveProduct = async () => {
    try {
      let res;
      if (isEditing) {
        res = await fetch('/api/admin/products', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filePath: currentFilePath, updatedData: formData })
        });
      } else {
        res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }
      if (res.ok) {
        setModalOpen(false);
        fetchProducts();
      }
    } catch (error) {
      console.error("Error saving product:", error);
    }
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
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>MRP</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Offer Price</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Stock</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: '#666' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} align="center" sx={{ py: 4 }}>Loading products...</TableCell></TableRow>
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
                  <TableCell sx={{ fontWeight: 500, color: '#999', textDecoration: 'line-through' }}>
                    {p.mrp ? `₹${p.mrp}` : '-'}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                    ₹{p.price}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: Number(p.stock) < 10 ? '#f44336' : 'inherit' }}>{p.stock}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" sx={{ mr: 1 }} onClick={() => handleEdit(p)}><EditRoundedIcon fontSize="small" /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(p.filePath)}><DeleteRoundedIcon fontSize="small" /></IconButton>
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
                {/* Device Image Select & Upload Section */}
                <Grid item xs={12}>
                  <Paper elevation={0} sx={{ p: 3, border: '2px dashed #fab700', borderRadius: '16px', bgcolor: '#fffdf5', textAlign: 'center' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1a1a1a', mb: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                      <CloudUploadRoundedIcon sx={{ color: '#fab700' }} /> Product Image (Select from Device)
                    </Typography>

                    {formData.featuredImage ? (
                      <Box sx={{ my: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <img 
                          src={formData.featuredImage} 
                          alt="Selected Product" 
                          style={{ maxWidth: '100%', maxHeight: 180, borderRadius: '12px', objectFit: 'contain', border: '1px solid #eee', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} 
                        />
                        <Chip 
                          label={`Image Ready (${formData.featuredImage.slice(0, 35)}...)`} 
                          size="small" 
                          onDelete={() => setFormData(prev => ({ ...prev, featuredImage: '' }))}
                          sx={{ mt: 1.5, bgcolor: '#fff', fontWeight: 700, borderColor: '#fab700' }}
                          variant="outlined"
                        />
                      </Box>
                    ) : (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 500 }}>
                        Click below to choose an image from your computer or mobile phone.
                      </Typography>
                    )}

                    <Button
                      variant="contained"
                      component="label"
                      startIcon={<CloudUploadRoundedIcon />}
                      sx={{
                        bgcolor: '#fab700',
                        color: '#1a1a1a',
                        px: 4, py: 1.5,
                        borderRadius: '12px',
                        fontWeight: 800,
                        fontSize: '0.95rem',
                        textTransform: 'none',
                        boxShadow: '0 4px 12px rgba(250, 183, 0, 0.3)',
                        '&:hover': { bgcolor: '#e5a700' }
                      }}
                    >
                      {formData.featuredImage ? 'Change Image from Device' : 'Select Image from Device'}
                      <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                    </Button>
                  </Paper>
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField 
                    fullWidth 
                    label="Product Title" 
                    value={formData.title} 
                    onChange={(e) => {
                      const newTitle = e.target.value;
                      const autoSlug = newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                      setFormData(prev => ({ ...prev, title: newTitle, slug: isEditing ? prev.slug : autoSlug }));
                    }} 
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="URL Slug" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="Category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth multiline rows={4} label="Description" value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value={tabValue} index={1}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={3}>
                  <TextField fullWidth type="number" label="MRP (₹)" value={formData.mrp} onChange={(e) => setFormData({...formData, mrp: e.target.value})} />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField fullWidth type="number" label="Offer Price (₹)" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField fullWidth type="number" label="Stock Quantity" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField fullWidth label="Weight (e.g. 500ml)" value={formData.weight} onChange={(e) => setFormData({...formData, weight: e.target.value})} />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#1a1a1a' }}>
                    1. Select Image Path from Server:
                  </Typography>
                  <Autocomplete
                    options={existingImages}
                    value={formData.featuredImage || null}
                    onChange={(e, newValue) => {
                      if (newValue) {
                        setFormData((prev) => ({ ...prev, featuredImage: newValue }));
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select Existing Image Path"
                        placeholder="Choose from /images/product/..."
                        sx={{ bgcolor: '#fff' }}
                      />
                    )}
                  />
                </Grid>

                {existingImages.length > 0 && (
                  <Grid item xs={12}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 1 }}>
                      Or click an image path from gallery below:
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1.5, overflowX: 'auto', pb: 1 }}>
                      {existingImages.map((imgPath) => (
                        <Paper
                          key={imgPath}
                          elevation={0}
                          onClick={() => setFormData((prev) => ({ ...prev, featuredImage: imgPath }))}
                          sx={{
                            p: 0.5,
                            border: formData.featuredImage === imgPath ? '2px solid #fab700' : '1px solid #eee',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            bgcolor: formData.featuredImage === imgPath ? '#fff9e6' : '#fff',
                            minWidth: 80,
                            height: 80,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.2s',
                            '&:hover': { transform: 'scale(1.05)', borderColor: '#fab700' }
                          }}
                        >
                          <img src={imgPath} alt="Product" style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '8px', objectFit: 'contain' }} />
                        </Paper>
                      ))}
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#1a1a1a' }}>
                    2. Or Enter Custom Path / URL:
                  </Typography>
                  <TextField 
                    fullWidth 
                    label="Image URL or Path" 
                    value={formData.featuredImage || ''} 
                    onChange={(e) => setFormData({...formData, featuredImage: e.target.value})} 
                    placeholder="e.g. /images/product/ard-coco-oil.png or paste any image URL"
                    helperText="Selected or uploaded path will automatically populate here"
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#1a1a1a' }}>
                    3. Or Upload New File from Device:
                  </Typography>
                  <Box sx={{ p: 3, border: '2px dashed #ccc', borderRadius: '16px', textAlign: 'center', bgcolor: '#fafafa' }}>
                    {formData.featuredImage ? (
                      <Box sx={{ mb: 2 }}>
                        <img 
                          src={formData.featuredImage} 
                          alt="Product Preview" 
                          style={{ maxWidth: '100%', maxHeight: 180, borderRadius: '12px', objectFit: 'contain', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }} 
                        />
                        <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1, fontWeight: 600 }}>
                          Active Path: {formData.featuredImage.slice(0, 50)}...
                        </Typography>
                      </Box>
                    ) : (
                      <Typography color="text.secondary" sx={{ mb: 2, fontWeight: 500 }}>
                        No product image selected yet
                      </Typography>
                    )}
                    <Button 
                      variant="contained" 
                      component="label" 
                      sx={{ 
                        textTransform: 'none', 
                        fontWeight: 700, 
                        borderRadius: '12px', 
                        bgcolor: '#fab700', 
                        color: '#1a1a1a', 
                        px: 4, py: 1.5, 
                        fontSize: '1rem',
                        '&:hover': { bgcolor: '#e5a700' } 
                      }}
                    >
                      📁 Choose File from Device
                      <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </TabPanel>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #eee' }}>
          <Button onClick={() => setModalOpen(false)} sx={{ color: '#666', fontWeight: 600 }}>Cancel</Button>
          <Button onClick={handleSaveProduct} variant="contained" sx={{ bgcolor: '#1a1a1a', borderRadius: '8px' }}>
            {isEditing ? 'Update Product' : 'Save Product'}
          </Button>
        </DialogActions>
      </Dialog>
    </AdminLayout>
  );
}
