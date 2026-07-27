import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Grid, Button, Paper, FormControlLabel, Checkbox } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  firstName: Yup.string().required('First Name is required'),
  lastName: Yup.string().required('Last Name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  phone: Yup.string().min(10, 'Phone must be at least 10 digits').required('Phone is required'),
  address: Yup.string().required('Address is required'),
  city: Yup.string().required('City is required'),
  state: Yup.string().required('State is required'),
  zip: Yup.string().required('Pincode is required'),
});

const AddressForm = ({ initialData, onSubmit }) => {
  const [useNewAddress, setUseNewAddress] = useState(!initialData?.address1);

  useEffect(() => {
    if (initialData?.address1) {
      setUseNewAddress(false);
    }
  }, [initialData]);

  const formik = useFormik({
    initialValues: {
      firstName: initialData?.name?.split(' ')[0] || '',
      lastName: initialData?.name?.split(' ')[1] || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
      address: initialData?.address1 || '',
      city: initialData?.city || '',
      state: initialData?.state || '',
      zip: initialData?.zipCode || '',
      country: initialData?.country || 'India',
    },
    enableReinitialize: true,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  return (
    <Paper elevation={0} sx={{ p: 4, borderRadius: '24px', border: '1px solid #eee' }}>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 4 }}>Shipping Details</Typography>
      {initialData?.address1 && (
        <FormControlLabel
          control={<Checkbox checked={useNewAddress} onChange={(e) => setUseNewAddress(e.target.checked)} sx={{ color: '#fab700', '&.Mui-checked': { color: '#fab700' } }} />}
          label="Ship to a different address"
          sx={{ mb: 3 }}
        />
      )}
      
      {!useNewAddress && initialData?.address1 ? (
        <Box sx={{ mb: 4, p: 3, bgcolor: '#fbfbfb', borderRadius: '12px' }}>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>{initialData.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {initialData.address1} {initialData.address2 ? `, ${initialData.address2}` : ''} <br/>
            {initialData.city}, {initialData.state} - {initialData.zipCode} <br/>
            Phone: {formik.values.phone || 'Please enter phone below to continue'} <br/>
            Email: {initialData.email}
          </Typography>
          {!formik.values.phone && (
            <TextField 
              fullWidth margin="normal" size="small" id="phone" name="phone" label="Phone Number" 
              value={formik.values.phone} onChange={formik.handleChange} 
              error={formik.touched.phone && Boolean(formik.errors.phone)} 
              helperText={formik.touched.phone && formik.errors.phone} 
              sx={{ mt: 2, maxWidth: 300, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} 
            />
          )}
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
            <Button onClick={() => formik.handleSubmit()} variant="contained" sx={{ bgcolor: '#1a1a1a', color: '#fff', px: 6, py: 1.5, borderRadius: '50px', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#333' } }}>
              Continue to Payment
            </Button>
          </Box>
        </Box>
      ) : (
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth id="firstName" name="firstName" label="First Name" value={formik.values.firstName} onChange={formik.handleChange} error={formik.touched.firstName && Boolean(formik.errors.firstName)} helperText={formik.touched.firstName && formik.errors.firstName} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth id="lastName" name="lastName" label="Last Name" value={formik.values.lastName} onChange={formik.handleChange} error={formik.touched.lastName && Boolean(formik.errors.lastName)} helperText={formik.touched.lastName && formik.errors.lastName} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth id="email" name="email" label="Email Address" type="email" value={formik.values.email} onChange={formik.handleChange} error={formik.touched.email && Boolean(formik.errors.email)} helperText={formik.touched.email && formik.errors.email} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth id="phone" name="phone" label="Phone Number" value={formik.values.phone} onChange={formik.handleChange} error={formik.touched.phone && Boolean(formik.errors.phone)} helperText={formik.touched.phone && formik.errors.phone} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth id="address" name="address" label="Street Address" value={formik.values.address} onChange={formik.handleChange} error={formik.touched.address && Boolean(formik.errors.address)} helperText={formik.touched.address && formik.errors.address} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth id="city" name="city" label="City" value={formik.values.city} onChange={formik.handleChange} error={formik.touched.city && Boolean(formik.errors.city)} helperText={formik.touched.city && formik.errors.city} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth id="state" name="state" label="State" value={formik.values.state} onChange={formik.handleChange} error={formik.touched.state && Boolean(formik.errors.state)} helperText={formik.touched.state && formik.errors.state} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth id="zip" name="zip" label="Pincode" value={formik.values.zip} onChange={formik.handleChange} error={formik.touched.zip && Boolean(formik.errors.zip)} helperText={formik.touched.zip && formik.errors.zip} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }} />
            </Grid>
          </Grid>
          
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#1a1a1a', color: '#fff', px: 6, py: 1.5, borderRadius: '50px', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#333' } }}>
              Continue to Payment
            </Button>
          </Box>
        </form>
      )}
    </Paper>
  );
};

export default AddressForm;
