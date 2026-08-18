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

export default function TermsOfServicePage({ pageData, layoutData }) {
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
            Terms of Service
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
            Please read these terms carefully before using our website or purchasing our products.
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
              Welcome to ARD Eco Organics. These Terms of Service (&quot;Terms&quot;) govern your use of our
              website <strong>ardecoorganics.com</strong> and the purchase of products from us. By accessing our
              website or placing an order, you agree to be bound by these Terms.
            </ContentText>
            <ContentText>
              If you do not agree to these Terms, you must not use our website or purchase our products. We
              recommend printing or saving a copy of these Terms for your records.
            </ContentText>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📜">1. General Conditions</SectionTitle>
          <List dense disablePadding>
            <BulletItem>You must be at least 18 years of age to use this website or make a purchase.</BulletItem>
            <BulletItem>You agree to provide accurate, current, and complete information during registration and checkout.</BulletItem>
            <BulletItem>You are responsible for maintaining the confidentiality of your account credentials.</BulletItem>
            <BulletItem>We reserve the right to refuse service to anyone, at any time, for any reason.</BulletItem>
            <BulletItem>We may modify or discontinue any part of our services without prior notice.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🛒">2. Products &amp; Orders</SectionTitle>
          <ContentText>
            All products listed on our website are subject to availability. We strive to display product images,
            descriptions, and prices as accurately as possible, but minor variations may occur due to the natural
            and handcrafted nature of our organic products.
          </ContentText>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Order Acceptance
          </Typography>
          <List dense disablePadding>
            <BulletItem>Placing an order constitutes an offer to purchase. All orders are subject to our acceptance.</BulletItem>
            <BulletItem>We reserve the right to cancel or refuse any order for reasons including pricing errors, product unavailability, or suspected fraud.</BulletItem>
            <BulletItem>An order confirmation email does not constitute acceptance. Acceptance occurs when we dispatch the product.</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Product Descriptions
          </Typography>
          <List dense disablePadding>
            <BulletItem>We make every effort to describe and display our products accurately, including colour, texture, and quantity.</BulletItem>
            <BulletItem>Natural products may have slight variations in colour, consistency, and aroma between batches. This is inherent to organic, cold-pressed products and is not considered a defect.</BulletItem>
            <BulletItem>All weights and measurements are approximate and may vary slightly.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="💰">3. Pricing &amp; Payment</SectionTitle>
          <List dense disablePadding>
            <BulletItem>All prices on our website are listed in Indian Rupees (₹) and include applicable GST unless otherwise stated.</BulletItem>
            <BulletItem>We reserve the right to change prices at any time without prior notice. However, price changes will not affect orders that have already been confirmed.</BulletItem>
            <BulletItem>Payment is processed securely through Razorpay and Stripe. We accept UPI, credit cards, debit cards, net banking, and other methods supported by our payment partners.</BulletItem>
            <BulletItem>We do not store your credit/debit card information on our servers. All payment data is handled by PCI-DSS compliant payment processors.</BulletItem>
            <BulletItem>In case of payment failure, your order will not be processed. If money is debited but the order fails, the refund will be initiated within 5–7 business days.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🚚">4. Shipping &amp; Delivery</SectionTitle>
          <List dense disablePadding>
            <BulletItem>We currently deliver across India. Delivery timelines vary by location, typically 3–7 business days.</BulletItem>
            <BulletItem>Shipping charges, if applicable, will be displayed at checkout before payment.</BulletItem>
            <BulletItem>Delivery timelines are estimates and not guaranteed. Delays may occur due to weather, logistics issues, or other unforeseen circumstances.</BulletItem>
            <BulletItem>Risk of loss and title for products pass to you upon delivery to the shipping carrier.</BulletItem>
            <BulletItem>You will receive a tracking link via email and/or SMS once your order is shipped.</BulletItem>
            <BulletItem>If a package is returned to us due to an incorrect address or unclaimed delivery, re-shipping charges may apply.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔄">5. Returns, Refunds &amp; Cancellations</SectionTitle>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Returns
          </Typography>
          <List dense disablePadding>
            <BulletItem>Due to the perishable and consumable nature of our products, we generally do not accept returns.</BulletItem>
            <BulletItem>If you receive a damaged, defective, or incorrect product, please contact us within <strong>48 hours</strong> of delivery with photographic evidence.</BulletItem>
            <BulletItem>We will arrange a replacement or full refund for verified damaged/defective items.</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Refunds
          </Typography>
          <List dense disablePadding>
            <BulletItem>Approved refunds will be processed within 7–10 business days to the original payment method.</BulletItem>
            <BulletItem>Shipping charges are non-refundable unless the error is on our end.</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Cancellations
          </Typography>
          <List dense disablePadding>
            <BulletItem>Orders can be cancelled before they are shipped. Once shipped, cancellations are not possible.</BulletItem>
            <BulletItem>To cancel an order, contact us at <strong>ardecoorganics@gmail.com</strong> or call <strong>+91 9790520023</strong> as soon as possible.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔐">6. Account &amp; Security</SectionTitle>
          <List dense disablePadding>
            <BulletItem>You are responsible for all activities that occur under your account.</BulletItem>
            <BulletItem>You must notify us immediately of any unauthorised use of your account.</BulletItem>
            <BulletItem>We reserve the right to suspend or terminate accounts that violate these Terms or engage in fraudulent activity.</BulletItem>
            <BulletItem>Do not share your login credentials with anyone. We will never ask for your password via email or phone.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="©️">7. Intellectual Property</SectionTitle>
          <ContentText>
            All content on this website — including but not limited to text, images, logos, graphics, videos, product
            descriptions, and design — is the intellectual property of ARD Eco Organics and is protected by Indian
            and international copyright laws.
          </ContentText>
          <List dense disablePadding>
            <BulletItem>You may not reproduce, distribute, modify, or create derivative works from our content without express written permission.</BulletItem>
            <BulletItem>The ARD Eco Organics name, logo, and all related branding elements are trademarks of ARD Eco Organics.</BulletItem>
            <BulletItem>Limited, non-commercial use of our content for personal reference is permitted with proper attribution.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🚫">8. Prohibited Activities</SectionTitle>
          <ContentText>When using our website, you agree not to:</ContentText>
          <List dense disablePadding>
            <BulletItem>Use the website for any unlawful purpose or in violation of any applicable local, state, national, or international law</BulletItem>
            <BulletItem>Attempt to gain unauthorised access to any portion of the website, other accounts, or computer systems</BulletItem>
            <BulletItem>Use automated scripts, bots, or crawlers to access, scrape, or collect data from our website</BulletItem>
            <BulletItem>Upload or transmit viruses, malware, or any other malicious code</BulletItem>
            <BulletItem>Impersonate another person or entity, or misrepresent your affiliation with any person or entity</BulletItem>
            <BulletItem>Engage in any activity that disrupts or interferes with the proper functioning of our website</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="⚠️">9. Limitation of Liability</SectionTitle>
          <ContentText>
            To the fullest extent permitted by law:
          </ContentText>
          <List dense disablePadding>
            <BulletItem>ARD Eco Organics shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the website or purchase of products.</BulletItem>
            <BulletItem>Our total liability for any claim arising from these Terms or your use of our services shall not exceed the total amount paid by you for the specific order in question.</BulletItem>
            <BulletItem>We are not liable for delays or failures in performance resulting from circumstances beyond our reasonable control (force majeure), including natural disasters, pandemics, government actions, or supply chain disruptions.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📌">10. Indemnification</SectionTitle>
          <ContentText>
            You agree to indemnify, defend, and hold harmless ARD Eco Organics, its owners, employees, and
            affiliates from and against any claims, liabilities, damages, losses, and expenses (including reasonable
            legal fees) arising from your use of the website, violation of these Terms, or infringement of any
            third-party rights.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="⚖️">11. Governing Law &amp; Disputes</SectionTitle>
          <List dense disablePadding>
            <BulletItem>These Terms are governed by and construed in accordance with the laws of India.</BulletItem>
            <BulletItem>Any disputes arising from or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Trichy, Tamil Nadu, India.</BulletItem>
            <BulletItem>Before initiating legal proceedings, both parties agree to attempt resolution through good-faith negotiation for a period of 30 days.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔗">12. Third-Party Links</SectionTitle>
          <ContentText>
            Our website may contain links to third-party websites or services that are not owned or controlled by us.
            We have no control over, and assume no responsibility for, the content, privacy policies, or practices
            of any third-party websites. You acknowledge and agree that we shall not be liable for any damage or
            loss caused by the use of such third-party content or services.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📝">13. Changes to These Terms</SectionTitle>
          <ContentText>
            We reserve the right to update or modify these Terms at any time. Changes will be effective immediately
            upon posting on our website. The &quot;Last Updated&quot; date will reflect the most recent revision.
            Continued use of the website after any changes constitutes your acceptance of the revised Terms.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="✂️">14. Severability</SectionTitle>
          <ContentText>
            If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court of
            competent jurisdiction, the remaining provisions shall continue in full force and effect. The invalid
            provision will be modified to the minimum extent necessary to make it valid and enforceable.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📧">15. Contact Us</SectionTitle>
          <ContentText>
            If you have any questions about these Terms of Service, please contact us:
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
    title: "Terms of Service",
    metaTitle: "Terms of Service | ARD Eco Organics",
    metaDescription:
      "Read the Terms of Service for ARD Eco Organics. Understand your rights, our responsibilities, and the rules governing product purchases and website usage.",
  };

  return {
    props: {
      pageData,
      layoutData,
    },
  };
}
