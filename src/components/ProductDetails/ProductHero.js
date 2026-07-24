import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

const ProductHero = ({ product }) => {
  return (
    <Box sx={{ mb: { xs: 4, md: 0 } }}>
      {/* Category / Breadcrumb */}
      <Typography variant="overline" sx={{ color: '#fab700', fontWeight: 800, letterSpacing: 1.5, mb: 1, display: 'block' }}>
        {product.category || 'Organics'}
      </Typography>

      {/* Title */}
      <Typography variant="h2" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif', mb: 2, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
        {product.title}
      </Typography>

      {/* Ratings */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <Box sx={{ display: 'flex', color: '#fab700' }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <StarIcon key={s} fontSize="small" />
          ))}
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
          4.9 (124 Reviews)
        </Typography>
      </Box>

      {/* Short Story */}
      <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.1rem', lineHeight: 1.8, mb: 4 }}>
        {product.story || product.content || "Experience premium quality organic products, sourced directly from the finest farms to ensure purity and wellness."}
      </Typography>

      {/* Trust Chips */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
        {product.highlights?.map((highlight, idx) => (
          <Chip 
            key={idx}
            label={highlight} 
            sx={{ 
              bgcolor: 'rgba(250, 183, 0, 0.1)', 
              color: '#d49b00', 
              fontWeight: 700,
              borderRadius: '8px',
              px: 1
            }} 
          />
        ))}
      </Box>
    </Box>
  );
};

export default ProductHero;
