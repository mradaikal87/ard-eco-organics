import React from 'react';
import { Box, Typography } from '@mui/material';
import Image from 'next/image';

const AuthIllustration = () => {
  return (
    <Box 
      sx={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: { xs: '300px', lg: '100%' }, 
        bgcolor: '#fab700',
        borderRadius: '24px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        p: { xs: 4, xl: 6 }
      }}
    >
      {/* Background Image */}
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
        <Image 
          src="/images/contact-bg.png" 
          alt="Organic Farm" 
          layout="fill" 
          objectFit="cover" 
          style={{ opacity: 0.2 }}
        />
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(250, 183, 0, 0.1), rgba(0, 0, 0, 0.7))' }} />
      </Box>

      {/* Content */}
      <Box sx={{ position: 'relative', zIndex: 2, color: '#fff' }}>
        <Image src="/header/company_logo.png" alt="ARD Eco Organics" width={150} height={50} style={{ filter: 'brightness(0) invert(1)', marginBottom: '30px' }} />
        
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, fontFamily: '"Outfit", sans-serif', lineHeight: 1.2 }}>
          Nature's Purity, <br/> Delivered to You.
        </Typography>
        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4, maxWidth: '400px' }}>
          Join over 10,000+ customers who trust ARD Eco Organics for 100% natural, farm-direct products.
        </Typography>

        {/* Testimonial */}
        <Box sx={{ bgcolor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', p: 3, borderRadius: '16px', border: '1px solid rgba(255,255,255,0.2)' }}>
          <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 2 }}>
            "The cold-pressed coconut oil is simply unmatched. It feels amazing to support sustainable farming while getting premium quality!"
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography variant="h6" sx={{ color: '#1a1a1a', fontWeight: 800 }}>S</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Sarah Jenkins</Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>Verified Buyer</Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <style jsx global>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
      `}</style>
    </Box>
  );
};

export default AuthIllustration;
