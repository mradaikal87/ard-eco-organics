import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkHtml from "remark-html";
import React, { Fragment } from "react";
import Layout from "@/components/Layout";
import { getProductList } from "../../../lib/product"; // Fetch data during build time
import { getLayoutData } from "../../../utils/layoutData";
import { Seo } from "@/components/Seo/Seo";
import BannerSection from "@/components/BannerSection";
import ProductWrapper from "@/components/ProductCard/ProductWrapper";
import { getcocoOilProduct } from "../../../lib/cocoOil";
import { getvermiProduct } from "../../../lib/vermicompost";

function Page({ layoutData, page, product }) {
  let productData = "";
  if (page?.tag) {
    productData = product?.filter(item => item.tag === page?.tag);
  } else {
    productData = product;
  }
  console.log("productData", product);
  return (
    <Layout layoutData={layoutData}>
      <Seo data={page} />
      {page?.components?.map((componentdata, i) => (
        <Fragment key={i}>
          {(() => {
            switch (componentdata?.componentName) {
              case "BannerSection":
                return (
                  <>
                    <BannerSection
                      data={componentdata?.items}
                      class="product-banner"
                    />
                    ;
                    {!page?.tag && (
                      <ProductWrapper
                        data={componentdata?.items}
                        pageData={productData}
                        tag={page?.tag ? page?.tag : ""}
                      />
                    )}
                  </>
                );
              case "Productsection":
                return (
                  <ProductWrapper
                    data={componentdata?.items}
                    pageData={productData}
                  />
                );

              default:
                return null;
            }
          })()}
        </Fragment>
      ))}{" "}
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  if (params?.productslug) {
    const pages = await getProductList();
    const cocoOilpages = await getcocoOilProduct();
    const vermipages = await getvermiProduct();
    const allPages = [...pages, ...cocoOilpages, ...vermipages];
    const currentPage = allPages.find(
      ({ slug }) => slug === params?.productslug
    );

    if (!currentPage) {
      return { notFound: true };
    }
    const layoutData = getLayoutData();

    const content = await unified()
      .use(remarkParse)
      .use(remarkHtml)
      .process(currentPage.content);

    return {
      props: {
        layoutData: layoutData, // Add actual layout data here
        product: allPages,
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
  const pages = await getProductList();
  const cocoOilpages = await getcocoOilProduct();
  const vermipages = await getvermiProduct();
  const allPages = [...pages, ...cocoOilpages, ...vermipages];

  const paths = allPages
    .filter(page => page?.slug)
    .map(page => ({
      params: { productslug: page.slug },
    }));

  return {
    paths,
    fallback: false,
  };
}

export default Page;
