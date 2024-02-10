import React, { useState } from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
//
import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Container,
  Grid,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function BasicTabs({ data }) {
  const [toggleState, setToggleState] = useState(0);
  const [embeddedVideo, setEmbeddedVideo] = useState(false);
  const [visibility, setVisibility] = useState("");

  const toggleTab = index => {
    setToggleState(index);
  };

  const description = data?.description;

  const handleClick = e => {
    setEmbeddedVideo(true);
    setVisibility(e);
  };
  return (
    <>
      <Box
        component="section"
        className="my-tab-section"
        sx={{
          display: { md: "block", sm: "none" },
        }}
      >
        <Container maxWidth="xl">
          {data?.title && description && data?.preTitle && (
            <Box className={"heading-section"}>
              {data?.preTitle && (
                <Typography
                  variant="h2"
                  className="font-h2 pretitle"
                  dangerouslySetInnerHTML={{ __html: data?.preTitle }}
                  style={{
                    color: data?.titlecolor ? data?.titlecolor : "",
                  }}
                />
              )}
              {data?.logo ? (
                <Grid container className="contact-header">
                  <Grid item xl={5} lg={6} md={7}>
                    {data?.title && (
                      <Typography
                        variant={
                          data?.titleTypography ? data?.titleTypography : "h2"
                        }
                        className="font-h1 title"
                        dangerouslySetInnerHTML={{
                          __html: data?.title,
                        }}
                      />
                    )}
                  </Grid>
                  <Grid item xl={7} lg={6} md={5}>
                    <Image
                      src={data?.logo}
                      alt={data?.logotitle}
                      width={85}
                      height={80}
                    />
                  </Grid>
                </Grid>
              ) : (
                <>
                  {data?.title && (
                    <Typography
                      variant={
                        data?.titleTypography ? data?.titleTypography : "h2"
                      }
                      className="font-h1 title"
                      data-aos="fade-left"
                      dangerouslySetInnerHTML={{ __html: data?.title }}
                      style={{
                        color: data?.titlecolor ? data?.titlecolor : "",
                      }}
                    />
                  )}
                </>
              )}
              {data?.description && (
                <Box
                  data-aos="fade-right"
                  className="description"
                  dangerouslySetInnerHTML={{
                    __html: data?.description,
                  }}
                  style={{
                    color: data?.titlecolor ? data?.titlecolor : "",
                  }}
                />
              )}
            </Box>
          )}

          <Box
            className="tabs-wrapper"
            sx={{ borderBottom: 1, borderColor: "divider" }}
          >
            {data?.tabItem?.map((item, index) => {
              return (
                <Button
                  className={toggleState === index ? "tabs active-tab" : "tabs"}
                  onClick={() => toggleTab(index)}
                  aria-label={item?.tabTitle}
                  key={index}
                  disableRipple
                >
                  {item?.tabTitle}
                </Button>
              );
            })}
          </Box>
          <Box className="tab-data-wrapper  flex">
            {data?.tabItem?.map((tabdetails, index) => {
              const description = tabdetails?.description
                ? tabdetails?.description
                : "";
              const infoDescription = tabdetails?.infoDescription
                ? tabdetails?.infoDescription
                : "";
              return (
                <Box
                  key={index}
                  className={
                    toggleState === index
                      ? "content  active-content"
                      : "content"
                  }
                >
                  <Grid container columnSpacing={10}>
                    <Grid
                      item
                      xs={12}
                      md={
                        embeddedVideo === true ||
                        visibility === index ||
                        tabdetails?.videoThumbnail
                          ? 6
                          : 12
                      }
                    >
                      {tabdetails?.tabTitle && (
                        <Typography variant="h2" className="font-h2">
                          {tabdetails?.tabTitle}
                        </Typography>
                      )}
                      {tabdetails?.contentTitle && (
                        <Typography
                          variant="h5"
                          className="paragraph-font-text content-title"
                          dangerouslySetInnerHTML={{
                            __html: tabdetails?.contentTitle,
                          }}
                        />
                      )}
                      {tabdetails?.contentHeader && (
                        <Typography
                          variant="h5"
                          className="paragraph-font-text content-description"
                          dangerouslySetInnerHTML={{
                            __html: tabdetails?.contentHeader,
                          }}
                        />
                      )}
                      {description && (
                        <Box
                          className="description"
                          component="div"
                          dangerouslySetInnerHTML={{
                            __html: description,
                          }}
                        />
                      )}
                      {tabdetails?.button && (
                        <Link
                          aria-label={tabdetails?.button.buttonName}
                          href={
                            tabdetails?.button.buttonUrl
                              ? tabdetails?.button.buttonUrl
                              : "#"
                          }
                          style={{
                            background: tabdetails?.buttonBackgroundColor
                              ? tabdetails?.button.buttonBackgroundColor
                              : "",
                            color: tabdetails?.button.buttonTextColor
                              ? tabdetails?.button.buttonTextColor
                              : "",
                          }}
                          className={`tab-read-more btn`}
                          target={tabdetails?.button?.opennew ? "_blank" : ""}
                        >
                          {tabdetails?.button.buttonName}
                        </Link>
                      )}
                      {infoDescription && (
                        <Box component="div" className="did-you-know-wrapper">
                          {/* {tabdetails?.button.infoTitle && (
                          <Box
                            className="did-you-know-title"
                            dangerouslySetInnerHTML={{
                              __html: tabdetails?.infoTitle,
                            }}
                          />
                        )} */}

                          <Box className="did-you-know-description">
                            {" "}
                            <Typography
                              dangerouslySetInnerHTML={{
                                __html: infoDescription,
                              }}
                            />
                          </Box>
                        </Box>
                      )}
                    </Grid>
                    {embeddedVideo === true ||
                      visibility === index ||
                      (tabdetails?.videoThumbnail && (
                        <Grid
                          item
                          xs={12}
                          md={6}
                          sx={{
                            alignSelf: "center",
                          }}
                        >
                          <Box component="div">
                            {/* {tabdetails?.fields?.video && (
                          <> */}
                            {embeddedVideo === true && visibility === index ? (
                              <Box
                                className="video-wrapper"
                                component="div"
                                dangerouslySetInnerHTML={{
                                  __html: tabdetails?.fields?.video,
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  backgroundImage: `url(${
                                    tabdetails?.videoThumbnail
                                      ? tabdetails?.videoThumbnail
                                      : "none"
                                  })`,
                                }}
                                data-aos="flip-right"
                                className={
                                  tabdetails?.videoThumbnail
                                    ? "video-background"
                                    : ""
                                }
                                // onClick={() => handleClick(index)}
                              >
                                {/* <Image
                              src={playButton?.src}
                              alt="Youtube Play button"
                              width={68}
                              height={48}
                            /> */}
                              </div>
                            )}
                            {/* </>
                        )} */}
                          </Box>
                        </Grid>
                      ))}
                  </Grid>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>
      <Box
        component="section"
        className="my-tab-section-mobile"
        sx={{
          display: { md: "none", sm: "block" },
        }}
      >
        {data?.title && description && data?.preTitle && (
          <Box className="heading-section">
            {data?.preTitle && (
              <Typography
                variant="h2"
                className="font-h2 pretitle"
                dangerouslySetInnerHTML={{ __html: data?.preTitle }}
              />
            )}
            {data?.logo ? (
              <Grid container className="contact-header">
                <Grid item xl={5} lg={6} md={7}>
                  {data?.title && (
                    <Typography
                      variant={
                        data?.titleTypography ? data?.titleTypography : "h2"
                      }
                      className="font-h1 title"
                      dangerouslySetInnerHTML={{
                        __html: data?.title,
                      }}
                    />
                  )}
                </Grid>
                <Grid item xl={7} lg={6} md={5}>
                  <Image
                    src={data?.logo}
                    alt={data?.logotitle}
                    width={85}
                    height={80}
                  />
                </Grid>
              </Grid>
            ) : (
              <>
                {data?.title && (
                  <Typography
                    variant={
                      data?.titleTypography ? data?.titleTypography : "h2"
                    }
                    className="font-h1 title"
                    dangerouslySetInnerHTML={{ __html: data?.title }}
                  />
                )}
              </>
            )}
            {data?.description && (
              <Box
                className="description"
                dangerouslySetInnerHTML={{
                  __html: data?.description,
                }}
              />
            )}
          </Box>
        )}
        <Container maxWidth="xl">
          <>
            {data?.tabItem?.map((item, i) => {
              const description = item?.description ? item?.description : "";
              const infoDescription = item?.infoDescription
                ? item?.infoDescription
                : "";
              return (
                <Accordion className="accordion-main-wrapper" key={i}>
                  {item?.tabTitle && (
                    <AccordionSummary
                      className="accordion-summary"
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls={`panel1a-content-${i}`}
                      id={`panel1a-header-${i}`}
                    >
                      <Typography className="accordion-title">
                        {item?.tabTitle}
                      </Typography>
                    </AccordionSummary>
                  )}
                  <AccordionDetails className="accordion-details">
                    <>
                      {item?.tabTitle && (
                        <Typography variant="h2" className="font-h2">
                          {item?.tabTitle}
                        </Typography>
                      )}
                      {item?.contentTitle && (
                        <Typography
                          variant="h5"
                          className="paragraph-font-text content-title"
                          dangerouslySetInnerHTML={{
                            __html: item?.contentTitle,
                          }}
                        />
                      )}
                      {item?.contentHeader && (
                        <Typography
                          variant="h5"
                          className="paragraph-font-text content-description"
                        >
                          {item?.contentHeader}
                        </Typography>
                      )}
                      {description && (
                        <Box
                          component="div"
                          dangerouslySetInnerHTML={{
                            __html: description,
                          }}
                        />
                      )}
                      {item?.button && (
                        <Link
                          aria-label={item?.button.buttonName}
                          href={
                            item?.button.buttonLink
                              ? item?.button.buttonLink
                              : "#"
                          }
                          style={{
                            background: item?.button.buttonBackgroundColor
                              ? item?.button.buttonBackgroundColor
                              : "",
                            color: item?.button.buttonTextColor
                              ? item?.button.buttonTextColor
                              : "",
                          }}
                          className={`tab-read-more btn accordion-readmore-btn`}
                        >
                          {item?.button.buttonName}
                        </Link>
                      )}
                      {item?.button?.infoTitle && (
                        <Box component="div" className="did-you-know-wrapper">
                          <Typography
                            variant="p"
                            className="did-title"
                            dangerouslySetInnerHTML={{
                              __html: item?.button.infoTitle,
                            }}
                          />

                          {infoDescription && (
                            <div
                              dangerouslySetInnerHTML={{
                                __html: infoDescription,
                              }}
                            />
                          )}
                        </Box>
                      )}
                      <Box component="div">
                        {/* {item?.video && (
                          <> */}
                        {embeddedVideo === true && visibility === i ? (
                          <Box
                            className="embed-responsive"
                            component="div"
                            dangerouslySetInnerHTML={{
                              __html: item?.video,
                            }}
                          />
                        ) : (
                          item?.videoThumbnail && (
                            <div
                              className="video-background"
                              style={{
                                backgroundImage: `url(${
                                  item?.videoThumbnail
                                    ? item?.videoThumbnail
                                    : "none"
                                })`,
                              }}
                              // onClick={() => handleClick(i)}
                            >
                              {/* <Image
                              src={playButton?.src}
                              alt="Youtube Play button"
                              width={68}
                              height={48}
                            /> */}
                            </div>
                          )
                        )}
                        {/* </>
                        )} */}
                      </Box>
                    </>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          </>
        </Container>
      </Box>
    </>
  );
}
