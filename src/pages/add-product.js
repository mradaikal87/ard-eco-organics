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

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    Category: "",
    Quantity: "",
    Description: "",
    Price: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState("");
  const [productData, setProduct] = useState([]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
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
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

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
          Category: "",
          Quantity: "",
          Description: "",
          Price: "",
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

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Add Product
      </Typography>

      <Box component="form" onSubmit={handleSubmit} encType="multipart/form-data" noValidate>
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
            <Button variant="contained" component="label">
              Upload Image
              <input type="file" hidden accept="image/*" onChange={handleImageChange} />
            </Button>
            {imageFile && <Typography variant="body2" sx={{ mt: 1 }}>{imageFile.name}</Typography>}
          </Grid>
          <Grid item xs={12}>
            <Button type="submit" variant="contained" fullWidth>
              Add Product
            </Button>
          </Grid>
        </Grid>
      </Box>

      {message && (
        <Alert severity={message.includes("successfully") ? "success" : "error"} sx={{ mt: 3 }}>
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
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Qty</strong></TableCell>
                <TableCell><strong>Price</strong></TableCell>
                <TableCell><strong>Image</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productData.length > 0 ? (
                productData.map((prod, index) => (
                  <TableRow key={index}>
                    <TableCell>{prod.name}</TableCell>
                    <TableCell>{prod.Category}</TableCell>
                    <TableCell>{prod.Quantity}</TableCell>
                    <TableCell>{prod.Price}</TableCell>
                    <TableCell>
                      {prod.ProductImage ? (
                        <img src={prod.ProductImage} alt={prod.name} width="80" />
                      ) : (
                        "No Image"
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5}>No products found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}
