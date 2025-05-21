//pages/add-product.js
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    description: "",
    price: "",
    Weight: "",
    slug: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState("");
  const [productData, setProduct] = useState([]);

  const handleChange = e => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = e => {
    setImageFile(e.target.files[0]);
  };

  const fetchProducts = async () => {
    const res = await fetch("/api/add-product");
    const data = await res.json();
    setProduct(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    const data = new FormData();
    console.log("formData", formData);

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });
    if (imageFile) {
      data.append("ProductImage", imageFile);
    }

    try {
      const res = await axios.post("/api/add-product", data);
      if (res.data.success) {
        setMessage("Product added successfully!");
        fetchProducts();
        setFormData({
          name: "",
          category: "",
          quantity: "",
          description: "",
          price: "",
          Weight: "",
          slug: "",
        });

        setImageFile(null);
      } else {
        setMessage("Failed to add product.");
      }
    } catch (error) {
      console.error("Upload error:", error);
      setMessage("An error occurred while uploading.");
    }
  };

  const handleDelete = async id => {
    try {
      const res = await axios.delete(`/api/add-product?id=${id}`);
      if (res.data.success) {
        setMessage("Product deleted successfully!");
        fetchProducts();
      } else {
        setMessage("Failed to delete product.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      setMessage("An error occurred while deleting.");
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Add Product
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        noValidate
      >
        <Grid container spacing={2} maxWidth={600}>
          <Grid item xs={12}>
            <TextField
              name="name"
              label="Name"
              fullWidth
              value={formData.name}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="Category"
              label="Category"
              fullWidth
              value={formData.Category}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="Quantity"
              label="Quantity"
              fullWidth
              value={formData.Quantity}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="Description"
              label="Description"
              fullWidth
              multiline
              rows={4}
              value={formData.Description}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="Price"
              label="Price"
              fullWidth
              value={formData.Price}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="Weight"
              label="Weight (e.g., 25kg)"
              fullWidth
              value={formData.Weight}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="slug"
              label="Slug (e.g., product-name)"
              fullWidth
              value={formData.slug}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" component="label">
              Upload Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageChange}
              />
            </Button>
            {imageFile && (
              <Typography variant="body2" sx={{ mt: 1 }}>
                {imageFile.name}
              </Typography>
            )}
          </Grid>
          <Grid item xs={12}>
            <Button type="submit" variant="contained" fullWidth>
              Add Product
            </Button>
          </Grid>
        </Grid>
      </Box>

      {message && (
        <Alert
          severity={message.includes("successfully") ? "success" : "error"}
          sx={{ mt: 3 }}
        >
          {message}
        </Alert>
      )}

      <Box mt={6}>
        <Typography variant="h5" gutterBottom>
          Product List
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Name</strong>
                </TableCell>
                <TableCell>
                  <strong>Category</strong>
                </TableCell>
                <TableCell>
                  <strong>Qty</strong>
                </TableCell>
                <TableCell>
                  <strong>Price</strong>
                </TableCell>
                <TableCell>
                  <strong>Weight</strong>
                </TableCell>
                <TableCell>
                  <strong>Slug</strong>
                </TableCell>
                <TableCell>
                  <strong>Image</strong>
                </TableCell>

                <TableCell>
                  <strong>Actions</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productData.length > 0 ? (
                productData.map(prod => (
                  <TableRow key={prod._id}>
                    <TableCell>{prod.name}</TableCell>
                    <TableCell>{prod.Category}</TableCell>
                    <TableCell>{prod.Quantity}</TableCell>
                    <TableCell>{prod.Price}</TableCell>
                    <TableCell>{prod.weight}</TableCell>
                    <TableCell>{prod.slug}</TableCell>
                    <TableCell>
                      {prod.ProductImage ? (
                        <img
                          src={prod.ProductImage}
                          alt={prod.name}
                          width="80"
                        />
                      ) : (
                        "No Image"
                      )}
                    </TableCell>
                    <TableCell>
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(prod._id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7}>No products found</TableCell>
                  <TableCell colSpan={8}>No products found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}
