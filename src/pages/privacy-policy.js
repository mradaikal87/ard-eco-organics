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

export default function PrivacyPolicyPage({ pageData, layoutData }) {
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
            Privacy Policy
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
            Your privacy matters to us. Learn how we collect, use, and protect your personal information.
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
              Welcome to ARD Eco Organics (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). We are committed to protecting
              your personal information and your right to privacy. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit our website{" "}
              <strong>ardecoorganics.com</strong>, purchase our products, or interact with us in any way.
            </ContentText>
            <ContentText>
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy,
              please do not access our website or use our services.
            </ContentText>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📋">1. Information We Collect</SectionTitle>
          <ContentText>
            We collect personal information that you voluntarily provide to us when you register on the website,
            place an order, subscribe to our newsletter, fill out a form, or otherwise contact us.
          </ContentText>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Personal Data You Provide
          </Typography>
          <List dense disablePadding>
            <BulletItem>Full name and contact details (email address, phone number)</BulletItem>
            <BulletItem>Shipping and billing address</BulletItem>
            <BulletItem>Payment information (processed securely via Razorpay/Stripe — we do not store card details)</BulletItem>
            <BulletItem>Order history and product preferences</BulletItem>
            <BulletItem>Account login credentials (email and encrypted password)</BulletItem>
            <BulletItem>Any information you include in messages or support requests</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Information Collected Automatically
          </Typography>
          <List dense disablePadding>
            <BulletItem>IP address, browser type, and operating system</BulletItem>
            <BulletItem>Pages viewed, time spent on pages, and navigation paths</BulletItem>
            <BulletItem>Device identifiers and screen resolution</BulletItem>
            <BulletItem>Referring website or search terms used to find us</BulletItem>
            <BulletItem>Cookies and similar tracking technologies (see our <Link href="/cookie-policy" style={{ color: "#fab700", fontWeight: 600 }}>Cookie Policy</Link>)</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🎯">2. How We Use Your Information</SectionTitle>
          <ContentText>We use the information we collect for the following purposes:</ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Order Fulfilment:</strong> Processing and delivering your orders, sending order confirmations, invoices, and shipping updates</BulletItem>
            <BulletItem><strong>Account Management:</strong> Creating and managing your customer account</BulletItem>
            <BulletItem><strong>Customer Support:</strong> Responding to your enquiries, complaints, and feedback</BulletItem>
            <BulletItem><strong>Marketing Communications:</strong> Sending newsletters, promotional offers, and product updates (only with your consent — you may unsubscribe at any time)</BulletItem>
            <BulletItem><strong>Website Improvement:</strong> Analysing usage patterns to improve our website, products, and services</BulletItem>
            <BulletItem><strong>Security:</strong> Detecting and preventing fraud, unauthorised access, and other illegal activities</BulletItem>
            <BulletItem><strong>Legal Compliance:</strong> Complying with applicable laws, regulations, and legal processes</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🤝">3. How We Share Your Information</SectionTitle>
          <ContentText>
            We do <strong>not</strong> sell, rent, or trade your personal information. We may share your data only in the following circumstances:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Payment Processors:</strong> Razorpay and Stripe process your payment securely. They have their own privacy policies governing how they handle your data.</BulletItem>
            <BulletItem><strong>Shipping Partners:</strong> Your name, address, and phone number are shared with our logistics partners to deliver your orders.</BulletItem>
            <BulletItem><strong>Email Service Providers:</strong> We use trusted third-party email services to send order notifications and marketing emails.</BulletItem>
            <BulletItem><strong>Analytics Services:</strong> We use Google Analytics and similar tools to understand website usage patterns (data is anonymised).</BulletItem>
            <BulletItem><strong>Legal Requirements:</strong> We may disclose your information if required by law, court order, or government regulation.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔒">4. Data Security</SectionTitle>
          <ContentText>
            We implement industry-standard security measures to protect your personal information, including:
          </ContentText>
          <List dense disablePadding>
            <BulletItem>SSL/TLS encryption for all data transmitted between your browser and our servers</BulletItem>
            <BulletItem>Encrypted password storage using modern hashing algorithms</BulletItem>
            <BulletItem>PCI-DSS compliant payment processing through our payment partners</BulletItem>
            <BulletItem>Regular security audits and vulnerability assessments</BulletItem>
            <BulletItem>Access controls limiting employee access to personal data on a need-to-know basis</BulletItem>
          </List>
          <ContentText sx={{ mt: 2 }}>
            While we take every reasonable precaution, no method of transmission over the Internet is 100% secure.
            We cannot guarantee absolute security of your data.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="⏱️">5. Data Retention</SectionTitle>
          <ContentText>
            We retain your personal information only for as long as necessary to fulfil the purposes outlined in this policy, unless a longer retention period is required by law. Specifically:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Account Data:</strong> Retained while your account is active. You may request deletion at any time.</BulletItem>
            <BulletItem><strong>Order Data:</strong> Retained for 7 years for tax and accounting purposes as required by Indian law.</BulletItem>
            <BulletItem><strong>Marketing Data:</strong> Retained until you unsubscribe or request removal.</BulletItem>
            <BulletItem><strong>Analytics Data:</strong> Anonymised data may be retained indefinitely for trend analysis.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="⚖️">6. Your Rights</SectionTitle>
          <ContentText>
            Under applicable data protection laws, including India&apos;s Digital Personal Data Protection Act (DPDPA), you have the following rights:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Right to Access:</strong> Request a copy of the personal data we hold about you.</BulletItem>
            <BulletItem><strong>Right to Correction:</strong> Request correction of any inaccurate or incomplete data.</BulletItem>
            <BulletItem><strong>Right to Erasure:</strong> Request deletion of your personal data, subject to legal retention requirements.</BulletItem>
            <BulletItem><strong>Right to Withdraw Consent:</strong> Withdraw consent for marketing communications at any time.</BulletItem>
            <BulletItem><strong>Right to Grievance Redressal:</strong> Lodge a complaint with us or the relevant data protection authority.</BulletItem>
          </List>
          <ContentText sx={{ mt: 2 }}>
            To exercise any of these rights, please contact us at{" "}
            <strong>ardecoorganics@gmail.com</strong> or call us at <strong>+91 9790520023</strong>.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="👶">7. Children&apos;s Privacy</SectionTitle>
          <ContentText>
            Our website is not intended for children under the age of 18. We do not knowingly collect personal
            information from children. If you are a parent or guardian and believe your child has provided us with
            personal data, please contact us immediately, and we will take steps to delete such information.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔗">8. Third-Party Links</SectionTitle>
          <ContentText>
            Our website may contain links to third-party websites, including social media platforms, payment
            gateways, and partner sites. We are not responsible for the privacy practices or content of these
            external sites. We encourage you to read their privacy policies before providing any personal information.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📝">9. Changes to This Policy</SectionTitle>
          <ContentText>
            We may update this Privacy Policy from time to time to reflect changes in our practices or legal
            requirements. When we make material changes, we will notify you by updating the &quot;Last Updated&quot;
            date at the top of this page and, where appropriate, through an email notification.
          </ContentText>
          <ContentText>
            We encourage you to review this policy periodically to stay informed about how we protect your information.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📧">10. Contact Us</SectionTitle>
          <ContentText>
            If you have any questions or concerns about this Privacy Policy, or wish to exercise your data rights,
            please contact us:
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
            <Link
              href="/cookie-policy"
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
              🍪 Cookie Policy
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
    title: "Privacy Policy",
    metaTitle: "Privacy Policy | ARD Eco Organics",
    metaDescription:
      "Read the ARD Eco Organics Privacy Policy to understand how we collect, use, and protect your personal information when you shop with us.",
  };

  return {
    props: {
      pageData,
      layoutData,
    },
  };
}
