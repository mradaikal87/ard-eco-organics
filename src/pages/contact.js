import React, { useEffect } from "react";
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
  const layoutData = getLayoutData();

  const pageData = {
    title: "Contact Us",
    metaTitle: "Contact ARD Eco Organics | Get in Touch",
    metaDescription: "Contact us for product enquiries, wholesale orders, and customer support.",
    hero: {
      heading: "Contact ARD Eco Organics",
      subheading: "We're here to help with product enquiries, wholesale orders, and customer support.",
      backgroundImage: "/images/contact-bg.png",
      button1: "Shop Products",
      link1: "/product",
      button2: "Call Us",
      link2: "tel:+919876543210"
    },
    contactInfo: {
      address: "Thirumanamedu, Trichy, Tamil Nadu 621218, India",
      phone: "+91 9790520023",
      email: "ardecoorganics@gmail.com",
      hours: "Mon - Sat, 9:00 AM - 6:00 PM"
    },
    whyContactUs: {
      heading: "Why Contact Us",
      cards: [
        { icon: "👨‍🌾", title: "Expert Product Guidance" },
        { icon: "📦", title: "Wholesale Support" },
        { icon: "⚡", title: "Fast Response" },
        { icon: "🚜", title: "Farm Direct Products" },
        { icon: "🔒", title: "Secure Communication" },
        { icon: "❤️", title: "Friendly Customer Service" }
      ]
    },
    location: {
      heading: "Our Farm Location",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d979.5612695331528!2d78.77150395292291!3d10.868955095029452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf160bcf76e8d%3A0x7d0081b355c1ff31!2sVQ9C%2BFFF%2C%20Thirumanamedu%2C%20Tamil%20Nadu%20621218!5e0!3m2!1sen!2sin!4v1784919359511!5m2!1sen!2sin"
    },
    faqs: {
      heading: "Frequently Asked Questions",
      items: [
        { question: "How long does delivery take?", answer: "Standard delivery takes 3-5 business days within India." },
        { question: "Do you offer wholesale pricing?", answer: "Yes, we offer special pricing for bulk orders. Please use the contact form to request a quote." },
        { question: "How can I track my order?", answer: "Once shipped, you will receive a tracking link via email and SMS." },
        { question: "Are your products 100% organic?", answer: "Absolutely. Our products are sourced from our organic farms without any chemical fertilizers or pesticides." },
        { question: "What payment methods do you accept?", answer: "We accept all major credit cards, UPI, and Net Banking." },
        { question: "How do I contact customer support?", answer: "You can reach us via the contact form above, email, or WhatsApp." }
      ]
    },
    cta: {
      heading: "Ready to Experience Pure Organic Products?",
      button1: "Shop Now",
      link1: "/product",
      button2: "Call Now",
      link2: "tel:+919876543210"
    }
  };

  return {
    props: {
      pageData,
      layoutData,
    },
  };
}
