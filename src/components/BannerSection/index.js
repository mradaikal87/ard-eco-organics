import { Box, Button, Container, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DOMPurify from 'isomorphic-dompurify';

export default function BannerSection(props) {
  return (
    <Box
      component={"section"}
      className={`banner-section ${props?.class || ""}`}
      sx={{
        backgroundImage: `url(${
          props?.data?.backgroundImage ? props?.data?.backgroundImage : ""
        })`,
      }}
    >
      <Box component={"div"} className={`banner-bg`}>
        <Container>
          <Box component={"div"} className={`banner-content`}>
            <Box component={"div"} className="mui-text-holder">
              {props?.data?.pretitle && (
                <Typography
                  variant="h1"
                  className="pretitle "
                  sx={{ color: props?.data?.titleTextColor }}
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(props?.data?.pretitle),
                  }}
                />
              )}

              {props?.data?.title && (
                <Typography
                  variant="h2"
                  className="Heading "
                  sx={{ color: props?.data?.titleTextColor }}
                  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(props?.data?.title) }}
                />
              )}
              {props?.data?.description && (
                <Box
                  className="description"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(props?.data?.description),
                  }}
                  sx={{ color: props?.data?.titleTextColor }}
                />
              )}
              {props?.data?.predescription && (
                <Box component={"div"} className="pre-description">
                  <Box
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(props?.data?.predescription),
                    }}
                    sx={{ color: props?.data?.titleTextColor }}
                  />
                </Box>
              )}
              {props?.data?.button && (
                <Button
                  disableTouchRipple
                  component="a" // Use the "a" component to create a link
                  href={
                    props?.data?.button?.buttonLink
                      ? props?.data?.button?.buttonLink
                      : "/"
                  }
                  target="_blank" // Add the target attribute to open the link in a new tab
                  className="static-cta-button btn"
                  aria-label={props?.data?.button?.buttonName}
                  gtmlinkname={props?.data?.button?.buttonName}
                  gtmlinkcontext="Static Cta Section"
                  sx={{
                    backgroundColor: props?.data?.button?.buttonBackgroundColor,
                    color: props?.data?.button?.buttonTextColor,
                    transition: "0.6s",
                    "&:hover": {
                      backgroundColor: props?.data?.button
                        ?.buttonBackgroundHoverColor
                        ? props?.data?.button?.buttonBackgroundHoverColor
                        : "",
                      color: props?.data?.button?.textHoverColor
                        ? props?.data?.button?.textHoverColor
                        : "",
                    },
                  }}
                  endIcon={props?.data?.button?.ButtonIcon}
                >
                  {props?.data?.button?.buttonName}
                </Button>
              )}
            </Box>
          </Box>
        </Container>
        {props?.data?.banneropacity && (
          <Box component={"div"} className="banner-opacity " />
        )}
      </Box>
    </Box>
  );
}
