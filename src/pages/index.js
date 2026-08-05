import React, { useEffect } from "react";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import { Seo } from "@/components/Seo/Seo";
import { getAllProducts } from "../../lib/product";

import AOS from "aos";
import "aos/dist/aos.css";

import HeroCinematic from "@/components/Home/HeroCinematic";
import TrustStrip from "@/components/Home/TrustStrip";
import CounterStats from "@/components/Home/CounterStats";
import BentoCategories from "@/components/Home/BentoCategories";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import HealthBenefits from "@/components/Home/HealthBenefits";
import ComparisonTable from "@/components/Home/ComparisonTable";
import VideoBanner from "@/components/Home/VideoBanner";
import RecipeSection from "@/components/Home/RecipeSection";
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
      <Seo data={{ metaTitle: "ARD Eco Organics - 100% Pure & Natural Coconut Products", metaDescription: "Discover pure cold-pressed coconut oil, fresh coconuts, and organic farm products.", metaKeyword: "Coconut Oil, Cold Pressed, Organic Coconut, ARD Eco" }} />
      <HeroCinematic />
      <TrustStrip />
      <CounterStats />
      <BentoCategories activeCategories={layoutData?.headerData?.megaMenu} />
      <FeaturedProducts products={product} />
      <HealthBenefits />
      <ComparisonTable />
      <VideoBanner />
      <RecipeSection />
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

