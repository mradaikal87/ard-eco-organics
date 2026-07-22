import { Box, Button, Container, Grid, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { Fragment } from "react";
import Slider from "react-slick";
import LaunchIcon from "@mui/icons-material/Launch";
import { useDispatch } from "react-redux";
import { setTag } from "../../../redux/slice/tagSlice";
// import { setTag } from "../redux/slices/tagSlice";
import DOMPurify from 'isomorphic-dompurify';

function Productslider({ data }) {
  const router = useRouter();
  const dispatch = useDispatch();

  if (!data?.product || data?.product?.length === 0) {
    return null;
  }
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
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

  const handleTagClick = tag => {
    dispatch(setTag(tag)); // Store the tag in Redux
  };
  return (
    <Box component="section" className="Productslider-section">
      <Container>
        {data?.title && <Typography variant="h3">{data?.title}</Typography>}
        <>
          <Slider {...settings}>
            {data?.product?.map((item, index) => (
              <Fragment key={index}>
          
                <Box
                  component={"div"}
                  className="post-box"
                  onClick={() => handleTagClick(item?.tag)}
                >
                  <Link
                    href={item?.link ? item?.link : ""}
                    className="post-image"
                    aria-label="See More"
                  >
                    <Box
                      component={"div"}
                        className="post-image"
                      sx={{
                        backgroundImage: item?.productImage
                          ? `url(${item?.productImage})`
                          : "",
                      }}
                    ></Box>
                  </Link>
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
                          __html: DOMPurify.sanitize(String(item?.price)),
                        }}
                      />
                    )}
                    {item?.excerpt && (
                      <Box
                        className="news-description"
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(String(item?.excerpt)),
                        }}
                      />
                    )}
                    {item?.link && (
                      <Link
                        href={item?.link ? item?.link : ""}
                        className="news-seemore-button"
                        aria-label="See More"
                      >
                        See More <LaunchIcon className="news-launch-icon" />
                      </Link>
                    )}
                  </Box>
                </Box>
              </Fragment>
            ))}
          </Slider>
        </>
      </Container>
    </Box>
  );
}

export default Productslider;
