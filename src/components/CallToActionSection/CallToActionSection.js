import { Box, Grid, Typography } from "@mui/material";
import { Container } from "@mui/system";
import Image from "next/image";
import * as React from "react";
//
import Link from "next/link";
import { sanitize as sanitizeHtml } from '@/utils/sanitize';

export const CallToActionSection = props => {
  const ctaDescription = props?.data?.description
    ? props?.data?.description
    : "";
  return (
    <>
      <Box
        component="section"
        className={props?.Class ? `cta-section ${props?.Class}` : "cta-section"}
      >
        <Container maxWidth="xl">
          <div className="cta-wrapper">
            <Grid container>
              <Grid item lg={7} md={6}>
                <div className="cta-content-column" style={{ textAlign: props?.data?.textAlign || 'left' }}>
                  {props?.data?.logo && (
                    <Image
                      src={props?.data?.logo}
                      alt={
                        props?.data?.logo?.title
                          ? props?.data?.logo?.title
                          : "Company logo"
                      }
                      width={159}
                      height={33}
                      className="cta-logo"
                    />
                  )}
                  {props?.data?.preTitle && (
                    <Typography variant="h4" className="font-h5 cta-pretitle">
                      {props?.data?.preTitle}
                    </Typography>
                  )}
                  {props?.data?.title && (
                    <Typography variant="h2" className="font-h4 cta-title">
                      {props?.data?.title}
                    </Typography>
                  )}
                  {ctaDescription && (
                    <Box className="cta-description">
                      <Typography
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(ctaDescription) }}
                      />
                    </Box>
                  )}
                  {props?.data?.button && (
                    <div className="cta-banner-button">
                      <Link
                        href={props?.data?.button?.buttonUrl}
                        aria-label={props?.data?.button?.buttonName}
                        className="button-model btn"
                        style={{
                          backgroundColor: props?.data?.button
                            ?.buttonBackgroundColor
                            ? props?.data?.button?.buttonBackgroundColor
                            : "",
                          color: props?.data?.button?.buttonTextColor
                            ? props?.data?.button?.buttonTextColor
                            : "",
                        }}
                      >
                        {props?.data?.button?.buttonName}
                      </Link>
                    </div>
                  )}
                </div>
              </Grid>
              {props?.data?.backgroundImage && (
                <Grid
                  item
                  lg={5}
                  md={6}
                  className="cta-image"
                  style={{
                    backgroundImage: `url(${
                      props?.data?.backgroundImage
                        ? props?.data?.backgroundImage
                        : "none"
                    })`,
                    backgroundPosition: props?.data?.imagePosition
                      ? props?.data?.imagePosition
                      : "",
                  }}
                ></Grid>
              )}
            </Grid>
          </div>
        </Container>
      </Box>
    </>
  );
};
