import { useState, useEffect } from 'react';
import { 
  Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  InputBase, IconButton, Button, Avatar, Chip, Dialog, DialogTitle, DialogContent, DialogActions,
  Grid, TextField, Autocomplete, Tabs, Tab, FormControl, Select, MenuItem
} from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import DragIndicatorRoundedIcon from '@mui/icons-material/DragIndicatorRounded';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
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
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [currentFilePath, setCurrentFilePath] = useState(null);
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState('');
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle | uploading | success | error
  const [uploadError, setUploadError] = useState('');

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

  const uniqueCategories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));

  const filteredProducts = products.filter(p => {
    const searchLower = search.toLowerCase();
    const titleMatch = p.title ? p.title.toLowerCase().includes(searchLower) : false;
    const searchCategoryMatch = p.category ? p.category.toLowerCase().includes(searchLower) : false;
    const matchesSearch = titleMatch || searchCategoryMatch;
    
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const handleOpenModal = () => {
    setFormData({ title: '', slug: '', category: 'coconut', mrp: '', price: '', stock: '', weight: '', content: '', featuredImage: '' });
    setIsEditing(false);
    setCurrentFilePath(null);
    setTabValue(0);
    setSaveError('');
    setSaveSuccess('');
    setUploadStatus('idle');
    setUploadError('');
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
    setSaveError('');
    setSaveSuccess('');
    setUploadStatus('idle');
    setUploadError('');
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadStatus('uploading');
    setUploadError('');

    // Show a local preview immediately using a temporary object URL
    const previewUrl = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, _previewUrl: previewUrl }));

    // Upload the file to Cloudinary via our API
    const formDataUpload = new FormData();
    formDataUpload.append('image', file);

    try {
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formDataUpload,
      });

      const data = await res.json();

      if (res.ok && data.imageUrl) {
        // Save the Cloudinary CDN URL as the featured image
        setFormData((prev) => ({ ...prev, featuredImage: data.imageUrl, _previewUrl: undefined }));
        setUploadStatus('success');
      } else {
        setUploadStatus('error');
        setUploadError(data.error || 'Upload failed. Please try again.');
        // Clear the preview since upload failed
        setFormData((prev) => ({ ...prev, _previewUrl: undefined }));
      }
    } catch (error) {
      setUploadStatus('error');
      setUploadError('Network error during upload. Check your connection.');
      setFormData((prev) => ({ ...prev, _previewUrl: undefined }));
    } finally {
      e.target.value = '';
      URL.revokeObjectURL(previewUrl);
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

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    
    const items = Array.from(filteredProducts);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedItems = items.map((item, index) => ({
      ...item,
      sortOrder: index
    }));

    const newProducts = [...products];
    updatedItems.forEach((item) => {
      const idx = newProducts.findIndex(p => p.slug === item.slug);
      if (idx !== -1) {
        newProducts[idx] = item;
      }
    });
    
    // Ensure newProducts remains sorted
    newProducts.sort((a, b) => {
      const orderA = a.sortOrder !== undefined ? Number(a.sortOrder) : 999;
      const orderB = b.sortOrder !== undefined ? Number(b.sortOrder) : 999;
      return orderA - orderB;
    });

    setProducts(newProducts);

    try {
      await fetch('/api/admin/products/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedSlugs: updatedItems.map(i => i.slug) })
      });
    } catch(err) {
      console.error('Failed to save order:', err);
    }
  };

  const handleSaveProduct = async () => {
    setSaveError('');
    setSaveSuccess('');

    // Guard: prevent saving a base64 data URL into the markdown file
    if (formData.featuredImage && formData.featuredImage.startsWith('data:')) {
      setSaveError('⚠️ Image upload is still in progress or failed. Please wait for the upload to complete or pick an existing image before saving.');
      return;
    }

    // Guard: if upload is in progress, wait
    if (uploadStatus === 'uploading') {
      setSaveError('⏳ Image is still uploading. Please wait before saving.');
      return;
    }

    try {
      let res;
      const dataToSave = { ...formData };
      delete dataToSave._previewUrl; // Remove temp preview field

      if (isEditing) {
        res = await fetch('/api/admin/products', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filePath: currentFilePath, updatedData: dataToSave })
        });
      } else {
        res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dataToSave)
        });
      }

      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        setSaveSuccess(data.message || 'Saved successfully. Changes will appear on the live site after the automatic redeploy (~1 minute).');
        fetchProducts();
        setTimeout(() => {
          setModalOpen(false);
          setSaveSuccess('');
        }, 2000);
      } else {
        const errData = await res.json();
        setSaveError(errData.message || 'Failed to save product. Please try again.');
      }
    } catch (error) {
      console.error("Error saving product:", error);
      setSaveError('Network error. Please check your connection and try again.');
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
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', bgcolor: '#fff', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: { xs: '100%', sm: 'auto' }, flexDirection: { xs: 'column', sm: 'row' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f5f5f5', borderRadius: '12px', px: 2, width: { xs: '100%', sm: 350 } }}>
              <SearchRoundedIcon sx={{ color: '#999', mr: 1, fontSize: 20 }} />
              <InputBase 
                placeholder="Search products..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ width: '100%', fontSize: '0.9rem', py: 1 }} 
              />
            </Box>
            <FormControl size="small" sx={{ minWidth: 150, width: { xs: '100%', sm: 'auto' } }}>
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                displayEmpty
                sx={{ borderRadius: '12px', bgcolor: '#f5f5f5', '& fieldset': { border: 'none' } }}
              >
                <MenuItem value="All">All Categories</MenuItem>
                {uniqueCategories.map(cat => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>

        <DragDropContext onDragEnd={onDragEnd}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#fbfbfb' }}>
                <TableRow>
                  <TableCell sx={{ width: 40 }}></TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#666' }}>Product</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#666' }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#666' }}>MRP</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#666' }}>Offer Price</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#666' }}>Stock</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: '#666' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <Droppable droppableId="productsList">
                {(provided) => (
                  <TableBody {...provided.droppableProps} ref={provided.innerRef}>
                    {loading ? (
                      <TableRow><TableCell colSpan={7} align="center" sx={{ py: 4 }}>Loading products...</TableCell></TableRow>
                    ) : filteredProducts.map((p, index) => (
                      <Draggable key={p.slug} draggableId={p.slug} index={index}>
                        {(provided) => (
                          <TableRow 
                            ref={provided.innerRef} 
                            {...provided.draggableProps} 
                            hover 
                            sx={{ '&:last-child td': { border: 0 }, bgcolor: '#fff' }}
                          >
                            <TableCell sx={{ width: 40, px: 1 }}>
                              <Box {...provided.dragHandleProps} sx={{ display: 'flex', alignItems: 'center', cursor: 'grab', color: '#ccc', '&:hover': { color: '#666' } }}>
                                <DragIndicatorRoundedIcon fontSize="small" />
                              </Box>
                            </TableCell>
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
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </TableBody>
                )}
              </Droppable>
            </Table>
          </TableContainer>
        </DragDropContext>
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
                {/* 1. Device Image Upload Section */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1, color: '#1a1a1a', display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CloudUploadRoundedIcon sx={{ color: '#fab700' }} /> 1. Upload Image to Cloud (Cloudinary):
                  </Typography>
                  <Paper elevation={0} sx={{ p: 3, border: `2px dashed ${uploadStatus === 'error' ? '#f44336' : uploadStatus === 'success' ? '#4caf50' : '#fab700'}`, borderRadius: '16px', bgcolor: '#fffdf5', textAlign: 'center' }}>
                    {/* Status messages */}
                    {uploadStatus === 'uploading' && (
                      <Typography variant="body2" sx={{ mb: 2, color: '#fab700', fontWeight: 700 }}>⏳ Uploading image to cloud... please wait.</Typography>
                    )}
                    {uploadStatus === 'success' && (
                      <Typography variant="body2" sx={{ mb: 2, color: '#4caf50', fontWeight: 700 }}>✅ Image uploaded to Cloudinary successfully!</Typography>
                    )}
                    {uploadStatus === 'error' && (
                      <Typography variant="body2" sx={{ mb: 2, color: '#f44336', fontWeight: 700 }}>❌ {uploadError}</Typography>
                    )}

                    {/* Preview */}
                    {(formData.featuredImage || formData._previewUrl) && (
                      <Box sx={{ mb: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <img 
                          src={formData._previewUrl || formData.featuredImage} 
                          alt="Selected Product" 
                          style={{ maxWidth: '100%', maxHeight: 180, borderRadius: '12px', objectFit: 'contain', border: '1px solid #eee', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', opacity: uploadStatus === 'uploading' ? 0.5 : 1 }} 
                        />
                        {formData.featuredImage && !formData.featuredImage.startsWith('data:') && (
                          <Chip 
                            label={formData.featuredImage.includes('cloudinary') ? '☁️ Cloudinary: ' + formData.featuredImage.split('/').pop() : formData.featuredImage.slice(0, 45) + '...'} 
                            size="small" 
                            onDelete={() => { setFormData(prev => ({ ...prev, featuredImage: '', _previewUrl: undefined })); setUploadStatus('idle'); }}
                            sx={{ mt: 1.5, bgcolor: '#fff', fontWeight: 700, borderColor: '#4caf50', color: '#2e7d32' }}
                            variant="outlined"
                          />
                        )}
                      </Box>
                    )}

                    {!formData.featuredImage && !formData._previewUrl && uploadStatus === 'idle' && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 500 }}>
                        Select an image — it will be uploaded to Cloudinary automatically.
                      </Typography>
                    )}

                    <Button
                      variant="contained"
                      component="label"
                      disabled={uploadStatus === 'uploading'}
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
                        '&:hover': { bgcolor: '#e5a700' },
                        '&:disabled': { bgcolor: '#ccc' }
                      }}
                    >
                      {uploadStatus === 'uploading' ? 'Uploading...' : (formData.featuredImage ? 'Change Image' : 'Select Image from Device')}
                      <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                    </Button>
                  </Paper>
                </Grid>

                {/* 2. Existing Server Image Path Selector */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#1a1a1a' }}>
                    2. Or Pick Existing Image Path from Server:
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
                      Or click an image thumbnail below:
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

              </Grid>
            </TabPanel>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #eee', flexDirection: 'column', alignItems: 'stretch', gap: 1 }}>
          {saveError && (
            <Typography variant="body2" sx={{ color: '#f44336', fontWeight: 600, textAlign: 'center', px: 2 }}>
              {saveError}
            </Typography>
          )}
          {saveSuccess && (
            <Typography variant="body2" sx={{ color: '#2e7d32', fontWeight: 600, textAlign: 'center', px: 2 }}>
              ✅ {saveSuccess}
            </Typography>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button onClick={() => setModalOpen(false)} sx={{ color: '#666', fontWeight: 600 }}>Cancel</Button>
            <Button 
              onClick={handleSaveProduct} 
              variant="contained" 
              disabled={uploadStatus === 'uploading'}
              sx={{ bgcolor: '#1a1a1a', borderRadius: '8px', '&:disabled': { bgcolor: '#999' } }}
            >
              {isEditing ? 'Update Product' : 'Save Product'}
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    </AdminLayout>
  );
}
