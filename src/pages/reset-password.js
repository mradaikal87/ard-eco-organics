import React, { useState } from "react";
import { useRouter } from "next/router";
import { Box, Typography, Button } from "@mui/material";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Seo } from "@/components/Seo/Seo";
import AuthLayout from "@/components/Auth/AuthLayout";
import ForgotPasswordForm from "@/components/Auth/ForgotPasswordForm";
import OTPVerification from "@/components/Auth/OTPVerification";
import ResetPasswordForm from "@/components/Auth/ResetPasswordForm";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Link from 'next/link';

export default function ResetPasswordPage({ layoutData }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const handleEmailSent = (sentEmail) => {
    setEmail(sentEmail);
    setStep(2);
  };

  const handleOtpVerify = (verifiedOtp) => {
    setOtp(verifiedOtp);
    setStep(3);
  };

  const handleResetComplete = () => {
    setStep(4);
  };

  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: "Reset Password - ARD Eco Organics" }} />
      <AuthLayout>
        {step === 1 && (
          <ForgotPasswordForm onEmailSent={handleEmailSent} />
        )}
        
        {step === 2 && (
          <OTPVerification email={email} onVerify={handleOtpVerify} />
        )}
        
        {step === 3 && (
          <ResetPasswordForm otp={otp} onResetComplete={handleResetComplete} />
        )}

        {step === 4 && (
          <Box sx={{ textAlign: 'center' }}>
            <CheckCircleIcon sx={{ fontSize: 100, color: '#4caf50', mb: 2 }} data-aos="zoom-in" />
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, fontFamily: '"Outfit", sans-serif' }}>Success!</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
              Your password has been successfully updated.
            </Typography>
            <Link href="/login" passHref>
              <Button 
                fullWidth 
                variant="contained" 
                sx={{ 
                  bgcolor: '#1a1a1a', 
                  color: '#fff', 
                  py: 1.5, 
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#333' }
                }}
              >
                Back to Login
              </Button>
            </Link>
          </Box>
        )}
      </AuthLayout>
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();
  return {
    props: {
      layoutData,
    },
  };
}
