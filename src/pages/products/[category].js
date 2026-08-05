import React, { Fragment } from "react";
import Layout from "@/components/Layout";
import { getAllProducts } from "../../../lib/product";
import { getLayoutData } from "../../../utils/layoutData";
import { Seo } from "@/components/Seo/Seo";
import BannerSection from "@/components/BannerSection";
import ProductWrapper from "@/components/ProductCard/ProductWrapper";

function CategoryPage({ layoutData, page, product }) {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={page} />
      <BannerSection data={page.banner} />
      <ProductWrapper
        data={{
          title: page.categoryName,
          category: page.originalCategory,
          marginBottom: "60px"
        }}
        pageData={product}
      />
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  if (params?.category) {
    const allProducts = await getAllProducts();
    
    // Find the original category name that matches the slug
    // e.g. "Coconut Oil" -> "coconut-oil"
    const uniqueCategories = [...new Set(allProducts.map(p => p.category).filter(Boolean))];
    const originalCategory = uniqueCategories.find(
      cat => cat.toLowerCase().replace(/\s+/g, '-') === params.category
    );

    if (!originalCategory) {
      return { notFound: true };
    }

    const layoutData = getLayoutData();
    const categoryProducts = allProducts.filter(p => p.category === originalCategory);

    const page = {
      metaTitle: `ARD Eco Organics - ${originalCategory}`,
      metaDescription: `View all products in our ${originalCategory} category.`,
      categoryName: originalCategory.charAt(0).toUpperCase() + originalCategory.slice(1),
      originalCategory,
      banner: {
        title: originalCategory.charAt(0).toUpperCase() + originalCategory.slice(1),
        description: `Explore our collection of ${originalCategory} products.`,
        textalign: "center",
        backgroundImage: "/images/banner/product-banner.jpg",
        banneropacity: true,
      }
    };

    return {
      props: {
        layoutData,
        product: categoryProducts,
        page,
      },
      revalidate: 1,
    };
  }

  return { notFound: true };
}

export async function getStaticPaths() {
  const allProducts = await getAllProducts();
  const uniqueCategories = [...new Set(allProducts.map(p => p.category).filter(Boolean))];

  const paths = uniqueCategories.map(cat => ({
    params: { category: cat.toLowerCase().replace(/\s+/g, '-') },
  }));

  return {
    paths,
    fallback: false,
  };
}

export default CategoryPage;
