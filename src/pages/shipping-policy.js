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

const InfoCard = ({ icon, title, value, subtext }) => (
  <Box
    sx={{
      bgcolor: "#fafafa",
      borderRadius: "16px",
      p: { xs: 2.5, md: 3 },
      border: "1px solid #f0f0f0",
      textAlign: "center",
      transition: "all 0.3s ease",
      "&:hover": {
        boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
        transform: "translateY(-2px)",
      },
    }}
    data-aos="fade-up"
  >
    <Box
      sx={{
        width: 50,
        height: 50,
        borderRadius: "14px",
        background: "linear-gradient(135deg, #fab700 0%, #ffc833 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.5rem",
        mx: "auto",
        mb: 2,
      }}
    >
      {icon}
    </Box>
    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#1a1a1a", mb: 0.5, fontSize: "0.95rem" }}>
      {title}
    </Typography>
    <Typography variant="h6" sx={{ fontWeight: 800, color: "#fab700", mb: 0.5 }}>
      {value}
    </Typography>
    {subtext && (
      <Typography variant="caption" sx={{ color: "#888" }}>
        {subtext}
      </Typography>
    )}
  </Box>
);

export default function ShippingPolicyPage({ pageData, layoutData }) {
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
            Shipping Policy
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
            Everything you need to know about how we deliver our organic products to your doorstep.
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
          {/* Quick Info Cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
              gap: 2,
              mb: 6,
            }}
            data-aos="fade-up"
          >
            <InfoCard icon="🚚" title="Standard Delivery" value="3–7 Days" subtext="Pan India" />
            <InfoCard icon="⚡" title="Express Delivery" value="1–3 Days" subtext="Select cities" />
            <InfoCard icon="🎁" title="Free Shipping" value="₹499+" subtext="On orders above ₹499" />
            <InfoCard icon="📦" title="Secure Packing" value="100%" subtext="Leak-proof packaging" />
          </Box>

          {/* Introduction */}
          <Box data-aos="fade-up">
            <ContentText>
              At ARD Eco Organics, we take pride in delivering our farm-fresh, cold-pressed organic products
              safely to your doorstep. This Shipping Policy outlines the details of our shipping process,
              delivery timelines, charges, and everything else you need to know about receiving your order.
            </ContentText>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🌍">1. Shipping Coverage</SectionTitle>
          <ContentText>
            We currently ship across India. Our delivery network covers all major cities, towns, and most
            pin codes across the country.
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Metro Cities:</strong> Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad — fastest delivery times</BulletItem>
            <BulletItem><strong>Tier 2 &amp; Tier 3 Cities:</strong> Trichy, Coimbatore, Madurai, Lucknow, Jaipur, Indore, and all state capitals</BulletItem>
            <BulletItem><strong>Rural &amp; Remote Areas:</strong> We ship to most pin codes. Delivery may take slightly longer for remote locations.</BulletItem>
            <BulletItem><strong>International Shipping:</strong> We do not currently offer international shipping. We are working to expand — stay tuned!</BulletItem>
          </List>

          {/* Serviceability Note */}
          <Box
            sx={{
              bgcolor: "#e8f5e9",
              borderRadius: "16px",
              p: 3,
              mt: 3,
              border: "1px solid #c8e6c9",
              display: "flex",
              gap: 2,
              alignItems: "flex-start",
            }}
            data-aos="fade-up"
          >
            <Typography sx={{ fontSize: "1.5rem", lineHeight: 1 }}>💡</Typography>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#2e7d32", mb: 0.5 }}>
                Check Delivery Availability
              </Typography>
              <Typography variant="body2" sx={{ color: "#33691e", lineHeight: 1.7 }}>
                You can verify if we deliver to your pin code during checkout. Simply enter your pin code in the
                shipping section, and our system will confirm serviceability and estimated delivery time.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="⏱️">2. Delivery Timelines</SectionTitle>
          <ContentText>
            Delivery timelines depend on your location and the shipping method chosen. All timelines are counted
            from the date of order dispatch (not order placement).
          </ContentText>

          {/* Delivery timeline table */}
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
                "& tr:last-child td": { borderBottom: "none" },
              }}
            >
              <thead>
                <tr>
                  <th>Shipping Method</th>
                  <th>Delivery Time</th>
                  <th>Coverage</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Standard Shipping</strong></td>
                  <td>3–7 business days</td>
                  <td>All India</td>
                  <td>₹50 (Free above ₹499)</td>
                </tr>
                <tr>
                  <td><strong>Express Shipping</strong></td>
                  <td>1–3 business days</td>
                  <td>Metro &amp; major cities</td>
                  <td>₹99</td>
                </tr>
                <tr>
                  <td><strong>Remote Area Delivery</strong></td>
                  <td>7–10 business days</td>
                  <td>Remote pin codes</td>
                  <td>₹75 (Free above ₹699)</td>
                </tr>
              </tbody>
            </Box>
          </Box>

          <ContentText sx={{ mt: 3 }}>
            <strong>Note:</strong> Business days exclude Sundays and national holidays. During festive seasons
            or high-demand periods, delivery may take 1–2 additional business days.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📦">3. Order Processing</SectionTitle>
          <ContentText>
            Here&apos;s what happens after you place an order:
          </ContentText>

          {/* Order processing steps */}
          <Box sx={{ mt: 3 }}>
            {[
              { step: "1", title: "Order Confirmation", desc: "You receive an order confirmation email and SMS immediately after placing your order.", time: "Instant" },
              { step: "2", title: "Order Processing", desc: "Our team verifies and prepares your order with care. Products are freshly packed from our farm storage.", time: "12–24 hours" },
              { step: "3", title: "Quality Check & Packing", desc: "Each product undergoes a final quality check. We use leak-proof, eco-friendly packaging to ensure your products arrive in perfect condition.", time: "Included" },
              { step: "4", title: "Dispatch & Tracking", desc: "Your order is handed over to our logistics partner. You receive a tracking link via email and SMS.", time: "24–48 hours from order" },
              { step: "5", title: "Delivery", desc: "Our delivery partner delivers your order to your doorstep. You may be contacted for delivery coordination.", time: "As per timeline" },
            ].map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  display: "flex",
                  gap: 2.5,
                  mb: 3,
                  alignItems: "flex-start",
                }}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #fab700 0%, #ffc833 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    color: "#1a1a1a",
                    fontSize: "1rem",
                    flexShrink: 0,
                  }}
                >
                  {item.step}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5, flexWrap: "wrap" }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#1a1a1a" }}>
                      {item.title}
                    </Typography>
                    <Box
                      component="span"
                      sx={{
                        bgcolor: "#fff8e1",
                        color: "#f57f17",
                        px: 1.5,
                        py: 0.25,
                        borderRadius: "20px",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                      }}
                    >
                      {item.time}
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ color: "#666", lineHeight: 1.7 }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="💰">4. Shipping Charges</SectionTitle>
          <List dense disablePadding>
            <BulletItem><strong>Free Shipping:</strong> All orders above <strong>₹499</strong> qualify for free standard shipping across India.</BulletItem>
            <BulletItem><strong>Standard Shipping:</strong> A flat fee of <strong>₹50</strong> applies to orders below ₹499.</BulletItem>
            <BulletItem><strong>Express Shipping:</strong> Available at <strong>₹99</strong> for metro and major cities, regardless of order value.</BulletItem>
            <BulletItem><strong>Remote Areas:</strong> A shipping fee of <strong>₹75</strong> may apply for remote pin codes. Free shipping threshold is ₹699 for remote areas.</BulletItem>
            <BulletItem>Shipping charges are clearly displayed at checkout before you make payment.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📍">5. Order Tracking</SectionTitle>
          <ContentText>
            Once your order is dispatched, you will receive tracking details via:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Email:</strong> A dispatch confirmation email with the tracking link and courier partner details</BulletItem>
            <BulletItem><strong>SMS:</strong> A text message with the tracking number and estimated delivery date</BulletItem>
            <BulletItem><strong>WhatsApp:</strong> Order updates on WhatsApp (if you have opted in)</BulletItem>
          </List>
          <ContentText sx={{ mt: 2 }}>
            You can track your order at any time by visiting the courier partner&apos;s website or contacting our
            customer support team.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🛡️">6. Packaging &amp; Product Safety</SectionTitle>
          <ContentText>
            We understand that our products — especially cold-pressed coconut oil — require special care during transit.
            Here&apos;s how we ensure your products reach you in perfect condition:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>Leak-Proof Sealing:</strong> All liquid products are double-sealed with tamper-evident caps and shrink-wrap</BulletItem>
            <BulletItem><strong>Eco-Friendly Materials:</strong> We use recyclable and biodegradable packaging materials wherever possible</BulletItem>
            <BulletItem><strong>Cushioned Protection:</strong> Products are cushioned with protective material to prevent breakage during transit</BulletItem>
            <BulletItem><strong>Temperature Considerations:</strong> During extreme weather, we take additional precautions to maintain product quality</BulletItem>
            <BulletItem><strong>Fragile Labels:</strong> All packages are clearly marked as fragile to ensure careful handling by courier partners</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="⚠️">7. Delivery Issues</SectionTitle>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Failed Delivery Attempts
          </Typography>
          <List dense disablePadding>
            <BulletItem>Our courier partners will make up to <strong>3 delivery attempts</strong> at your specified address.</BulletItem>
            <BulletItem>If delivery fails after 3 attempts, the order will be returned to our warehouse.</BulletItem>
            <BulletItem>Re-shipping charges may apply for orders returned due to failed delivery attempts.</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Incorrect Address
          </Typography>
          <List dense disablePadding>
            <BulletItem>Please ensure your shipping address is correct and complete, including the correct pin code.</BulletItem>
            <BulletItem>If you realise the address is incorrect after placing an order, contact us immediately at <strong>ardecoorganics@gmail.com</strong> — we can update it if the order has not yet been dispatched.</BulletItem>
            <BulletItem>ARD Eco Organics is not responsible for delays or non-delivery caused by incorrect addresses provided by the customer.</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Damaged or Missing Products
          </Typography>
          <List dense disablePadding>
            <BulletItem>If you receive a damaged, leaking, or incorrect product, please contact us within <strong>48 hours</strong> of delivery.</BulletItem>
            <BulletItem>Share photographs of the damaged product and packaging as evidence.</BulletItem>
            <BulletItem>We will arrange a replacement or full refund for verified damaged items. See our <Link href="/returns-refunds" style={{ color: "#fab700", fontWeight: 600 }}>Returns &amp; Refunds Policy</Link> for details.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔄">8. Order Modifications &amp; Cancellation</SectionTitle>
          <List dense disablePadding>
            <BulletItem><strong>Before Dispatch:</strong> You can modify or cancel your order by contacting us. Changes are possible only if the order has not yet been packed.</BulletItem>
            <BulletItem><strong>After Dispatch:</strong> Once the order has been shipped, modifications or cancellations are not possible. You may refuse delivery, and the order will be returned to us (return shipping charges may apply).</BulletItem>
            <BulletItem>To request a modification or cancellation, email us at <strong>ardecoorganics@gmail.com</strong> or call <strong>+91 9790520023</strong>.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📧">9. Contact Us</SectionTitle>
          <ContentText>
            If you have any questions about our shipping policy or need help with a delivery issue, please reach out:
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
              href="/returns-refunds"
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
              🔄 Returns &amp; Refunds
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
          </Box>
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  const layoutData = getLayoutData();

  const pageData = {
    title: "Shipping Policy",
    metaTitle: "Shipping Policy | ARD Eco Organics",
    metaDescription:
      "Learn about ARD Eco Organics shipping policy — delivery timelines, shipping charges, order tracking, packaging, and coverage across India.",
  };

  return {
    props: {
      pageData,
      layoutData,
    },
  };
}
