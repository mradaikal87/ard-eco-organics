import React from 'react';
import { Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

const steps = ['Cart', 'Address', 'Payment', 'Review'];

const CheckoutProgress = ({ currentStep }) => {
  const currentIndex = steps.indexOf(currentStep);

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 6, px: { xs: 0, md: 4 } }}>
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isActive = index === currentIndex;

        return (
          <React.Fragment key={index}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              {isCompleted ? (
                <CheckCircleIcon sx={{ color: '#4caf50', fontSize: 32 }} />
              ) : (
                <RadioButtonUncheckedIcon sx={{ color: isActive ? '#fab700' : '#ddd', fontSize: 32 }} />
              )}
              <Typography 
                variant="caption" 
                sx={{ 
                  fontWeight: isActive || isCompleted ? 800 : 500,
                  color: isActive || isCompleted ? '#1a1a1a' : '#999'
                }}
              >
                {step}
              </Typography>
            </Box>
            
            {index < steps.length - 1 && (
              <Box 
                sx={{ 
                  flexGrow: 1, 
                  height: 2, 
                  bgcolor: index < currentIndex ? '#4caf50' : '#eee',
                  mx: { xs: 1, sm: 2 },
                  mt: -3
                }} 
              />
            )}
          </React.Fragment>
        );
      })}
    </Box>
  );
};

export default CheckoutProgress;
