import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkHtml from "remark-html";
import React from "react";
import Layout from "@/components/Layout";
import { getAllProducts } from "../../../lib/product"; 
import { getLayoutData } from "../../../utils/layoutData";
import { Seo } from "@/components/Seo/Seo";
import { Box, Container, Grid } from "@mui/material";

// New Premium Components
import ProductHero from "@/components/ProductDetails/ProductHero";
import ProductGallery from "@/components/ProductDetails/ProductGallery";
import StickyPurchaseCard from "@/components/ProductDetails/StickyPurchaseCard";
import StickyMobilePurchaseBar from "@/components/ProductDetails/StickyMobilePurchaseBar";
import BenefitsSection from "@/components/ProductDetails/BenefitsSection";
import Specifications from "@/components/ProductDetails/Specifications";
import FAQSection from "@/components/ProductDetails/FAQSection";
import ProductCTA from "@/components/ProductDetails/ProductCTA";

function Page({ layoutData, page }) {
  // We use `page` as the main product object since it contains the markdown frontmatter
  return (
    <Layout layoutData={layoutData}>
      <Seo data={page} />
      
      <Box sx={{ pt: { xs: 4, md: 8 }, pb: 4, bgcolor: '#fff' }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, lg: 8 }}>
            {/* Left Column: Gallery & Story */}
            <Grid item xs={12} lg={7} xl={8}>
              <ProductHero product={page} />
              <Box sx={{ mt: 6 }}>
                <ProductGallery product={page} />
              </Box>
            </Grid>

            {/* Right Column: Sticky Purchase Flow */}
            <Grid item xs={12} lg={5} xl={4}>
              <StickyPurchaseCard product={page} />
            </Grid>
          </Grid>

          {/* Full Width Story/Benefits/Specs/FAQ below the fold */}
          <Box sx={{ mt: 10 }}>
            <BenefitsSection benefits={page?.benefits} />
            <Specifications specs={page?.specifications} />
            <FAQSection faq={page?.faq} />
            <ProductCTA product={page} />
          </Box>
        </Container>
      </Box>

      {/* Mobile Sticky Buy Button */}
      <StickyMobilePurchaseBar product={page} />
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  if (params?.productslug) {
    const allPages = await getAllProducts();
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
      revalidate: 1,
    };
  }

  return { notFound: true };
}

export async function getStaticPaths() {
  const allPages = await getAllProducts();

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
