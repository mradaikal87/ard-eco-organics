import React from "react";
import { getMarkdownData } from "../../utils/markdown";
import { Fragment } from "react";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import BannerCarouselSection from "@/components/BannerCarouselSection/BannerCarouselSection";
import { Seo } from "@/components/Seo/Seo";
import Productslider from "@/components/Productslider";
function HomePage({ data, layoutData }) {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={data} />
      {data?.components?.map((componentdata, i) => {
        return (
          <Fragment key={i}>
            {(() => {
              switch (componentdata?.componentName) {                
                case "BannerCarousel":
                  return <BannerCarouselSection data={componentdata?.items} />;
                case "Productslider":
                  return <Productslider data={componentdata?.items} />;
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
