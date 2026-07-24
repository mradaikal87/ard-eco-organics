import { Box, Container, Typography } from "@mui/material";
import React from "react";
import ProductCard from "./ProductCard";
import Link from "next/link";
import { sanitize as sanitizeHtml } from '@/utils/sanitize';

export default function ProductWrapper({ data, pageData, tag, ...props }) {
  let product = pageData
    ?.filter(item => {
      if (data?.category) return item.category === data.category;
      return item.tag === (data?.tag ?? tag);
    })
    ?.sort((a, b) => a.weight - b.weight);

  if (!product || product.length === 0) {
    return null;
  }

  return (
    <Box
      component={"section"}
      className={`product-wrapper ${props?.Class ? props?.Class : ""}`}
      sx={{
        marginBottom: data?.marginBottom ? data?.marginBottom : "0px",
      }}
    >
      <Container maxWidth="lg">
        <div className="product-header">
          {data?.title && (
            <Typography
              variant="h2"
              className="Heading "
              sx={{ color: data?.titleTextColor }}
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.title) }}
            />
          )}
          {data?.linkText && (
            <Link href={data?.link || "#"} className="view-all">
              {data?.linkText || ""}
            </Link>
          )}
        </div>
        <ProductCard data={product} pageData={pageData} />
      </Container>
    </Box>
  );
}
