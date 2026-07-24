import React, { useState } from 'react';
import { Box, Typography, Container, Button, TextField, MenuItem, Paper, Alert } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';

const validationSchema = Yup.object({
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  phone: Yup.string().matches(/^[0-9+\s\-]+$/, 'Enter a valid phone number').required('Phone is required'),
  enquiryType: Yup.string().required('Please select an enquiry type'),
  subject: Yup.string().required('Subject is required'),
  message: Yup.string().required('Message is required'),
});

const ContactFormSection = () => {
  const [status, setStatus] = useState({ type: '', message: '' });

  const formik = useFormik({
    initialValues: {
      fullName: '', email: '', phone: '', enquiryType: '', subject: '', message: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setStatus({ type: '', message: '' });
      try {
        const res = await axios.post('/api/contact', values);
        setStatus({ type: 'success', message: res.data.message || 'Message sent successfully!' });
        resetForm();
      } catch (error) {
        setStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
      }
      setSubmitting(false);
    },
  });

  return (
    <Box sx={{ py: 10, bgcolor: '#fff' }} id="contact-form">
      <Container maxWidth="md">
        <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, borderRadius: '32px', bgcolor: '#f9f9f9', border: '1px solid #eee' }} data-aos="fade-up">
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontFamily: '"Outfit", sans-serif' }}>Send a Message</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>We will get back to you as soon as possible.</Typography>

          {status.message && (
            <Alert severity={status.type} sx={{ mb: 4, borderRadius: '12px' }}>{status.message}</Alert>
          )}

          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3, mb: 3 }}>
              <TextField fullWidth id="fullName" name="fullName" label="Full Name"
                value={formik.values.fullName} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.fullName && Boolean(formik.errors.fullName)} helperText={formik.touched.fullName && formik.errors.fullName}
                variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#fff' } }}
              />
              <TextField fullWidth id="email" name="email" label="Email Address"
                value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)} helperText={formik.touched.email && formik.errors.email}
                variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#fff' } }}
              />
              <TextField fullWidth id="phone" name="phone" label="Phone Number"
                value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.phone && Boolean(formik.errors.phone)} helperText={formik.touched.phone && formik.errors.phone}
                variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#fff' } }}
              />
              <TextField fullWidth select id="enquiryType" name="enquiryType" label="Enquiry Type"
                value={formik.values.enquiryType} onChange={formik.handleChange} onBlur={formik.handleBlur}
                error={formik.touched.enquiryType && Boolean(formik.errors.enquiryType)} helperText={formik.touched.enquiryType && formik.errors.enquiryType}
                variant="outlined" sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#fff' } }}
              >
                <MenuItem value="General">General Enquiry</MenuItem>
                <MenuItem value="Product Information">Product Information</MenuItem>
                <MenuItem value="Wholesale">Wholesale Pricing</MenuItem>
                <MenuItem value="Bulk Order">Bulk Order</MenuItem>
                <MenuItem value="Customer Support">Customer Support</MenuItem>
              </TextField>
            </Box>

            <TextField fullWidth id="subject" name="subject" label="Subject" sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#fff' } }}
              value={formik.values.subject} onChange={formik.handleChange} onBlur={formik.handleBlur}
              error={formik.touched.subject && Boolean(formik.errors.subject)} helperText={formik.touched.subject && formik.errors.subject}
            />

            <TextField fullWidth id="message" name="message" label="Message" multiline rows={4} sx={{ mb: 4, '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#fff' } }}
              value={formik.values.message} onChange={formik.handleChange} onBlur={formik.handleBlur}
              error={formik.touched.message && Boolean(formik.errors.message)} helperText={formik.touched.message && formik.errors.message}
            />

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button type="button" onClick={formik.handleReset} variant="text" sx={{ color: '#666', fontWeight: 600 }}>Reset</Button>
              <Button type="submit" variant="contained" disabled={formik.isSubmitting} sx={{ bgcolor: '#1a1a1a', color: '#fff', px: 4, py: 1.5, borderRadius: '30px', fontWeight: 600, '&:hover': { bgcolor: '#fab700', color: '#1a1a1a' } }}>
                {formik.isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default ContactFormSection;
