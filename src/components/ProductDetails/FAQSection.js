import React from 'react';
import { Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const FAQSection = ({ faq }) => {
  if (!faq || faq.length === 0) return null;

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, maxWidth: '800px', mx: 'auto' }} data-aos="fade-up">
      <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 800, mb: 6, fontFamily: '"Outfit", sans-serif' }}>
        Frequently Asked Questions
      </Typography>

      {faq.map((item, idx) => (
        <Accordion 
          key={idx} 
          disableGutters 
          elevation={0} 
          sx={{ 
            bgcolor: 'transparent',
            borderBottom: '1px solid #eee',
            '&:before': { display: 'none' },
            py: 1
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#fab700' }} />}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>{item.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FAQSection;
