import React from "react";
import { getMarkdownData } from "../../utils/markdown";
import { Fragment } from "react";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import { Seo } from "@/components/Seo/Seo";
import Productslider from "@/components/Productslider";
import BannerSection from "@/components/BannerSection";
import ContentSection from "@/components/ContentSection";
import { CallToActionSection } from "@/components/CallToActionSection/CallToActionSection";
import { getAllProducts } from "../../lib/product";
import ProductCard from "@/components/ProductCard/ProductCard";

function HomePage({ data, layoutData, product }) {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={data} />
      {data?.components?.map((componentdata, i) => {
        return (
          <Fragment key={i}>
            {(() => {
              switch (componentdata?.componentName) {
                case "BannerSection":
                  return <BannerSection data={componentdata?.items} />;
                case "productCategory":
                  return (
                    <>
                      <Productslider data={componentdata?.items} />
                      {/* <ProductCard data={product} /> */}
                    </>
                  );
                case "contentSection":
                  return <ContentSection data={componentdata?.items} />;
                case "callToAction":
                  return <CallToActionSection data={componentdata?.items} />;
              }
            })()}
          </Fragment>
        );
      })}
    </Layout>
  );
}

export async function getStaticProps() {
  const { content, data } = getMarkdownData();
  const layoutData = getLayoutData();
  const product = await getAllProducts();

  return {
    props: {
      content,
      layoutData,
      product,
      data: {
        ...data,
      },
    },
  };
}

export default HomePage;
