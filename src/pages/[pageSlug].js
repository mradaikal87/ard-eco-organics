import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkHtml from "remark-html";

import React, { Fragment } from "react";
import Layout from "@/components/Layout";
import Productslider from "@/components/Productslider";
import { getPages } from "../../lib/pages";
import { getProductList } from "../../lib/product";
import { getLayoutData } from "../../utils/layoutData";

import { Seo } from "@/components/Seo/Seo";
import BannerSection from "@/components/BannerSection";
import ContentSection from "@/components/ContentSection";
import { CallToActionSection } from "@/components/CallToActionSection/CallToActionSection";
import ProductCard from "@/components/ProductCard/ProductCard";
import ProductWrapper from "@/components/ProductCard/ProductWrapper";
import { getcocoOilProduct } from "../../lib/cocoOil";
import ContactForm from "@/components/ContactForm";
import { getvermiProduct } from "../../lib/vermicompost";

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
    const products = await getProductList();
    const cocoOil = await getcocoOilProduct();
    const vermi = await getvermiProduct();

    const content = await unified()
      .use(remarkParse)
      .use(remarkHtml)
      .process(currentPage.content);

    const product = [...products, ...cocoOil, ...vermi];

    return {
      props: {
        layoutData,
        product,
        cocoOil,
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
    .filter(page => page?.slug)
    .map(page => ({
      params: { pageSlug: page.slug },
    }));

  return {
    paths,
    fallback: false,
  };
}

export default Page;
