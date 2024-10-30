import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux"; // Import useSelector to get the tag from Redux
import { addToCart } from "../../../redux/slice/cartSlice";

export default function ProductCard(props) {
  const dispatch = useDispatch();

  const selectedTag = useSelector(state => state.tag.value);

  const filteredProduct = props.data.filter(item => item.tag === selectedTag);
  // console.log(filteredProduct, "filterProduct");
  // console.log(selectedTag, "selectedTag");
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1); // Default quantity is 1

  const handleOpen = (product) => {
    setSelectedProduct(product);
    setOpen(true);
    setQuantity(1); // Reset quantity when opening modal
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct(null);
  };

  const handleQuantityChange = (event) => {
    const value = parseInt(event.target.value, 10) || 1;
    setQuantity(value);
  };

  const handleConfirm = () => {
    if (selectedProduct) {
      const cartItem = {
        title: selectedProduct.Title,
        price: selectedProduct.price,
        quantity,
        featuredImage: selectedProduct.featuredImage,


      };
      dispatch(addToCart(cartItem)); // Dispatch action to add to cart
      handleClose(); // Close the dialog
    }
  };

  return (
    <Box
      component={"section"}
      className={`product-card-section ${props?.Class ? props?.Class : ""}`}
    >
      <Container maxWidth="lg">
        <Grid container spacing={2}>
          {filteredProduct.map((product, index) => (
             <Grid item md={4} xs={12} key={index}>
             <Card
               sx={{
                 maxWidth: 345,
                 margin: "auto",
                 boxShadow: 3,
                 borderRadius: 2,
               }}
             >
               <CardMedia
                 component="img"
                 height="200"
                 image={product.featuredImage}
                 alt={product.Title}
               />
               <CardContent>
                 <Typography gutterBottom variant="h6" component="div">
                   {product.Title}
                 </Typography>
                 <Typography variant="body2" color="text.secondary">
                   {product.description}
                 </Typography>
                 <Typography
                   variant="h5"
                   sx={{ marginTop: 1, fontWeight: "bold" }}
                 >
                   ₹{product.price}
                 </Typography>
               </CardContent>
               <CardActions>
                 <Button
                   size="small"
                   color="primary"
                   onClick={() => handleOpen(product)}
                 >
                   Add to Cart
                 </Button>
                 <Button
                   size="small"
                   color="secondary"
                   href={`/product/${product?.slug}`}
                 >
                   View Details
                 </Button>
               </CardActions>
             </Card>
           </Grid>
          ))}

          {/* Modal for Add to Cart */}
          <Dialog open={open} onClose={handleClose}>
            <DialogTitle>{selectedProduct?.Title}</DialogTitle>
            <DialogContent>
              <DialogContentText>
                <CardMedia
                  component="img"
                  height="200"
                  image={selectedProduct?.featuredImage}
                  alt={selectedProduct?.Title}
                />

                {/* Quantity Selection and Total Calculation */}
                <Table sx={{ marginTop: 2 }}>
                  <TableBody>
                    <TableRow>
                      <TableCell>Price per Piece</TableCell>
                      <TableCell>₹{selectedProduct?.price}/piece</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Quantity</TableCell>
                      <TableCell>
                        <TextField
                          type="number"
                          value={quantity}
                          onChange={handleQuantityChange}
                          inputProps={{ min: 1 }}
                        />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Total Price</TableCell>
                      <TableCell>
                        ₹{selectedProduct?.price * quantity}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose} color="primary">
                Close
              </Button>
              <Button onClick={handleConfirm} color="secondary" autoFocus>
                Confirm
              </Button>
            </DialogActions>
          </Dialog>
        </Grid>
      </Container>
    </Box>
  );
}
