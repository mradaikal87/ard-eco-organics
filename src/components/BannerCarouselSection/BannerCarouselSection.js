import { Box, Grid, Typography } from "@mui/material";
import React, { Fragment } from "react";
import Slider from "react-slick";

export default function BannerCarouselSection({ data }) {
  const settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    dots: true,
    pauseOnHover: true,
  };
  return (
    <Box component="section" className="banner-carousel-section">
      <Slider {...settings}>
        {data?.carousel?.map((carouselItems, index) => {
          const carouselDescription = carouselItems?.description
            ? carouselItems?.description
            : "";
          return (
            <Box className="carouselItemWrapper" key={index}>
              <Box
                className="bg-image"
                sx={{
                  backgroundImage: `url(${
                    carouselItems?.carouselBackgroundImage
                      ? carouselItems?.carouselBackgroundImage
                      : ""
                  })`,
                  backgroundSize: "cover",
                  height: "600px",
                  
                }}
              >
                <Box className="carousel-detail">
                  {carouselItems?.title && (
                    <Typography variant="h1" className="carousel-title">
                      {carouselItems?.title}
                    </Typography>
                  )}
                  <Box
                    className="carousel-description"
                    dangerouslySetInnerHTML={{
                      __html: carouselDescription,
                    }}
                  />
                  {carouselItems?.button && (
                    <Box className="carousel-button-wrapper">
                      {carouselItems?.button?.map((button, buttonIndex) => {
                        return (
                          <Fragment key={buttonIndex}>
                            {button?.buttonName && (
                              <a
                                className="btn"
                                href={
                                  button?.buttonLink ? button?.buttonLink : "#"
                                }
                                aria-label={
                                  button?.buttonName
                                    ? button?.buttonName
                                    : "link"
                                }
                                style={{
                                  backgroundColor: button?.fields
                                    ?.buttonBackgroundColor
                                    ? button?.fields?.buttonBackgroundColor
                                    : "",
                                  color: button?.buttonTextColor
                                    ? button?.buttonTextColor
                                    : "",
                                }}
                              >
                                {button?.buttonName}
                              </a>
                            )}
                          </Fragment>
                        );
                      })}
                    </Box>
                  )}
                  {carouselItems?.text && (
                    <Box className="sub-text">
                      <p>{carouselItems?.text}</p>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Slider>
    </Box>
  );
}
