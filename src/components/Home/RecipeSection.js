import React from 'react';
import { Box, Typography, Container, Grid, Paper, Button } from '@mui/material';
import Image from 'next/image';

const recipes = [
  { title: 'Kerala Style Fish Curry', image: '/images/recipe-1.jpg', tag: 'Traditional Food' },
  { title: 'Vegan Coconut Oil Brownies', image: '/images/recipe-2.jpg', tag: 'Healthy Baking' },
  { title: 'Coconut Oil Hair Mask', image: '/images/recipe-3.jpg', tag: 'Care Tips' },
];

const RecipeSection = () => {
  return (
    <Box sx={{ py: 12, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 8 }} data-aos="fade-up">
          <Box>
            <Typography variant="overline" sx={{ color: '#fab700', fontWeight: 800, fontSize: '1rem' }}>INSPIRATION</Typography>
            <Typography variant="h2" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif' }}>Recipes & Tips</Typography>
          </Box>
          <Button sx={{ color: '#1a1a1a', fontWeight: 600, textDecoration: 'underline' }}>View All Guides</Button>
        </Box>

        <Grid container spacing={4}>
          {recipes.map((recipe, idx) => (
            <Grid item xs={12} md={4} key={idx} data-aos="fade-up" data-aos-delay={idx * 150}>
              <Paper
                elevation={0}
                sx={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  '&:hover': {
                    '& .img-box': { transform: 'scale(1.05)' },
                    '& .read-more': { color: '#fab700' }
                  }
                }}
              >
                <Box sx={{ overflow: 'hidden', borderRadius: '24px', position: 'relative', height: '250px', bgcolor: '#eee' }}>
                   {/* Placeholder image box */}
                   <Box className="img-box" sx={{ position: 'absolute', inset: 0, transition: 'transform 0.5s ease', backgroundImage: `url(${recipe.image})`, backgroundSize: 'cover' }} />
                   <Box sx={{ position: 'absolute', top: 16, left: 16, bgcolor: '#fff', color: '#000', px: 1.5, py: 0.5, borderRadius: '8px', fontWeight: 700, fontSize: '0.8rem' }}>
                     {recipe.tag}
                   </Box>
                </Box>
                <Box sx={{ pt: 3, pb: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>{recipe.title}</Typography>
                  <Typography className="read-more" variant="body1" sx={{ fontWeight: 600, color: '#666', transition: 'color 0.3s' }}>Read Recipe →</Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default RecipeSection;
