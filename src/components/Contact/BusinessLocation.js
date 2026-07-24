import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import DirectionsOutlinedIcon from '@mui/icons-material/DirectionsOutlined';

const BusinessLocation = ({ data }) => {
  return (
    <Box sx={{ py: 10, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }} data-aos="fade-up">
          <Typography variant="h3" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif' }}>
            {data?.heading || 'Our Location'}
          </Typography>
          <Button
            variant="outlined"
            startIcon={<DirectionsOutlinedIcon />}
            href="https://maps.google.com/?q=Thirumanamedu,Trichy,Tamilnadu,India"
            target="_blank"
            sx={{
              color: '#1a1a1a', borderColor: '#1a1a1a', borderRadius: '20px', textTransform: 'none', fontWeight: 600,
              '&:hover': { bgcolor: '#1a1a1a', color: '#fff' }
            }}
          >
            Get Directions
          </Button>
        </Box>

        <Box 
          data-aos="fade-up" 
          data-aos-delay="200"
          sx={{ 
            width: '100%', 
            height: { xs: '400px', md: '600px' }, 
            borderRadius: '24px', 
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
          }}
        >
          <iframe 
            src={data?.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15668.618683569766!2d78.72895!3d10.95156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf2f4a56eaef3%3A0x6b8f74a004eb651!2sThirumanamedu%2C%20Tamil%20Nadu%20621218!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Business Location Map"
          />
        </Box>
      </Container>
    </Box>
  );
};

export default BusinessLocation;
