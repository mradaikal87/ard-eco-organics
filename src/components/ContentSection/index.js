import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import DOMPurify from 'isomorphic-dompurify';

export default function ContentSection(props) {
  return (
    <Box
      component={"section"}
      id="about"
      className="content-section"
      sx={{
        backgroundImage: `url(${
          props?.data?.backgroundImage ? props?.data?.backgroundImage : ""
        })`,
      }}
    >
      <Container>
        <Box className="head-section">
          {props?.data?.title && (
            <Typography
              variant="h2"
              className="Heading "
              sx={{ color: props?.data?.titleTextColor }}
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(props?.data?.title) }}
            />
          )}
          {props?.data?.subTilte && (
            <Typography
              variant="h4"
              className="sub-title"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(props?.data?.subTilte),
              }}
              sx={{ color: props?.data?.titleTextColor }}
            />
          )}
        </Box>
        <Box
          className="description"
          sx={{
            padding: "2rem",
            textAlign: props?.data?.button?.textAlign || "",
          }}
        >
          {props?.data?.description.map((item, index) => {
            if (typeof item === "string") {
              return (
                <Typography key={index} variant="body1" gutterBottom>
                  {item}
                </Typography>
              );
            } else if (item.title) {
              return (
                <Typography key={index} variant="h4" gutterBottom>
                  {item.title}
                </Typography>
              );
            } else if (item.list) {
              return (
                <ul className="list" key={index}>
                  {item.list.map((li, i) => (
                    <li
                      className="list-item"
                      key={i}
                      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(li) }}
                    />
                  ))}
                </ul>
              );
            }
            return null;
          })}
        </Box>
        {props?.data?.button && (
          <Box className="content-button">
            <Button
              disableTouchRipple
              component="a" // Use the "a" component to create a link
              href={
                props?.data?.button?.buttonLink
                  ? props?.data?.button?.buttonLink
                  : "/"
              }
              target="_blank" // Add the target attribute to open the link in a new tab
              className=" btn"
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
                  color: props?.data?.button?.textHoverColor || "",
                  textAlign: props?.data?.button?.textAlign || "",
                },
              }}
              endIcon={props?.data?.button?.ButtonIcon}
            >
              {props?.data?.button?.buttonName}
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}
