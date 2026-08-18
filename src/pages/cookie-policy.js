import React, { useEffect } from "react";
import { getLayoutData } from "../../utils/layoutData";
import Layout from "@/components/Layout";
import { Seo } from "@/components/Seo/Seo";
import AOS from "aos";
import "aos/dist/aos.css";
import { Box, Typography, Container, Divider, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import Link from "next/link";

const SectionTitle = ({ children, icon }) => (
  <Typography
    variant="h4"
    data-aos="fade-up"
    sx={{
      fontWeight: 700,
      fontSize: { xs: "1.4rem", md: "1.75rem" },
      fontFamily: '"Outfit", "Inter", sans-serif',
      color: "#1a1a1a",
      mt: 6,
      mb: 2,
      display: "flex",
      alignItems: "center",
      gap: 1.5,
    }}
  >
    <Box
      component="span"
      sx={{
        width: 40,
        height: 40,
        borderRadius: "12px",
        background: "linear-gradient(135deg, #fab700 0%, #ffc833 100%)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.2rem",
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    {children}
  </Typography>
);

const ContentText = ({ children, ...props }) => (
  <Typography
    variant="body1"
    sx={{
      color: "#444",
      lineHeight: 1.85,
      fontSize: { xs: "0.95rem", md: "1.05rem" },
      mb: 2,
    }}
    {...props}
  >
    {children}
  </Typography>
);

const BulletItem = ({ children }) => (
  <ListItem sx={{ py: 0.3, pl: 0 }}>
    <ListItemIcon sx={{ minWidth: 28 }}>
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #fab700, #e5a700)",
        }}
      />
    </ListItemIcon>
    <ListItemText
      primary={children}
      primaryTypographyProps={{
        sx: { color: "#444", lineHeight: 1.75, fontSize: { xs: "0.93rem", md: "1.02rem" } },
      }}
    />
  </ListItem>
);

const CookieTypeCard = ({ icon, title, description, examples, required }) => (
  <Box
    sx={{
      bgcolor: "#fafafa",
      borderRadius: "16px",
      p: { xs: 2.5, md: 3.5 },
      mb: 3,
      border: "1px solid #f0f0f0",
      transition: "all 0.3s ease",
      "&:hover": {
        boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
        transform: "translateY(-2px)",
      },
    }}
    data-aos="fade-up"
  >
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 1.5 }}>
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: "12px",
          background: "linear-gradient(135deg, #fab700 0%, #ffc833 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.3rem",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box sx={{ flex: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", fontSize: "1.1rem" }}>
            {title}
          </Typography>
          {required && (
            <Box
              component="span"
              sx={{
                bgcolor: "#e8f5e9",
                color: "#2e7d32",
                px: 1.5,
                py: 0.25,
                borderRadius: "20px",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              Required
            </Box>
          )}
        </Box>
        <Typography variant="body2" sx={{ color: "#666", lineHeight: 1.7 }}>
          {description}
        </Typography>
      </Box>
    </Box>
    {examples && examples.length > 0 && (
      <Box sx={{ mt: 2, pl: { xs: 0, md: 7 } }}>
        <Typography variant="caption" sx={{ color: "#999", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", mb: 1, display: "block" }}>
          Examples
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {examples.map((example, idx) => (
            <Box
              key={idx}
              sx={{
                bgcolor: "#fff",
                border: "1px solid #e8e8e8",
                borderRadius: "8px",
                px: 1.5,
                py: 0.5,
                fontSize: "0.8rem",
                color: "#555",
                fontFamily: "monospace",
              }}
            >
              {example}
            </Box>
          ))}
        </Box>
      </Box>
    )}
  </Box>
);

export default function CookiePolicyPage({ pageData, layoutData }) {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <Layout layoutData={layoutData}>
      <Seo
        data={{
          metaTitle: pageData.metaTitle,
          metaDescription: pageData.metaDescription,
        }}
      />

      {/* Hero Banner */}
      <Box
        sx={{
          position: "relative",
          py: { xs: 12, md: 16 },
          background: "linear-gradient(135deg, #080d22 0%, #0d1a3a 50%, #080d22 100%)",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: "-50%",
            right: "-20%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(250,183,0,0.12) 0%, transparent 70%)",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: "-30%",
            left: "-10%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(250,183,0,0.08) 0%, transparent 70%)",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <Typography
            variant="overline"
            data-aos="fade-down"
            sx={{
              letterSpacing: "4px",
              fontWeight: 600,
              color: "#fab700",
              mb: 2,
              display: "block",
              fontSize: "0.85rem",
            }}
          >
            ARD ECO ORGANICS
          </Typography>
          <Typography
            variant="h1"
            data-aos="fade-up"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2.2rem", md: "3.8rem" },
              lineHeight: 1.1,
              color: "#fff",
              mb: 2,
              fontFamily: '"Outfit", "Inter", sans-serif',
            }}
          >
            Cookie Policy
          </Typography>
          <Typography
            variant="h6"
            data-aos="fade-up"
            data-aos-delay="200"
            sx={{
              color: "rgba(255,255,255,0.7)",
              fontWeight: 400,
              maxWidth: 600,
              mx: "auto",
              fontSize: { xs: "1rem", md: "1.15rem" },
            }}
          >
            Understanding how we use cookies and similar technologies to improve your experience.
          </Typography>
          <Typography
            variant="body2"
            data-aos="fade-up"
            data-aos-delay="300"
            sx={{ color: "rgba(255,255,255,0.45)", mt: 3 }}
          >
            Last Updated: August 18, 2026
          </Typography>
        </Container>
      </Box>

      {/* Content */}
      <Box sx={{ bgcolor: "#fff", py: { xs: 6, md: 10 } }}>
        <Container maxWidth="md">
          {/* Introduction */}
          <Box data-aos="fade-up">
            <ContentText>
              This Cookie Policy explains what cookies and similar tracking technologies are, how we use them on
              our website <strong>ardecoorganics.com</strong>, and what choices you have regarding their use.
            </ContentText>
            <ContentText>
              This policy should be read alongside our{" "}
              <Link href="/privacy-policy" style={{ color: "#fab700", fontWeight: 600 }}>
                Privacy Policy
              </Link>
              , which explains how we handle your personal data.
            </ContentText>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🍪">1. What Are Cookies?</SectionTitle>
          <ContentText>
            Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when
            you visit a website. They are widely used to make websites work more efficiently, provide a better user
            experience, and give website owners useful information about how their site is being used.
          </ContentText>
          <ContentText>
            Cookies can be &quot;persistent&quot; (they remain on your device until they expire or you delete them) or
            &quot;session&quot; cookies (they are deleted when you close your browser). They can be set by the website
            you are visiting (&quot;first-party cookies&quot;) or by third-party services operating on that website
            (&quot;third-party cookies&quot;).
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📦">2. Types of Cookies We Use</SectionTitle>
          <ContentText>
            We use the following categories of cookies on our website:
          </ContentText>

          <Box sx={{ mt: 3 }}>
            <CookieTypeCard
              icon="⚙️"
              title="Strictly Necessary Cookies"
              description="These cookies are essential for the website to function properly. They enable core features such as secure login, shopping cart functionality, and checkout processing. The website cannot function correctly without these cookies."
              examples={["Session ID", "CSRF token", "Cart data", "Auth token"]}
              required={true}
            />

            <CookieTypeCard
              icon="📊"
              title="Analytics & Performance Cookies"
              description="These cookies help us understand how visitors interact with our website by collecting and reporting anonymous information. They help us improve website performance and user experience."
              examples={["_ga", "_gid", "_gat (Google Analytics)"]}
              required={false}
            />

            <CookieTypeCard
              icon="🎨"
              title="Functionality Cookies"
              description="These cookies enable enhanced functionality and personalisation, such as remembering your preferences, language settings, and previously viewed products."
              examples={["Language preference", "Recently viewed", "Theme preference"]}
              required={false}
            />

            <CookieTypeCard
              icon="📢"
              title="Marketing & Advertising Cookies"
              description="These cookies may be set by our advertising partners to build a profile of your interests and show you relevant advertisements on other sites. They do not directly store personal information but are based on uniquely identifying your browser and device."
              examples={["Facebook Pixel", "Google Ads"]}
              required={false}
            />
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔧">3. How We Use Cookies</SectionTitle>
          <ContentText>
            We use cookies for the following purposes:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Authentication:</strong> To recognise you when you log in and keep you signed in during your browsing session</BulletItem>
            <BulletItem><strong>Shopping Cart:</strong> To remember the items in your cart as you browse our products</BulletItem>
            <BulletItem><strong>Security:</strong> To protect your account and prevent fraudulent activity</BulletItem>
            <BulletItem><strong>Preferences:</strong> To remember your settings and display preferences</BulletItem>
            <BulletItem><strong>Analytics:</strong> To understand how visitors navigate our site, which pages are most popular, and identify areas for improvement</BulletItem>
            <BulletItem><strong>Marketing:</strong> To measure the effectiveness of our advertising campaigns and deliver relevant promotions</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🏢">4. Third-Party Cookies</SectionTitle>
          <ContentText>
            In addition to our own cookies, we use cookies from trusted third-party services:
          </ContentText>

          {/* Third-party cookies table */}
          <Box
            sx={{
              overflowX: "auto",
              mt: 3,
              borderRadius: "16px",
              border: "1px solid #f0f0f0",
            }}
            data-aos="fade-up"
          >
            <Box
              component="table"
              sx={{
                width: "100%",
                borderCollapse: "collapse",
                "& th": {
                  bgcolor: "#fafafa",
                  p: 2,
                  textAlign: "left",
                  fontWeight: 700,
                  color: "#1a1a1a",
                  fontSize: "0.9rem",
                  borderBottom: "2px solid #f0f0f0",
                },
                "& td": {
                  p: 2,
                  borderBottom: "1px solid #f5f5f5",
                  color: "#555",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                },
                "& tr:last-child td": {
                  borderBottom: "none",
                },
              }}
            >
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Purpose</th>
                  <th>Type</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Google Analytics</strong></td>
                  <td>Website traffic analysis and user behaviour tracking</td>
                  <td>Analytics</td>
                  <td>Up to 2 years</td>
                </tr>
                <tr>
                  <td><strong>Razorpay</strong></td>
                  <td>Secure payment processing</td>
                  <td>Necessary</td>
                  <td>Session</td>
                </tr>
                <tr>
                  <td><strong>Stripe</strong></td>
                  <td>Secure payment processing</td>
                  <td>Necessary</td>
                  <td>Session</td>
                </tr>
                <tr>
                  <td><strong>NextAuth.js</strong></td>
                  <td>User authentication and session management</td>
                  <td>Necessary</td>
                  <td>Session / 30 days</td>
                </tr>
                <tr>
                  <td><strong>Facebook Pixel</strong></td>
                  <td>Advertising performance measurement</td>
                  <td>Marketing</td>
                  <td>Up to 90 days</td>
                </tr>
              </tbody>
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🎛️">5. Managing Your Cookie Preferences</SectionTitle>
          <ContentText>
            You have several options for controlling and managing cookies:
          </ContentText>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Browser Settings
          </Typography>
          <ContentText>
            Most web browsers allow you to control cookies through their settings. You can typically find these
            options in the &quot;Settings,&quot; &quot;Preferences,&quot; or &quot;Privacy&quot; section of your browser. Here are links
            to cookie management instructions for popular browsers:
          </ContentText>
          <List dense disablePadding>
            <BulletItem>
              <strong>Google Chrome:</strong>{" "}
              <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" style={{ color: "#fab700" }}>
                Manage cookies in Chrome
              </a>
            </BulletItem>
            <BulletItem>
              <strong>Mozilla Firefox:</strong>{" "}
              <a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" style={{ color: "#fab700" }}>
                Manage cookies in Firefox
              </a>
            </BulletItem>
            <BulletItem>
              <strong>Safari:</strong>{" "}
              <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471" target="_blank" rel="noopener noreferrer" style={{ color: "#fab700" }}>
                Manage cookies in Safari
              </a>
            </BulletItem>
            <BulletItem>
              <strong>Microsoft Edge:</strong>{" "}
              <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" style={{ color: "#fab700" }}>
                Manage cookies in Edge
              </a>
            </BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Google Analytics Opt-Out
          </Typography>
          <ContentText>
            You can opt out of Google Analytics tracking by installing the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#fab700", fontWeight: 600 }}
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </ContentText>

          {/* Warning box */}
          <Box
            sx={{
              bgcolor: "#fff8e1",
              borderRadius: "16px",
              p: 3,
              mt: 3,
              border: "1px solid #ffe082",
              display: "flex",
              gap: 2,
              alignItems: "flex-start",
            }}
            data-aos="fade-up"
          >
            <Typography sx={{ fontSize: "1.5rem", lineHeight: 1 }}>⚠️</Typography>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#f57f17", mb: 0.5 }}>
                Important Note
              </Typography>
              <Typography variant="body2" sx={{ color: "#795548", lineHeight: 1.7 }}>
                Disabling or blocking certain cookies may impact the functionality of our website. Essential cookies
                (such as those required for your shopping cart and checkout) cannot be disabled as they are necessary
                for the website to operate.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🌐">6. Similar Technologies</SectionTitle>
          <ContentText>
            In addition to cookies, we may use similar tracking technologies:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Local Storage:</strong> Used to store data in your browser for persistent features like your shopping cart and user preferences</BulletItem>
            <BulletItem><strong>Session Storage:</strong> Used to store temporary data that is cleared when you close your browser tab</BulletItem>
            <BulletItem><strong>Pixel Tags / Web Beacons:</strong> Tiny transparent images embedded in emails and web pages that help us track open rates and user interactions</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📝">7. Changes to This Cookie Policy</SectionTitle>
          <ContentText>
            We may update this Cookie Policy from time to time to reflect changes in the cookies we use or for
            other operational, legal, or regulatory reasons. We encourage you to periodically review this page to
            stay informed about our use of cookies.
          </ContentText>
          <ContentText>
            Any changes will be posted on this page with an updated &quot;Last Updated&quot; date.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📧">8. Contact Us</SectionTitle>
          <ContentText>
            If you have any questions about our use of cookies or this Cookie Policy, please contact us:
          </ContentText>
          <Box
            sx={{
              bgcolor: "#fafafa",
              borderRadius: "16px",
              p: { xs: 3, md: 4 },
              mt: 2,
              border: "1px solid #f0f0f0",
            }}
            data-aos="fade-up"
          >
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mb: 2 }}>
              ARD Eco Organics
            </Typography>
            <ContentText sx={{ mb: 0.5 }}>
              📍 Thirumanamedu, Trichy, Tamil Nadu 621218, India
            </ContentText>
            <ContentText sx={{ mb: 0.5 }}>📧 ardecoorganics@gmail.com</ContentText>
            <ContentText sx={{ mb: 0.5 }}>📞 +91 9790520023</ContentText>
            <ContentText sx={{ mb: 0 }}>
              🌐{" "}
              <Link href="/" style={{ color: "#fab700", fontWeight: 600 }}>
                ardecoorganics.com
              </Link>
            </ContentText>
          </Box>

          {/* Related Links */}
          <Box sx={{ mt: 6, display: "flex", gap: 2, flexWrap: "wrap" }} data-aos="fade-up">
            <Link
              href="/privacy-policy"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 24px",
                borderRadius: "30px",
                background: "#f5f5f5",
                color: "#1a1a1a",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                transition: "all 0.3s ease",
              }}
            >
              🔒 Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 24px",
                borderRadius: "30px",
                background: "#f5f5f5",
                color: "#1a1a1a",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                transition: "all 0.3s ease",
              }}
            >
              📄 Terms of Service
            </Link>
          </Box>
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();

  const pageData = {
    title: "Cookie Policy",
    metaTitle: "Cookie Policy | ARD Eco Organics",
    metaDescription:
      "Learn about how ARD Eco Organics uses cookies and similar technologies on our website, and how you can manage your cookie preferences.",
  };

  return {
    props: {
      pageData,
      layoutData,
    },
  };
}
