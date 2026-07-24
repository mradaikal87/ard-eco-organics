import React from 'react';
import { Box, Typography, Container, Grid, Paper } from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';

const ContactInfoCards = ({ data }) => {
  const infoCards = [
    { icon: <LocationOnOutlinedIcon fontSize="large" />, title: 'Address', detail: data?.address, link: null },
    { icon: <PhoneOutlinedIcon fontSize="large" />, title: 'Phone', detail: data?.phone, link: `tel:${data?.phone?.replace(/[^0-9+]/g, '')}` },
    { icon: <EmailOutlinedIcon fontSize="large" />, title: 'Email', detail: data?.email, link: `mailto:${data?.email}` },
    { icon: <AccessTimeOutlinedIcon fontSize="large" />, title: 'Business Hours', detail: data?.hours, link: null },
  ];

  return (
    <Box sx={{ py: 10, bgcolor: '#fbfbfb', mt: -10, position: 'relative', zIndex: 3 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {infoCards.map((card, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx} data-aos="fade-up" data-aos-delay={idx * 150}>
              <Box
                component={card.link ? "a" : "div"}
                href={card.link}
                sx={{
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit',
                  height: '100%'
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: '24px',
                    bgcolor: '#fff',
                    textAlign: 'center',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                    transition: 'all 0.3s ease',
                    height: '100%',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      '& .icon-box': { bgcolor: '#fab700', color: '#fff', transform: 'scale(1.1)' }
                    }
                  }}
                >
                  <Box
                    className="icon-box"
                    sx={{
                      width: 70, height: 70,
                      margin: '0 auto 20px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      bgcolor: 'rgba(250, 183, 0, 0.1)',
                      color: '#fab700',
                      borderRadius: '50%',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{card.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>{card.detail}</Typography>
                </Paper>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ContactInfoCards;
