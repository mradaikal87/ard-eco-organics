import { Box, Button, Container, Grid, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { Fragment } from "react";
import Slider from "react-slick";
import LaunchIcon from "@mui/icons-material/Launch";

function Productslider({ data }) {
  const router = useRouter();
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    autoplay: true,
    slidesToScroll: 1,
    autoplayspeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 899,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },

      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 450,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <Box component="section" className="Productslider-section">
      <Container>
        {data?.title && <Typography variant="h3">{data?.title}</Typography>}
        <>
          <Slider {...settings}>
            {data?.product &&
              data?.product?.map((item, index) => (
                <React.Fragment key={index}>
                  <Box
                    key={index}
                    component={"div"}
                    className="post-box"
                    onClick={() => router.push("#")}
                  >
                    {/* <Link
                        href={
                          item?.fields?.slug != null &&
                          item?.fields?.slug != "#"
                            ? `news/${item?.fields?.slug}`
                            : "#"
                        }
                        aria-label={item?.productTitle}
                      > */}
                    <Box
                      component={"div"}
                      className="post-image"
                      sx={{
                        backgroundImage: item?.productImage
                          ? `url(${item?.productImage})`
                          : "",
                      }}
                    ></Box>
                    {/* </Link> */}
                    <Box component={"div"} className="post-content">
                      <Link href={"#"} aria-label={item?.productTitle}>
                        {item?.productTitle && (
                          <Typography variant="h5" className="title">
                            {item?.productTitle}
                          </Typography>
                        )}
                      </Link>
                      {item?.price && (
                        <Box
                          className="description"
                          dangerouslySetInnerHTML={{
                            __html: item?.price,
                          }}
                        />
                      )}
                      {item?.excerpt && (
                        <Box
                          className="news-description"
                          dangerouslySetInnerHTML={{
                            __html: item?.excerpt,
                          }}
                        />
                      )}
                      {item?.slug && (
                        <Link
                          href={item?.slug ? item?.slug : ""}
                          className="news-seemore-button"
                          aria-label="See More"
                          target="_blank"
                        >
                          See More <LaunchIcon className="news-launch-icon" />
                        </Link>
                      )}
                    </Box>
                  </Box>
                </React.Fragment>
              ))}
          </Slider>
        </>
      </Container>
    </Box>
  );
}

export default Productslider;
