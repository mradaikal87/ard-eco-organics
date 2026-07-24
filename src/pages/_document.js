import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script"; // Import the Script component from Next.js

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Fav icon */}
        <link
          rel="icon"
          href="/fav-icon.jpg"
          sizes="16x16"
          type="image/jpeg"
        />
        
        {/* PWA tags */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#fab700" />
        <link rel="apple-touch-icon" href="/fav-icon.jpg" />
        <meta name="apple-mobile-web-app-status-bar" content="#fab700" />
        <link
          href="https://unpkg.com/aos@2.3.1/dist/aos.css"
          rel="stylesheet"
        ></link>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css"
          rel="stylesheet"
        ></link>
        {/* Google Analytics */}
        {/* <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-NRVR14Y2Z6"
        /> */}
        {/* <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-NRVR14Y2Z6');
            `,
          }}
        /> */}

        {/* Google Tag Manager */}
        {/* <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-THW8CNLL');
            `,
          }}
        /> */}
      </Head>
      <body>
        {/* Google Tag Manager (noscript) */}
        {/* <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-THW8CNLL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript> */}
        {/* End Google Tag Manager (noscript) */}

 
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
