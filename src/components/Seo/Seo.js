import * as React from "react";
import PropTypes from "prop-types";
import { useRouter } from "next/router";
import Head from "next/head";
import Script from "next/script";

export const Seo = ({ location, data }) => {
  const { asPath } = useRouter();
  location = asPath;
  let socialCard = data?.socialCard;
  let logoUrl = process.env.NEXT_PUBLIC_FAV_ICON;
  let socialCardimage = socialCard ? socialCard : logoUrl;
  const metaDescription =
    data?.metaDescription ||
    "Enjoy and buy lot.";
  const keywords = data?.metaKeyword ? data?.metaKeyword : "Lotbuy";
  const metaTitle = data?.metaTitle ? data?.metaTitle : "Lotbuy";
  const canonicalUrl =
    process.env.NEXT_PUBLIC_CANONICALURL + `${location ? location : ""}`;
  const sem = data?.sem ? data?.sem : "";
  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="author" content="@scubeco" data-react-helmet="true" />
        <meta
          name="description"
          content={metaDescription}
          data-react-helmet="true"
        />
        <meta name="keywords" content={keywords} data-react-helmet="true" />
        <meta property="og:type" content="website" data-react-helmet="true" />
        <meta
          property="og:site_name"
          content="Lotbuy"
          data-react-helmet="true"
        />
        <meta
          property="og:title"
          content={metaTitle}
          data-react-helmet="true"
        />
        <meta
          property="og:description"
          content={metaDescription}
          data-react-helmet="true"
        />
        <meta
          property="og:url"
          content={canonicalUrl}
          data-react-helmet="true"
        />
        <meta
          property="og:image"
          content={socialCardimage}
          data-react-helmet="true"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          name="twitter:card"
          content="summary_large_image"
          data-react-helmet="true"
        />
        <meta
          name="twitter:creator"
          content="@scubeco"
          data-react-helmet="true"
        />
        <meta name="twitter:site" content="@scubeco" data-react-helmet="true" />
        <meta
          name="twitter:title"
          content={metaTitle}
          data-react-helmet="true"
        />
        <meta
          name="twitter:description"
          content={metaDescription}
          data-react-helmet="true"
        />
        <meta
          property="twitter:image"
          content={socialCardimage}
          data-react-helmet="true"
        />
        <link rel="canonical" href={canonicalUrl} />
        {sem === true && <meta name="robots" content="noindex,nofollow" />}
      </Head>
      {/* <Script
        type="text/javascript"
        src="https://myje-zcglf.maillist-manage.com/js/optin.min.js"
        onLoad={() => {
          setupSF(
            "sf3z03ea3a2104ac5a8c675e5ae5f5d72cb5d94e348e56e38f7be938db45b665440b",
            "ZCFORMVIEW",
            false,
            "light",
            false,
            "0"
          );
        }}
      />
      <Script
        type="text/javascript"
        src="https://zc1.maillist-manage.in/js/optin.min.js"
        onLoad={() => {
          setupSF(
            "sf3zbed86bc52f4d769cb5ab2357402022d957ec1b95d0f5d937fde8ca8795beb7fd",
            "ZCFORMVIEW",
            false,
            "acc",
            false,
            "2"
          );
        }}
      /> */}
      <Script type="text/javascript" src="../assets/script.js" />
    </>
  );
};
Seo.defaultProps = {
  lang: "en",
  meta: [],
  description: "",
  keywords: "",
};

Seo.propTypes = {
  description: PropTypes.string.isRequired,
  lang: PropTypes.string,
  meta: PropTypes.arrayOf(PropTypes.object),
  keywords: PropTypes.string,
};
