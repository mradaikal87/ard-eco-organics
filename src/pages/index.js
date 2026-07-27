import React, { useEffect } from "react";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import { Seo } from "@/components/Seo/Seo";
import { getAllProducts } from "../../lib/product";

import AOS from "aos";
import "aos/dist/aos.css";

import HeroCinematic from "@/components/Home/HeroCinematic";
import TrustStrip from "@/components/Home/TrustStrip";
import BentoCategories from "@/components/Home/BentoCategories";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import FarmStory from "@/components/Home/FarmStory";
import Testimonials from "@/components/Home/Testimonials";

function HomePage({ data, layoutData, product }) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: "ARD Eco Organics - Home", metaDescription: "Enjoy to Buy.", metaKeyword: "Shopping" }} />
      <HeroCinematic />
      <TrustStrip />
      <BentoCategories activeCategories={layoutData?.headerData?.megaMenu} />
      <FeaturedProducts products={product} />
      <FarmStory />
      <Testimonials />
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();
  const product = await getAllProducts();

  return {
    props: {
      layoutData,
      product,
    },
  };
}

export default HomePage;

