import React, { useState, useEffect } from "react";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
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
      const mapping = {
        'coconut-oil': 'Coconut Oil',
        'fresh-coconut': 'Coconut',
        'cocopeat': 'Cocopeat',
        'vermi-compost': 'Vermi Compost'
      };
      if (mapping[hash]) {
        setActiveCategory(mapping[hash]);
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
  }, [router.asPath]);

  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(
          (p) =>
            p.category?.toLowerCase() === activeCategory.toLowerCase()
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
          categories={["All", "Coconut", "Coconut Oil", "Cocopeat", "Vermi Compost"]}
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
  const filePath = path.join(process.cwd(), "src/_pages/product.md");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data } = matter(fileContents);
  
  const layoutData = getLayoutData();
  const products = await getAllProducts();

  return {
    props: {
      pageData: data,
      layoutData,
      products,
    },
  };
}
