import { useState, useEffect } from 'react';
import { 
  Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  InputBase, IconButton, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Avatar, FormControl, InputLabel, Select, MenuItem, Chip
} from '@mui/material';
import AdminLayout from '@/components/Admin/Layout/AdminLayout';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import Head from 'next/head';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', image: '', status: 'publish' });
  const [originalName, setOriginalName] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/categories?t=' + Date.now());
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
    setLoading(false);
  };

  const filteredCategories = categories.filter(c => {
    const searchLower = search.toLowerCase();
    return c.name && c.name.toLowerCase().includes(searchLower);
  });

  const handleOpenModal = () => {
    setFormData({ name: '', image: '', status: 'publish' });
    setIsEditing(false);
    setOriginalName('');
    setModalOpen(true);
  };

  const handleEdit = (c) => {
    setFormData({ name: c.name, image: c.image || '', status: c.status || 'publish' });
    setIsEditing(true);
    setOriginalName(c.name);
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
          setFormData((prev) => ({ ...prev, image: data.imageUrl }));
        }
      } else {
        console.error("Upload failed", await res.text());
      }
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      e.target.value = '';
    }
  };

  const handleDelete = async (name) => {
    if (!confirm(`Are you sure you want to delete the category "${name}"?`)) return;
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      });
      const data = await res.json();
      if (res.ok) {
        fetchCategories();
      } else {
        alert(data.message || 'Error deleting category');
      }
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const handleSaveCategory = async () => {
    if (!formData.name.trim()) return;
    
    try {
      let res;
      if (isEditing) {
        res = await fetch('/api/admin/categories', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
             name: originalName, 
             image: formData.image,
             status: formData.status
          })
        });
      } else {
        res = await fetch('/api/admin/categories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: formData.name.trim(), image: formData.image, status: formData.status })
        });
      }
      
      const data = await res.json();
      if (res.ok) {
        setModalOpen(false);
        fetchCategories();
      } else {
        alert(data.message || 'Error saving category');
      }
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  return (
    <AdminLayout title="Categories - ARD Eco Organics">
      <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 0.5 }}>
            Categories
          </Typography>
          <Typography color="text.secondary">
            Manage product categories and hierarchies.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<AddRoundedIcon />}
          onClick={handleOpenModal}
          sx={{ bgcolor: '#1a1a1a', color: '#fff', borderRadius: '12px', px: 3, py: 1.5, textTransform: 'none', fontWeight: 700, '&:hover': { bgcolor: '#333' } }}
        >
          Add Category
        </Button>
      </Box>

      <Paper elevation={0} sx={{ borderRadius: '24px', border: '1px solid #eee', overflow: 'hidden' }}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', bgcolor: '#fff' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f5f5f5', borderRadius: '12px', px: 2, width: { xs: '100%', sm: 350 } }}>
            <SearchRoundedIcon sx={{ color: '#999', mr: 1, fontSize: 20 }} />
            <InputBase 
              placeholder="Search categories..." 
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
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#666' }}>Products Count</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: '#666' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={3} align="center" sx={{ py: 4 }}>Loading categories...</TableCell></TableRow>
              ) : filteredCategories.map((c) => (
                <TableRow key={c.name} hover sx={{ '&:last-child td': { border: 0 } }}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar src={c.image} variant="rounded" sx={{ width: 48, height: 48, borderRadius: '12px', bgcolor: '#f0f0f0' }}>
                        {!c.image && c.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography sx={{ fontWeight: 600 }}>{c.name}</Typography>
                        <Chip 
                          label={c.status === 'draft' ? 'Draft' : 'Published'} 
                          size="small" 
                          color={c.status === 'draft' ? 'default' : 'success'} 
                          sx={{ height: 20, fontSize: '0.7rem', mt: 0.5 }} 
                        />
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: '#666' }}>
                    {c.count} {c.count === 1 ? 'Product' : 'Products'}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" sx={{ mr: 1 }} onClick={() => handleEdit(c)}><EditRoundedIcon fontSize="small" /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(c.name)}><DeleteRoundedIcon fontSize="small" /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {!loading && filteredCategories.length === 0 && (
                <TableRow><TableCell colSpan={3} align="center" sx={{ py: 4 }}>No categories found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add/Edit Category Modal */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '24px' } }}>
        <DialogTitle sx={{ fontWeight: 800, borderBottom: '1px solid #eee' }}>
          {isEditing ? 'Edit Category' : 'Add New Category'}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <TextField 
            fullWidth 
            label="Category Name (e.g. coconut, vermiCompost)" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            sx={{ mt: 1, mb: 3 }}
            disabled={isEditing}
          />
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={formData.status || 'publish'}
              label="Status"
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <MenuItem value="publish">Publish</MenuItem>
              <MenuItem value="draft">Draft</MenuItem>
            </Select>
          </FormControl>
          <Box sx={{ p: 2, border: '1px dashed #ccc', borderRadius: '12px', textAlign: 'center' }}>
            {formData.image ? (
              <Box sx={{ mb: 2 }}>
                <img src={formData.image} alt="Category Preview" style={{ maxWidth: '100%', maxHeight: 200, borderRadius: '8px' }} />
              </Box>
            ) : (
              <Typography color="text.secondary" sx={{ mb: 2 }}>No category image uploaded</Typography>
            )}
            <Button variant="outlined" component="label" sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '8px' }}>
              Upload Image
              <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
            </Button>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid #eee' }}>
          <Button onClick={() => setModalOpen(false)} sx={{ color: '#666', fontWeight: 600 }}>Cancel</Button>
          <Button onClick={handleSaveCategory} variant="contained" sx={{ bgcolor: '#1a1a1a', borderRadius: '8px' }}>
            {isEditing ? 'Save Changes' : 'Save Category'}
          </Button>
        </DialogActions>
      </Dialog>
    </AdminLayout>
  );
}
