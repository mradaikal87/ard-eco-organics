import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Seo } from "@/components/Seo/Seo";
import AuthLayout from "@/components/Auth/AuthLayout";
import SignupForm from "@/components/Auth/SignupForm";

export default function SignupPage({ layoutData }) {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: "Create Account - ARD Eco Organics" }} />
      <AuthLayout>
        <SignupForm />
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
