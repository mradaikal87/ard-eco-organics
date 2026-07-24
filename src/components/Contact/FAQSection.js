import React, { useState } from 'react';
import { Box, Typography, Container, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const FAQSection = ({ data }) => {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ py: 12, bgcolor: '#fbfbfb' }}>
      <Container maxWidth="md">
        <Typography variant="h3" align="center" sx={{ fontWeight: 800, mb: 6, fontFamily: '"Outfit", sans-serif' }} data-aos="fade-up">
          {data?.heading}
        </Typography>

        <Box data-aos="fade-up" data-aos-delay="200">
          {data?.items?.map((faq, idx) => (
            <Accordion 
              key={idx} 
              expanded={expanded === `panel${idx}`} 
              onChange={handleChange(`panel${idx}`)}
              elevation={0}
              sx={{
                mb: 2,
                border: '1px solid #eee',
                borderRadius: '16px !important',
                '&:before': { display: 'none' }
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{ p: 3, '& .MuiAccordionSummary-content': { my: 0 } }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FAQSection;
