import React from 'react';
import { Box, Typography, Grid, Paper, Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';

// Simple mock for recommended products, would normally come from props/API
const recommendations = [
  { title: "Cold Pressed Coconut Oil", price: 450, image: "/images/product/ard-coco-oil.png", slug: "coconut-oil" },
  { title: "Organic Cocopeat", price: 150, image: "/images/product/cocopeat.png", slug: "cocopeat" },
];

const RecommendedProducts = () => {
  return (
    <Box sx={{ mt: 10 }}>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 4 }}>You may also like</Typography>
      <Grid container spacing={3}>
        {recommendations.map((item, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Paper elevation={0} sx={{ p: 2, borderRadius: '24px', border: '1px solid #eee' }}>
              <Box sx={{ height: 150, position: 'relative', mb: 2, bgcolor: '#fbfbfb', borderRadius: '16px' }}>
                <Image src={item.image} alt={item.title} layout="fill" objectFit="contain" />
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.title}</Typography>
              <Typography variant="body2" sx={{ color: '#fab700', fontWeight: 800, mb: 2 }}>₹{item.price}</Typography>
              <Link href={`/product/${item.slug}`} passHref>
                <Button fullWidth variant="outlined" sx={{ borderRadius: '50px', textTransform: 'none', fontWeight: 600, color: '#1a1a1a', borderColor: '#eee' }}>
                  View Product
                </Button>
              </Link>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default RecommendedProducts;
