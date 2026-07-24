import React from 'react';
import { Box, Container, Button } from '@mui/material';

const CategoryNavigation = ({ activeCategory, setActiveCategory, categories }) => {
  return (
    <Box sx={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 10, 
      bgcolor: 'rgba(255,255,255,0.9)', 
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #eee',
      py: 2
    }}>
      <Container maxWidth="xl">
        <Box sx={{ 
          display: 'flex', 
          gap: 2, 
          overflowX: 'auto',
          '&::-webkit-scrollbar': { display: 'none' },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}>
          {categories.map((cat) => (
            <Button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              sx={{
                borderRadius: '30px',
                px: 3,
                py: 1,
                whiteSpace: 'nowrap',
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '1rem',
                bgcolor: activeCategory === cat ? '#1a1a1a' : '#f5f5f5',
                color: activeCategory === cat ? '#fff' : '#666',
                '&:hover': {
                  bgcolor: activeCategory === cat ? '#333' : '#e0e0e0',
                },
                transition: 'all 0.3s'
              }}
            >
              {cat}
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default CategoryNavigation;
