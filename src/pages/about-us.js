import React, { useEffect } from "react";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import { Seo } from "@/components/Seo/Seo";
import AOS from "aos";
import "aos/dist/aos.css";

import AboutHero from "@/components/About/AboutHero";
import OurStory from "@/components/About/OurStory";
import WhyChooseUs from "@/components/About/WhyChooseUs";
import FarmingProcess from "@/components/About/FarmingProcess";
import OurPromise from "@/components/About/OurPromise";
import AboutCTA from "@/components/About/AboutCTA";

export default function AboutUsPage({ pageData, layoutData }) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <Layout layoutData={layoutData}>
      <Seo
        data={{
          metaTitle: pageData.metaTitle,
          metaDescription: pageData.metaDescription,
        }}
      />
      <AboutHero data={pageData.hero} />
      <OurStory data={pageData.ourStory} />
      <WhyChooseUs data={pageData.whyChooseUs} />
      <FarmingProcess data={pageData.farmingProcess} />
      <OurPromise data={pageData.ourPromise} />
      <AboutCTA data={pageData.aboutCTA} />
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();

  const pageData = {
    title: "About Us",
    metaTitle: "ARD Eco Organics - About Us",
    metaDescription:
      "Learn about our organic farming journey and our commitment to pure cold-pressed coconut products.",
    hero: {
      heading: "Growing Nature's Goodness, One Product at a Time.",
      subheading:
        "From our family farm to your kitchen, experience the true essence of traditional organic living.",
      backgroundImage: "/images/coco-banner.jpeg",
      buttonText: "Shop Products",
      buttonLink: "/product",
      contactText: "Contact Us",
      contactLink: "/contact",
    },
    ourStory: {
      image: "/images/coco-tree.jpeg",
      heading: "Our Roots",
      content:
        "ARD Eco Organics was born out of a deep respect for traditional farming and a passion for providing unadulterated, chemical-free coconut products. What started as a small family farm has blossomed into a trusted source for cold-pressed oils and sustainable agricultural products.",
      mission:
        "Our mission is to bring you cold-pressed coconut oil that is as pure as nature intended. No chemicals, no preservatives, just 100% natural goodness extracted with care.",
      milestones: [
        {
          year: "2010",
          title: "Farm Established",
          desc: "Our organic journey begins.",
        },
        {
          year: "2015",
          title: "First Cold Press",
          desc: "Traditional wood churning starts.",
        },
        {
          year: "2020",
          title: "National Reach",
          desc: "Delivering across India.",
        },
        {
          year: "Today",
          title: "Premium D2C Brand",
          desc: "Loved by thousands of families.",
        },
      ],
    },
    whyChooseUs: {
      heading: "Why Choose ARD Eco Organics",
      cards: [
        {
          icon: "🌱",
          title: "100% Natural Ingredients",
          desc: "No hidden chemicals.",
        },
        {
          icon: "🥥",
          title: "Cold Pressed Process",
          desc: "Nutrients fully retained.",
        },
        { icon: "🚜", title: "Farm Direct", desc: "Straight from our soil." },
        {
          icon: "♻",
          title: "Sustainable Agriculture",
          desc: "Eco-friendly practices.",
        },
        {
          icon: "✔",
          title: "Quality Tested",
          desc: "Highest safety standards.",
        },
        {
          icon: "❤️",
          title: "Trusted by Families",
          desc: "Over 5000 happy customers.",
        },
      ],
    },
    farmingProcess: {
      heading: "From Soil to Soul",
      steps: [
        {
          title: "Farm Preparation",
          desc: "Nutrient-rich organic soil.",
          icon: "1",
        },
        { title: "Growing", desc: "Natural sunlight & water.", icon: "2" },
        { title: "Harvesting", desc: "Handpicked at maturity.", icon: "3" },
        { title: "Processing", desc: "Traditional cold press.", icon: "4" },
        { title: "Quality Check", desc: "Rigorous lab testing.", icon: "5" },
        { title: "Delivery", desc: "Fresh to your door.", icon: "6" },
      ],
    },
    ourPromise: {
      heading: "Our Promise to You",
      promises: [
        "No Artificial Chemicals",
        "Premium Quality",
        "Eco-Friendly Practices",
        "Fresh from Farm",
        "Secure Packaging",
        "Customer Satisfaction",
      ],
    },
    aboutCTA: {
      heading: "Experience Pure Organic Living",
      subheading:
        "Join our family of health-conscious customers and discover the difference of truly natural products.",
      button1: "Shop Now",
      link1: "/product",
      button2: "Contact Us",
      link2: "/contact",
    },
  };

  return {
    props: {
      pageData,
      layoutData,
    },
  };
}
