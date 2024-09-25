import React from "react";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkHtml from "remark-html";
import { getShopList } from "../../../lib/shopList";
import Layout from "@/components/Layout";
import { getLayoutData } from "../../../utils/layoutData";
import Link from "next/link";
import { Box, Container, Grid, Typography } from "@mui/material";
import LaunchIcon from "@mui/icons-material/Launch";
import { Height } from "@mui/icons-material";

const ShopBlogs = ({ posts, layoutData }) => {
  console.log(posts);

  return (
    <Layout layoutData={layoutData}>
      <Container>
        <div className="shop-blogs">
          <h1>Shop Blogs</h1>
          <Grid container>
            {posts.map((post, index) => (
              <div key={index} className="blog-post">
                <Link
                  href={
                    post?.slug != null && post?.slug != "#"
                      ? `shop/${post?.slug}`
                      : "#"
                  }
                  style={{
                    width: "95%",
                  }}
                  aria-label={post?.productTitle}
                >
                  <Box key={index} component={"div"} className="post-box">
                    <Box
                      component={"div"}
                      className="post-image"
                      sx={{
                        backgroundImage: post?.featuredImage
                          ? `url(${post?.featuredImage})`
                          : "",
                        width: "200px",
                        height: "200px",
                      }}
                    ></Box>
                    <Box component={"div"} className="post-content">
                      <Link href={"#"} aria-label={post?.productTitle}>
                        {post?.hubTitle && (
                          <Typography variant="h5" className="title">
                            {post?.hubTitle}
                          </Typography>
                        )}
                      </Link>
                      {post?.price && (
                        <Box
                          className="description"
                          dangerouslySetInnerHTML={{
                            __html: post?.price,
                          }}
                        />
                      )}
                      {post?.excerpt && (
                        <Box
                          className="news-description"
                          dangerouslySetInnerHTML={{
                            __html: post?.excerpt,
                          }}
                        />
                      )}
                      {post?.slug && (
                        <Link
                          href={post?.slug ? post?.slug : ""}
                          className="news-seemore-button"
                          aria-label="See More"
                          target="_blank"
                        >
                          See More <LaunchIcon className="news-launch-icon" />
                        </Link>
                      )}
                    </Box>
                  </Box>
                </Link>{" "}
              </div>
            ))}
          </Grid>
        </div>
      </Container>
    </Layout>
  );
};

export async function getStaticProps({ params }) {
  const posts = await getShopList();

  const parsedPosts = await Promise.all(
    posts.map(async post => {
      const content = await unified()
        .use(remarkParse)
        .use(remarkHtml)
        .process(post.content || "");

      return {
        ...post,
        html: content.value, // HTML content of the blog post
      };
    })
  );

  const layoutData = getLayoutData();

  return {
    props: {
      posts: parsedPosts, // Pass the parsed posts to the component
      layoutData,
    },
  };
}

export default ShopBlogs;
