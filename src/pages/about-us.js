import React, { useEffect } from "react";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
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
      <Seo data={{ metaTitle: pageData.metaTitle, metaDescription: pageData.metaDescription }} />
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
  const filePath = path.join(process.cwd(), "src/_pages/about-us.md");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data } = matter(fileContents);
  const layoutData = getLayoutData();

  return {
    props: {
      pageData: data,
      layoutData,
    },
  };
}
