import React from "react";
import { getMarkdownData } from "../../utils/markdown";
import { Fragment } from "react";
import { TwoColumnBanner } from "@/components/TwoColumnBanner";
import TabSection from "@/components/TabSection/index";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import BannerCarouselSection from "@/components/BannerCarouselSection/BannerCarouselSection";
import { Seo } from "@/components/Seo/Seo";
import ProductList from "@/components/ProductList";
function HomePage({ data, layoutData }) {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={data} />
      {data?.components?.map((componentdata, i) => {
        return (
          <Fragment key={i}>
            {(() => {
              switch (componentdata?.componentName) {
                case "tabSection":
                  return <TabSection data={componentdata?.items} />;
                case "BannerCarousel":
                  return <BannerCarouselSection data={componentdata?.items} />;
                case "ProductList":
                  return <ProductList data={componentdata?.items} />;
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
  return {
    props: {
      content,
      layoutData,
      data: {
        ...data,
      },
    },
  };
}

export default HomePage;
