import React, { useState, useEffect } from 'react';
import { Box, Typography, Container, Fade } from '@mui/material';

const AnnouncementBar = ({ messages }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!messages || messages.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [messages]);

  if (!messages || messages.length === 0) return null;

  return (
    <Box sx={{ bgcolor: '#1a1a1a', color: '#fff', py: 1, textAlign: 'center' }}>
      <Container maxWidth="xl">
        {messages.map((msg, index) => (
          <Fade in={currentIndex === index} timeout={500} key={index} unmountOnExit={false}>
            <Typography 
              variant="body2" 
              sx={{ 
                fontWeight: 600, 
                display: currentIndex === index ? 'block' : 'none',
                animation: currentIndex === index ? 'none' : 'none' 
              }}
            >
              {msg}
            </Typography>
          </Fade>
        ))}
      </Container>
    </Box>
  );
};

export default AnnouncementBar;
