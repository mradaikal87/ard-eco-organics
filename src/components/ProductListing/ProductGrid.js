import React from 'react';
import { Box, Typography, Container, Grid, Paper, Button, Chip } from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import Link from 'next/link';

const ProductCard = ({ product, index }) => {
  const getImageUrl = (product) => {
    return product.featuredImage || product.image || '/images/product/ard-coco-oil.png';
  };

  return (
    <Grid item xs={12} sm={6} md={4} lg={3} data-aos="fade-up" data-aos-delay={(index % 4) * 100}>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          borderRadius: '24px',
          bgcolor: '#f9f9f9',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          '&:hover': {
            transform: 'translateY(-10px)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.08)',
            bgcolor: '#fff',
            '& .quick-add': { opacity: 1, transform: 'translateY(0)' },
            '& .img-box': { transform: 'scale(1.05)' }
          }
        }}
      >
        <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ position: 'relative', height: '250px', mb: 3, bgcolor: '#eee', borderRadius: '16px', overflow: 'hidden' }}>
            <Box className="img-box" sx={{ position: 'absolute', inset: 0, backgroundImage: `url(${getImageUrl(product)})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', transition: 'transform 0.5s ease' }} />
            {product.isNew && (
              <Chip label="NEW" sx={{ position: 'absolute', top: 12, left: 12, bgcolor: '#fab700', fontWeight: 800 }} size="small" />
            )}
          </Box>
          
          <Box sx={{ mb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="caption" sx={{ color: '#888', fontWeight: 600, textTransform: 'uppercase' }}>
              {product.category || 'Organic'}
            </Typography>
            {product.weight && (
              <Typography variant="caption" sx={{ color: '#2E7D32', fontWeight: 700 }}>
                {product.weight}
              </Typography>
            )}
          </Box>
          
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, lineHeight: 1.3, flexGrow: 1 }}>
            {product.title}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1, mt: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a1a1a' }}>
              ₹{product.price}
            </Typography>
            {product.mrp && product.mrp > product.price && (
              <Typography sx={{ textDecoration: 'line-through', color: 'text.secondary', fontSize: '0.9rem', mb: 0.25, fontWeight: 600 }}>
                ₹{product.mrp}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mt: 0.5 }}>
            <Box>
              {product.mrp && product.mrp > product.price && (
                <Typography variant="caption" sx={{ color: '#2E7D32', fontWeight: 700, display: 'block' }}>
                  Save ₹{product.mrp - product.price} ({Math.round(((product.mrp - product.price) / product.mrp) * 100)}% off)
                </Typography>
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Typography sx={{ color: '#fab700', fontSize: '0.9rem' }}>★</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{product.rating || 5.0}</Typography>
            </Box>
          </Box>
        </Link>

        {/* Instead of actual cart logic, we link to the product page for this demo as per simplified instructions */}
        <Link href={`/product/${product.slug}`} passHref>
          <Button
            className="quick-add"
            variant="contained"
            fullWidth
            startIcon={<ShoppingBagOutlinedIcon />}
            sx={{
              mt: 2,
              bgcolor: '#1a1a1a',
              color: '#fff',
              py: 1.5,
              borderRadius: '12px',
              fontWeight: 600,
              textTransform: 'none',
              opacity: { xs: 1, md: 0 },
              transform: { xs: 'translateY(0)', md: 'translateY(10px)' },
              transition: 'all 0.3s ease',
              '&:hover': { bgcolor: '#fab700', color: '#1a1a1a' }
            }}
          >
            View Details
          </Button>
        </Link>
      </Paper>
    </Grid>
  );
};

const ProductGrid = ({ products }) => {
  return (
    <Box sx={{ py: 8, bgcolor: '#fff', minHeight: '50vh' }}>
      <Container maxWidth="xl">
        <Typography variant="h6" sx={{ mb: 4, color: '#666' }}>
          Showing {products?.length || 0} Products
        </Typography>
        
        {products?.length > 0 ? (
          <Grid container spacing={4}>
            {products.map((product, idx) => (
              <ProductCard key={product.slug || idx} product={product} index={idx} />
            ))}
          </Grid>
        ) : (
          <Box sx={{ py: 10, textAlign: 'center' }}>
            <Typography variant="h5" color="text.secondary">No products found in this category.</Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default ProductGrid;
