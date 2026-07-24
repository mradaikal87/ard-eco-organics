import React, { useEffect } from "react";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import { Seo } from "@/components/Seo/Seo";
import AOS from "aos";
import "aos/dist/aos.css";

import ContactHero from "@/components/Contact/ContactHero";
import ContactInfoCards from "@/components/Contact/ContactInfoCards";
import ContactFormSection from "@/components/Contact/ContactFormSection";
import WhyContactUs from "@/components/Contact/WhyContactUs";
import BusinessLocation from "@/components/Contact/BusinessLocation";
import FAQSection from "@/components/Contact/FAQSection";
import ContactCTA from "@/components/Contact/ContactCTA";
import FloatingContactButtons from "@/components/Contact/FloatingContactButtons";

export default function ContactPage({ pageData, layoutData }) {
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
      <ContactHero data={pageData.hero} />
      <ContactInfoCards data={pageData.contactInfo} />
      <ContactFormSection />
      <WhyContactUs data={pageData.whyContactUs} />
      <BusinessLocation data={pageData.location} />
      <FAQSection data={pageData.faqs} />
      <ContactCTA data={pageData.cta} />
      <FloatingContactButtons phone={pageData.contactInfo?.phone} />
    </Layout>
  );
}

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "src/_pages/contact.md");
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
