import React from 'react';
import { Box, Typography, Container, Button, Paper, Grid } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

const FeaturedProducts = ({ products }) => {
  // Take first 3 for showcase
  const displayProducts = products?.slice(0, 3) || [
    { title: 'Cold Pressed Coconut Oil - 1L', price: 499, rating: 5 },
    { title: 'Virgin Coconut Oil - 500ml', price: 349, rating: 4.8 },
    { title: 'Premium Vermi Compost - 5Kg', price: 299, rating: 4.9 },
  ];

  return (
    <Box sx={{ py: 10, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6 }} data-aos="fade-up">
          <Box>
            <Typography variant="overline" sx={{ color: '#fab700', fontWeight: 800, fontSize: '1rem', letterSpacing: '1.5px' }}>🔥 TRENDING NOW</Typography>
            <Typography variant="h2" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif' }}>Customer Favorite Coconut Products</Typography>
          </Box>
          <Link href="/product" passHref>
            <Button sx={{ color: '#1a1a1a', fontWeight: 600, textDecoration: 'underline' }}>View All Products →</Button>
          </Link>
        </Box>

        <Grid container spacing={4}>
          {displayProducts.map((product, idx) => (
            <Grid item xs={12} md={4} key={idx} data-aos="fade-up" data-aos-delay={idx * 150}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '24px',
                  bgcolor: '#f9f9f9',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  cursor: 'pointer',
                  position: 'relative',
                  '&:hover': {
                    transform: 'translateY(-15px)',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.08)',
                    bgcolor: '#fff',
                    '& .quick-add': { opacity: 1, transform: 'translateY(0)' }
                  }
                }}
              >
                <Link href={`/product/${product.slug || product.title?.toLowerCase().replace(/ /g, '-')}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Box sx={{ position: 'relative', height: '300px', mb: 3, bgcolor: '#eee', borderRadius: '16px', overflow: 'hidden' }}>
                    {/* Product Image */}
                    <Box sx={{ position: 'absolute', inset: 0, backgroundImage: `url(${product.featuredImage || '/images/product/ard-coco-oil.png'})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', transition: 'transform 0.5s ease', '&:hover': { transform: 'scale(1.05)' } }} />
                    <Box sx={{ position: 'absolute', top: 16, left: 16, bgcolor: idx === 0 ? '#fab700' : idx === 1 ? '#2e7d32' : '#1a1a1a', color: '#fff', px: 1.5, py: 0.5, borderRadius: '8px', fontWeight: 700, fontSize: '0.8rem', zIndex: 1 }}>
                      {idx === 0 ? '🔥 TRENDING' : idx === 1 ? '🌱 100% PURE' : '⭐ BEST SELLER'}
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                    <Typography sx={{ color: '#fab700', fontSize: '1rem' }}>{'★'.repeat(Math.floor(product.rating || 5))}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{product.rating || 5}</Typography>
                  </Box>
                  
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, lineHeight: 1.3 }}>
                    {product.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#fab700' }}>
                      ₹{product.price}
                    </Typography>
                    {product.mrp && (
                      <Typography sx={{ textDecoration: 'line-through', color: 'text.secondary', fontSize: '0.9rem', fontWeight: 600 }}>
                        ₹{product.mrp}
                      </Typography>
                    )}
                  </Box>
                </Link>

                <Link href={`/product/${product.slug || product.title?.toLowerCase().replace(/ /g, '-')}`} passHref>
                  <Button
                    className="quick-add"
                    variant="contained"
                    fullWidth
                    startIcon={<ShoppingBagOutlinedIcon />}
                    sx={{
                      mt: 3,
                      bgcolor: '#1a1a1a',
                      color: '#fff',
                      py: 1.5,
                      borderRadius: '12px',
                      fontWeight: 600,
                      textTransform: 'none',
                      opacity: 0,
                      transform: 'translateY(10px)',
                      transition: 'all 0.3s ease',
                      '&:hover': { bgcolor: '#333' }
                    }}
                  >
                    Quick Add
                  </Button>
                </Link>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default FeaturedProducts;
