import { Box } from "@mui/material";
import React from "react";

export default function Spacersection(props) {
  return (
    <>
      {props?.data && (
        <>
          <Box
            component="section"
            className={`spacer-section ${
              props?.data?.Class ? props?.data?.Class : ""
            }`}
            sx={{
              height: {
                lg: `${props?.data?.space ? props?.data?.space : ""}`,
                md: `${
                  props?.data?.laptopSpace ? props?.data?.laptopSpace : ""
                }`,
                xs: `${
                  props?.data?.mobileSpace ? props?.data?.mobileSpace : ""
                }`,
              },
            }}
          ></Box>
        </>
      )}
    </>
  );
}
