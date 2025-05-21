import {
  Box,
  Container,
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
import CloseIcon from "@mui/icons-material/Close";
// Import Slick Slider Styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import Grid2 from "@mui/material/Unstable_Grid2";

export default function ProductCard({ pageData, ...props }) {
  const dispatch = useDispatch();

  const selectedTag = useSelector(state => state.tag.value);

  let filteredProduct = [];
  if (pageData?.tag) {
    filteredProduct = props?.data?.filter(item => item.tag === pageData.tag);
  } else if (props?.product) {
    filteredProduct = props?.product.filter(item => item.tag === selectedTag);
  } else {
    filteredProduct = []; // or just leave it as an empty array
  }

  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1); // Default quantity is 1
  const [flippedIndex, setFlippedIndex] = useState(null);
  ("filteredProduct", selectedProduct);
  const handleOpen = product => {
    setSelectedProduct(product);
    setOpen(true);
    setQuantity(1); // Reset quantity when opening modal
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct(null);
  };

  const handleQuantityChange = event => {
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
        slug: selectedProduct.slug,
      };
      dispatch(addToCart(cartItem)); // Dispatch action to add to cart
      handleClose(); // Close the dialog
    }
  };

  const handleFlip = index => {
    setFlippedIndex(index);
  };

  const handleUnflip = () => {
    setFlippedIndex(null);
  };

  const displayproduct =
    filteredProduct?.length > 0 ? filteredProduct : props?.data;
  return (
    <Box
      component={"section"}
      className={`product-card-section ${props?.Class ? props?.Class : ""}`}
    >
      <Container maxWidth="lg">
        {pageData?.title && (
          <Typography variant="h3">{pageData?.title}</Typography>
        )}

        <Grid2 container spacing={2}>
          {displayproduct.map((product, index) => {
            if (!product.price) return null;
            return (
              <Grid2
                key={index}
                md={3}
                sm={6}
                xs={12}
                onMouseEnter={() => handleFlip(index)}
                onMouseLeave={() => handleUnflip(index)}
              >
                <div
                  className={`flip-card ${
                    flippedIndex === index ? "flipped" : ""
                  }`}
                >
                  <div className="flip-card-inner">
                    {/* Front Side */}
                    <div className="flip-card-front">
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
                        {/* <CardActions className="card-actions">
                          <Button
                            onClick={() => handleFlip(index)}
                            className="read-more"
                          >
                            View Details
                          </Button>
                        </CardActions> */}
                      </Card>
                    </div>

                    {/* Back Side */}
                    <div className="flip-card-back">
                      <Card
                        sx={{
                          maxWidth: 345,
                          margin: "auto",
                          boxShadow: 3,
                          borderRadius: 2,
                          padding: 2,
                          height: "100%",
                        }}
                      >
                        <CardMedia
                          component="img"
                          height="200"
                          image={product.productImage}
                          alt={product.Title}
                        />

                        <Typography variant="h6" gutterBottom>
                          {product.Title}
                        </Typography>
                        <Typography variant="body2" paragraph>
                          {product.longDescription ||
                            "More product details can go here..."}
                        </Typography>
                        <div className="card-actions">
                          <div
                            size="small"
                            className="add-to-cart"
                            onClick={() => handleOpen(product)}
                          >
                            <FontAwesomeIcon icon={faCartShopping} />
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              </Grid2>
            );
          })}
        </Grid2>

        {/* Modal for Add to Cart */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {selectedProduct?.Title}
            <Button onClick={handleClose} color="primary">
              <CloseIcon
                sx={{
                  color: "#000",
                  "&:hover": {
                    color: "#f50057",
                  },
                }}
              />
            </Button>
          </DialogTitle>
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
                    <TableCell>
                      Price per {selectedProduct?.weight}{selectedProduct?.tag === "coconut" ? "kg / bag" : ""}
                    </TableCell>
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
                    <TableCell>₹{selectedProduct?.price * quantity}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </DialogContentText>
          </DialogContent>

          <DialogActions sx={{ justifyContent: "center" }}>
            <Button className="btn" onClick={handleConfirm}>
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
