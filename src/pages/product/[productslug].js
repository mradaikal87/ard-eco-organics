import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkHtml from "remark-html";
import React, { Fragment } from "react";
import Layout from "@/components/Layout";
import { getProductList } from "../../../lib/product"; // Fetch data during build time
import { Seo } from "@/components/Seo/Seo";
import BannerSection from "@/components/BannerSection";
import ContentSection from "@/components/ContentSection";
import { CallToActionSection } from "@/components/CallToActionSection/CallToActionSection";
import { getLayoutData } from "../../../utils/layoutData";
import Image from "next/image";

function Page({ layoutData, page, product }) {
  return (
    <Layout layoutData={layoutData}>
      <h1 className="text-3xl font-bold mb-4">{page.Title}</h1>

      {page.featuredImage && (
        <Image
          src={page.featuredImage}
          alt={page.Title}
          width={800}
          height={500}
          className="rounded"
        />
      )}

      <p className="mt-4 text-lg font-semibold">Price: ₹{page.price}</p>
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  if (params?.productslug) {
    const pages = await getProductList();
    const currentPage = pages.find(({ slug }) => slug === params?.productslug);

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
        product: pages,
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

  const paths = pages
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
