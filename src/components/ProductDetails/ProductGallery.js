import React, { useState } from 'react';
import { Box } from '@mui/material';
import Image from 'next/image';

const ProductGallery = ({ product }) => {
  const images = product?.gallery?.length > 0 ? product.gallery : [product.featuredImage || '/images/product/default.png'];
  const [activeImage, setActiveImage] = useState(0);

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column-reverse', md: 'row' }, gap: 3, position: 'sticky', top: 100 }}>
      {/* Thumbnails */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'row', md: 'column' }, 
        gap: 2, 
        overflowX: { xs: 'auto', md: 'visible' },
        pb: { xs: 2, md: 0 }
      }}>
        {images.map((img, idx) => (
          <Box 
            key={idx}
            onClick={() => setActiveImage(idx)}
            sx={{
              width: 80,
              height: 80,
              flexShrink: 0,
              borderRadius: '16px',
              border: activeImage === idx ? '2px solid #fab700' : '2px solid transparent',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              position: 'relative',
              bgcolor: '#fbfbfb',
              opacity: activeImage === idx ? 1 : 0.6,
              '&:hover': { opacity: 1 }
            }}
          >
            <Image src={img} alt={`Thumbnail ${idx + 1}`} layout="fill" objectFit="contain" />
          </Box>
        ))}
      </Box>

      {/* Main Image */}
      <Box sx={{ 
        flexGrow: 1, 
        position: 'relative', 
        aspectRatio: '1', 
        bgcolor: '#fbfbfb',
        borderRadius: '32px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 4
      }}>
        <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
          <Image 
            src={images[activeImage]} 
            alt={product.title} 
            layout="fill" 
            objectFit="contain" 
            priority
            style={{ transition: 'transform 0.3s ease' }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ProductGallery;
