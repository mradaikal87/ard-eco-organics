import React from "react";
import { Box, Container } from "@mui/material";

export default function ThemeContentSection(props) {
  const blogcontent = props?.data?.html ? props?.data?.html : "";
  return (
    <>
      {props?.data && (
        <Box component="section" className={props?.class ? props?.class : ""}>
          <Box component="div" className="theme-content-section">
            <Container>
              <Box component="div" className="theme-content-heading description">
                {blogcontent && (
                  <Box
                    className="theme-content-heading "
                    component={"div"}
                    dangerouslySetInnerHTML={{ __html: blogcontent }}
                  />
                )}
              </Box>
            </Container>
          </Box>
        </Box>
      )}
    </>
  );
}
