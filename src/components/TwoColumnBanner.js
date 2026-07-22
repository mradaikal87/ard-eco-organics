import React, { useEffect, useState, useRef } from "react";
import { Box, Typography, Grid, Container } from "@mui/material";
import ReCAPTCHA from "react-google-recaptcha";
import Link from "next/link";
import DOMPurify from 'isomorphic-dompurify';

export const TwoColumnBanner = ({ data, ...props }) => {
  const [loading, setLoadingStatus] = useState(true);
  const [key, setKey] = useState("");
  const [email, setEmail] = useState("");
  const [errormsg, setErrormsg] = useState("");
  const [recapchaVisible, setRecapchaVisible] = useState(false);
  const captchaRef = useRef(null);
  const formRef = useRef(null);
  const [embeddedVideo, setEmbeddedVideo] = useState(false);
  const [submission, setSubmission] = useState("");

  useEffect(() => {
    setLoadingStatus(false);
  }, []);

  const handleChange = inputField => {
    setRecapchaVisible(true);
    setEmail(inputField);
  };

  // Form Submit button function

  const handleSubmit = e => {
    e.preventDefault();
    const token = captchaRef.current.getValue();
    if (token && email != "") {
      setSubmission(true);
      setKey(token);
      formRef.current.submit();
      captchaRef.current.reset();
      setErrormsg("");
      formRef.current.reset();
      setTimeout(() => {
        setSubmission(false);
      }, 3000);
    } else {
      captchaRef.current.reset();
      setErrormsg(
        "Please enter the required fields and fill the captcha to submit the form"
      );
    }
  };
  const backgroundImage = data?.backgroundImage;
  const description = data?.description ? data?.description : "";
  const subdescription = data?.subTitle ? data?.subTitle : "";
  return (
    <Box
      component="section"
      className={`my-hero-banner two-column-banner ${
        loading ? "component-loading" : ""
      } ${props?.Class ? props?.Class : ""}`}
    >
      <Container maxWidth="xl">
        <Grid
          container
          style={{
            backgroundImage: `url(${
              backgroundImage ? backgroundImage : "none"
            })`,
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        >
          <Grid item lg={7} md={12} className="content-column">
            <Box component="div" className="hero-wrapper" data-aos="fade-right">
              {data?.title && (
                <Typography
                  variant="h1"
                  className="title"
                  style={{
                    textAlign: "center",
                    color: data?.titleTextcolor,
                    marginBottom: "0 !important",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(data?.title),
                  }}
                />
              )}
              {subdescription && (
                <Typography
                  variant="h1"
                  className="title"
                  style={{
                    textAlign: "center",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(subdescription),
                  }}
                />
              )}
              {description && (
                <Box
                  className="description"
                  style={{
                    textAlign: "center",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(description),
                  }}
                />
              )}
              {data?.button && (
                <div className="hero-banner-button">
                  <Link
                    href={
                      data?.button?.buttonUrl ? data?.button?.buttonUrl : "#"
                    }
                    aria-label={data?.button?.buttonName}
                    className="button-model btn"
                    style={{
                      backgroundColor: data?.button?.buttonBackgroundColor
                        ? data?.button?.buttonBackgroundColor
                        : "",
                      color: data?.button?.buttonTextColor
                        ? data?.button?.buttonTextColor
                        : "",
                    }}
                  >
                    {data?.button?.buttonName}
                  </Link>
                </div>
              )}
            </Box>
          </Grid>
          <Grid item lg={5} md={12} className="video-column">
            {/* {data?.video ( */}
            <Box component="section" className="video-section">
              {embeddedVideo === true ? (
                <Box
                  component="div"
                  className="video-wrapper"
                  dangerouslySetInnerHTML={{
                    __html: data?.video,
                  }}
                />
              ) : (
                <div
                  style={{
                    backgroundImage: `url(${
                      data?.videoThumbnail ? data?.videoThumbnail : "none"
                    })`,
                  }}
                  className="video-background"
                  data-aos="fade-left"
                  // onClick={() => setEmbeddedVideo(true)}
                >
                  {/* <Image
                    src={playButton?.src}
                    alt="Youtube Play button"
                    width={68}
                    height={48}
                  /> */}
                </div>
              )}
            </Box>
            {/* )} */}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
