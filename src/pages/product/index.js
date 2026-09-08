import React, { useState, useEffect } from "react";
import { getLayoutData } from "../../../utils/layoutData";
import { getAllProducts } from "../../../lib/product";
import Layout from "@/components/Layout";
import { Seo } from "@/components/Seo/Seo";
import AOS from "aos";
import "aos/dist/aos.css";
import { useRouter } from "next/router";

import CategoryHero from "@/components/ProductListing/CategoryHero";
import CategoryNavigation from "@/components/ProductListing/CategoryNavigation";
import ProductGrid from "@/components/ProductListing/ProductGrid";
import WhyChooseARD from "@/components/ProductListing/WhyChooseARD";
import FAQSection from "@/components/ProductListing/FAQSection";
import CategoryCTA from "@/components/ProductListing/CategoryCTA";

export default function ProductListingPage({ pageData, layoutData, products }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [filteredProducts, setFilteredProducts] = useState(products);

  const router = useRouter();

  // Dynamically calculate available categories from the products prop
  const [availableCategories, setAvailableCategories] = useState(["All"]);

  useEffect(() => {
    if (products) {
      const cats = new Set(["All"]);
      products.forEach((p) => {
        if (p.category) {
          // Normalize capitalization (e.g., "coconut" -> "Coconut")
          const normalized = p.category.charAt(0).toUpperCase() + p.category.slice(1);
          cats.add(normalized);
        }
      });
      setAvailableCategories(Array.from(cats));
    }
  }, [products]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  useEffect(() => {
    const hash = router.asPath.split('#')[1];
    if (hash) {
      // Robustly find matching category by stripping special characters and lowercasing
      const targetCategory = availableCategories.find(
        cat => cat.toLowerCase().replace(/[^a-z0-9]/g, '') === hash.toLowerCase().replace(/[^a-z0-9]/g, '')
      );
      
      // Fallback for legacy mappings if needed
      const legacyMapping = {
        'fresh-coconut': 'Coconut',
      };
      
      const activeCat = targetCategory || legacyMapping[hash];
      
      if (activeCat && availableCategories.includes(activeCat)) {
        setActiveCategory(activeCat);
        setTimeout(() => {
          const el = document.getElementById('products');
          if(el) {
            const yOffset = -150; 
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({top: y, behavior: 'smooth'});
          }
        }, 100);
      }
    }
  }, [router.asPath, availableCategories]);

  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(
          (p) =>
            p.category && p.category.toLowerCase().replace(/[^a-z0-9]/g, '') === activeCategory.toLowerCase().replace(/[^a-z0-9]/g, '')
        )
      );
    }
  }, [activeCategory, products]);

  return (
    <Layout layoutData={layoutData}>
      <Seo data={{ metaTitle: pageData.metaTitle, metaDescription: pageData.metaDescription }} />
      <CategoryHero data={pageData.hero} />
      
      {/* Container for sticky nav and grid */}
      <div id="products">
        <CategoryNavigation 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
          categories={availableCategories}
        />
        <ProductGrid products={filteredProducts} />
      </div>

      <WhyChooseARD data={pageData.whyChooseUs} />
      <FAQSection data={pageData.faqs} />
      <CategoryCTA data={pageData.cta} />
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();
  const products = await getAllProducts();

  const pageData = {
    title: "Products",
    metaTitle: "Shop Organic Coconut Products | ARD Eco Organics",
    metaDescription: "Browse our premium selection of cold-pressed coconut oils, fresh coconuts, and eco-friendly farming solutions.",
    hero: {
      heading: "Premium Organic Products",
      subheading: "Traditionally extracted, chemical-free products made from carefully selected coconuts for everyday cooking, wellness, and farming.",
      backgroundImage: "/images/banner/product-banner.jpg"
    },
    whyChooseUs: {
      heading: "Why Choose ARD Products",
      cards: [
        { icon: "🌱", title: "100% Natural", desc: "Pure and unadulterated." },
        { icon: "🥥", title: "Cold Pressed", desc: "Retains all nutrients." },
        { icon: "🚜", title: "Farm Fresh", desc: "Directly from our farms." },
        { icon: "🚫", title: "Chemical Free", desc: "No preservatives used." },
        { icon: "♻", title: "Sustainable", desc: "Eco-friendly farming." },
        { icon: "✨", title: "Premium Quality", desc: "Export-grade products." }
      ]
    },
    faqs: {
      heading: "Frequently Asked Questions",
      items: [
        { question: "How should I store coconut oil?", answer: "Store in a cool, dry place away from direct sunlight. It will solidify at temperatures below 24°C, which is completely natural." },
        { question: "What is the shelf life?", answer: "Our cold-pressed coconut oil has a shelf life of 12 months when stored properly." },
        { question: "Is cocopeat suitable for all plants?", answer: "Yes! Cocopeat is an excellent growing medium for all types of indoor and outdoor plants, improving water retention and root aeration." },
        { question: "How is vermi compost produced?", answer: "Our vermi compost is naturally produced using earthworms to break down organic farm waste, resulting in a nutrient-rich fertilizer." },
        { question: "Do you deliver across India?", answer: "Yes, we deliver pan-India safely and securely." }
      ]
    },
    cta: {
      heading: "Ready to Choose Natural Products?",
      subheading: "Explore our collection and support sustainable farming.",
      button1: "Shop Now",
      link1: "#products",
      button2: "Contact Us",
      link2: "/contact"
    }
  };

  return {
    props: {
      pageData,
      layoutData,
      products,
    },
    revalidate: 1,
  };
}
