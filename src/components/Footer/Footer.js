import React from "react";
import NewsletterSection from "./NewsletterSection";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";

export default function Footer({ data }) {
  if (!data) return null;

  return (
    <footer>
      <NewsletterSection data={data?.newsletter} />
      <FooterLinks data={data} />
      <FooterBottom socials={data?.socials} />
    </footer>
  );
}
