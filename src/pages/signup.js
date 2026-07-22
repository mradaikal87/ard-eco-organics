import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import SignupForm from "@/components/SignupForm/SignupForm";
import { Box } from "@mui/material";

export default function SignupPage({ layoutData }) {
  return (
    <Layout layoutData={layoutData}>
      <Box 
        sx={{ 
          minHeight: '70vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          backgroundImage: 'url(/images/contact-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          py: 5 
        }}
      >
        <Box sx={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', p: 4, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.1)', backdropFilter: 'blur(5px)' }}>
          <SignupForm />
        </Box>
      </Box>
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
