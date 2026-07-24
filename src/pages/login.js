import Layout from "@/components/Layout";
import { getLayoutData } from "../../utils/layoutData";
import { Seo } from "@/components/Seo/Seo";
import AuthLayout from "@/components/Auth/AuthLayout";
import LoginForm from "@/components/Auth/LoginForm";

export default function LoginPage({ layoutData }) {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: "Sign In - ARD Eco Organics" }} />
      <AuthLayout>
        <LoginForm />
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
