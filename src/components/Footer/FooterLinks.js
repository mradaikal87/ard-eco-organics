import React from 'react';
import { Box, Typography, Container, Grid } from '@mui/material';
import Link from 'next/link';

const FooterLinks = ({ data }) => {
  return (
    <Box sx={{ bgcolor: '#fbfbfb', pt: 25, pb: 10, borderTop: '1px solid #eee' }}>
      <Container maxWidth="xl">
        <Grid container spacing={6}>
          {/* Brand Info */}
          <Grid item xs={12} md={3}>
            <img src="/header/company_logo.png" alt="ARD Eco Organics" style={{ width: '150px', marginBottom: '20px' }} />
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 3 }}>
              We bring the purity of nature to your home with our premium organic products sourced directly from farms.
            </Typography>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{data?.contact?.phone}</Typography>
              <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>{data?.contact?.email}</Typography>
            </Box>
          </Grid>

          {/* Dynamic Columns */}
          {data?.columns?.map((col, idx) => (
            <Grid item xs={6} md={3} key={idx}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>
                {col.title}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {col.links?.map((link, lIdx) => (
                  <Link href={link.url} key={lIdx} style={{ textDecoration: 'none', color: '#666' }}>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        fontWeight: 500, 
                        transition: 'color 0.3s',
                        '&:hover': { color: '#fab700' }
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Link>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default FooterLinks;
