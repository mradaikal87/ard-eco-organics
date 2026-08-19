import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import ScrollToTop from "../ScrollToTop";

export default function Layout(props) {
  return (
    <>
      <Header data={props?.layoutData?.headerData} />
      <main>{React.Children.toArray(props.children)}</main>
      <Footer data={props?.layoutData?.footerData} />
      <ScrollToTop />
    </>
  );
}
