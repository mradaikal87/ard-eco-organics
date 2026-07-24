import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkHtml from "remark-html";

import React, { Fragment } from "react";
import Layout from "@/components/Layout";
import Productslider from "@/components/Productslider";
import { getPages } from "../../lib/pages";
import { getAllProducts } from "../../lib/product";
import { getLayoutData } from "../../utils/layoutData";

import { Seo } from "@/components/Seo/Seo";
import BannerSection from "@/components/BannerSection";
import ContentSection from "@/components/ContentSection";
import { CallToActionSection } from "@/components/CallToActionSection/CallToActionSection";
import ProductCard from "@/components/ProductCard/ProductCard";
import ProductWrapper from "@/components/ProductCard/ProductWrapper";
import ContactForm from "@/components/ContactForm";

function Page({ layoutData, page, product }) {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={page} />
      {page?.components?.map((componentdata, i) => (
        <Fragment key={i}>
          {(() => {
            switch (componentdata?.componentName) {
              case "BannerSection":
                return <BannerSection data={componentdata?.items} />;

              case "Productsection":
                return (
                  <ProductWrapper
                    data={componentdata?.items}
                    pageData={product}
                  />
                );

              case "contentSection":
                return <ContentSection data={componentdata?.items} />;
              case "callToAction":
                return <CallToActionSection data={componentdata?.items} />;
              case "contectform":
                return <ContactForm data={componentdata?.items} />;
              default:
                return null;
            }
          })()}
        </Fragment>
      ))}
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  if (params?.pageSlug) {
    const pages = await getPages();

    const currentPage = pages.find(({ slug }) => slug === params?.pageSlug);

    if (!currentPage) {
      return { notFound: true };
    }

    const layoutData = getLayoutData();

    const hasProductSection = currentPage?.components?.some(
      c => c?.componentName === "Productsection"
    );

    let product = [];
    if (hasProductSection) {
      product = await getAllProducts();
      
      // For the main /product page, dynamically generate Productsections for all categories
      if (currentPage.slug === 'product' && currentPage.components) {
        const uniqueCategories = [...new Set(product.map(p => p.category).filter(Boolean))];
        
        const firstProductIdx = currentPage.components.findIndex(c => c.componentName === 'Productsection');
        const lastProductIdx = currentPage.components.findLastIndex(c => c.componentName === 'Productsection');
        
        if (firstProductIdx !== -1) {
          const dynamicSections = uniqueCategories.map(cat => ({
            componentName: 'Productsection',
            items: {
              title: cat.charAt(0).toUpperCase() + cat.slice(1),
              category: cat,
              link: `/products/${cat.toLowerCase().replace(/\s+/g, '-')}`,
              linkText: 'View All',
              marginBottom: '0px'
            }
          }));
          
          // Replace all existing Productsection elements with our dynamic ones
          currentPage.components.splice(firstProductIdx, lastProductIdx - firstProductIdx + 1, ...dynamicSections);
        }
      }
    }

    const content = await unified()
      .use(remarkParse)
      .use(remarkHtml)
      .process(currentPage.content);

    return {
      props: {
        layoutData,
        product,
        page: {
          ...currentPage,
          html: content.value,
        },
      },
    };
  }

  return { notFound: true };
}

export async function getStaticPaths() {
  const pages = await getPages();

  const paths = pages
    .filter(page => page?.slug && !['about-us', 'contact', 'product'].includes(page.slug))
    .map(page => ({
      params: { pageSlug: page.slug },
    }));

  return {
    paths,
    fallback: false,
  };
}

export default Page;
