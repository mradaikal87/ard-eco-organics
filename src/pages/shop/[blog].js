import React, { Fragment } from "react";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkHtml from "remark-html";
import { getShopList } from "../../../lib/shopList";
import { CallToActionSection } from "@/components/CallToActionSection/CallToActionSection";
import { Seo } from "@/components/Seo/Seo";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../../utils/layoutData";
import ThemeBannerSection from "@/components/ThemeBannerSection/ThemeBannerSection";
import ThemeSocialShare from "@/components/ThemeSocialShare/ThemeSocialShare";
const BlogPost = ({ post, layoutData }) => {
  return (
    <Layout layoutData={layoutData}>
      <Seo data={post} />
      {post?.components?.map((componentdata, i) => {
        return (
          <Fragment key={i}>
            {(() => {
              switch (componentdata?.componentName) {
                case "callToAction":
                  return <CallToActionSection data={componentdata?.items} />;
                case "ThemeBannerSection":
                  return (
                    <ThemeBannerSection
                      data={componentdata?.items}
                      content={post}
                    />
                  );

                // case "ThemeSocialShare":
                //   return <ThemeSocialShare data={componentdata?.items} />;
              }
            })()}
          </Fragment>
        );
      })}
    </Layout>
  );
};

export async function getStaticProps({ params }) {
  const posts = await getShopList();
  const post = posts.find(({ slug }) => slug === params?.blog);

  const content = await unified()
    .use(remarkParse)
    .use(remarkHtml)
    .process(post.content);

  const layoutData = getLayoutData();

  return {
    props: {
      layoutData,
      post: {
        ...post,
        html: content?.value,
      },
    },
  };
}

export async function getStaticPaths() {
  const posts = await getShopList();

  const paths = posts.map(post => {
    return {
      params: {
        blog: post?.slug,
      },
    };
  });

  return {
    paths,
    fallback: false,
  };
}

export default BlogPost;
