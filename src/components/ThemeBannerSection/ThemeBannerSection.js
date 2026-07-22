import React from "react";
import Link from "next/link";

import { Box, Container, Typography } from "@mui/material";
import ThemeContentSection from "../ThemeContentSection/ThemeContentSection";
import { sanitize as sanitizeHtml } from '@/utils/sanitize';

export default function ThemeBannerSection(props) {
  const heroDescription = props?.data?.heroImageDescription
    ? props?.data?.heroImageDescription
    : "";
  return (
    <>
      {props?.data && (
        <Box
          component="section"
          className={`theme-banner-section ${
            props?.class ? props?.class : ""
          } `}
        >
          <Box
            component="div"
            className="banner-bg-image"
            style={{
              backgroundImage: `url(${
                props?.data?.heroImageBackgroundImage
                  ? props?.data?.heroImageBackgroundImage
                  : "none"
              })`,
            }}
          >
            <Container maxWidth="lg">
              {props?.data?.hubTitle && (
                <Typography
                  variant="h1"
                  component="h1"
                  className="theme-banner-heading font-h2"
                >
                  {props?.data?.hubTitle}
                </Typography>
              )}

              {heroDescription && (
                <Box className="theme-banner-description ">
                  <Typography
                    className="description"
                    dangerouslySetInnerHTML={{
                      __html: sanitizeHtml(heroDescription),
                    }}
                  />
                </Box>
              )}
            </Container>
          </Box>
          {props?.content && (
            <ThemeContentSection
              data={props?.content}
              class="post-content-section blog-posts"
            />
          )}
        </Box>
      )}
    </>
  );
}
