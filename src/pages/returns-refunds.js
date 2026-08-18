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

const StepCard = ({ number, title, description, color }) => (
  <Box
    sx={{
      bgcolor: "#fafafa",
      borderRadius: "16px",
      p: { xs: 2.5, md: 3.5 },
      border: "1px solid #f0f0f0",
      transition: "all 0.3s ease",
      position: "relative",
      overflow: "hidden",
      "&:hover": {
        boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
        transform: "translateY(-2px)",
      },
      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        width: "4px",
        height: "100%",
        background: color || "linear-gradient(180deg, #fab700 0%, #ffc833 100%)",
      },
    }}
    data-aos="fade-up"
  >
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: "10px",
          background: color || "linear-gradient(135deg, #fab700 0%, #ffc833 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          color: "#fff",
          fontSize: "0.9rem",
          flexShrink: 0,
        }}
      >
        {number}
      </Box>
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#1a1a1a", mb: 0.5 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: "#666", lineHeight: 1.7 }}>
          {description}
        </Typography>
      </Box>
    </Box>
  </Box>
);

export default function ReturnsRefundsPage({ pageData, layoutData }) {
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
            Returns &amp; Refunds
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
            Your satisfaction is our priority. Learn about our return, replacement, and refund process.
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
          {/* Quick Summary Banner */}
          <Box
            sx={{
              background: "linear-gradient(135deg, #fff8e1 0%, #fffde7 100%)",
              borderRadius: "20px",
              p: { xs: 3, md: 4 },
              mb: 6,
              border: "1px solid #ffe082",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
              gap: 3,
            }}
            data-aos="fade-up"
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography sx={{ fontSize: "2rem", mb: 1 }}>⏰</Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#1a1a1a" }}>
                Report Within
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#f57f17" }}>
                48 Hours
              </Typography>
              <Typography variant="caption" sx={{ color: "#795548" }}>
                of delivery
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography sx={{ fontSize: "2rem", mb: 1 }}>💸</Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#1a1a1a" }}>
                Refund Within
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#f57f17" }}>
                7–10 Days
              </Typography>
              <Typography variant="caption" sx={{ color: "#795548" }}>
                after approval
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography sx={{ fontSize: "2rem", mb: 1 }}>🔄</Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#1a1a1a" }}>
                Replacement
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#f57f17" }}>
                Free
              </Typography>
              <Typography variant="caption" sx={{ color: "#795548" }}>
                for eligible items
              </Typography>
            </Box>
          </Box>

          {/* Introduction */}
          <Box data-aos="fade-up">
            <ContentText>
              At ARD Eco Organics, we stand behind the quality of every product we sell. We want you to be
              completely satisfied with your purchase. This policy outlines the conditions under which you may
              return products or request a refund, and the process for doing so.
            </ContentText>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📋">1. Return Eligibility</SectionTitle>
          <ContentText>
            Due to the perishable and consumable nature of our organic products (cold-pressed oils, coconut
            products, etc.), we have a limited return policy. Returns are accepted only under the following
            circumstances:
          </ContentText>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#2e7d32", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            ✅ Eligible for Return / Replacement
          </Typography>
          <List dense disablePadding>
            <BulletItem><strong>Damaged Products:</strong> Product received in a damaged, broken, or leaking condition</BulletItem>
            <BulletItem><strong>Defective Products:</strong> Product has a manufacturing defect, unusual odour, or signs of spoilage</BulletItem>
            <BulletItem><strong>Wrong Product:</strong> You received a different product than what you ordered</BulletItem>
            <BulletItem><strong>Missing Items:</strong> One or more items from your order are missing from the delivered package</BulletItem>
            <BulletItem><strong>Expired Products:</strong> Product received is past its expiry date or best-before date</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#c62828", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            ❌ Not Eligible for Return
          </Typography>
          <List dense disablePadding>
            <BulletItem>Products returned after <strong>48 hours</strong> of delivery without prior approval</BulletItem>
            <BulletItem>Products that have been opened, used, or consumed (unless defective)</BulletItem>
            <BulletItem>Change of mind or personal preference (e.g., dislike of taste, fragrance, or texture of a natural product)</BulletItem>
            <BulletItem>Products with minor natural variations in colour, consistency, or aroma — these are inherent to organic, cold-pressed products and are not defects</BulletItem>
            <BulletItem>Products damaged due to misuse, improper storage, or negligence by the customer</BulletItem>
            <BulletItem>Free samples, promotional items, or products purchased during clearance sales</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📝">2. How to Request a Return or Refund</SectionTitle>
          <ContentText>
            Follow these simple steps to initiate a return or refund request:
          </ContentText>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 3 }}>
            <StepCard
              number="1"
              title="Contact Us Within 48 Hours"
              description="Email us at ardecoorganics@gmail.com or call +91 9790520023 within 48 hours of receiving your order. Include your order number and a brief description of the issue."
              color="linear-gradient(135deg, #fab700, #f57f17)"
            />
            <StepCard
              number="2"
              title="Provide Photographic Evidence"
              description="Share clear photographs of the damaged/defective product, the packaging, and the shipping label. This helps us verify the issue quickly."
              color="linear-gradient(135deg, #ff9800, #f57f17)"
            />
            <StepCard
              number="3"
              title="Wait for Our Review"
              description="Our customer support team will review your request within 24–48 hours and inform you of the resolution (replacement or refund)."
              color="linear-gradient(135deg, #ff7043, #e64a19)"
            />
            <StepCard
              number="4"
              title="Resolution — Replacement or Refund"
              description="Once approved, we will either dispatch a replacement product at no extra cost or initiate a refund to your original payment method."
              color="linear-gradient(135deg, #66bb6a, #43a047)"
            />
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="💰">3. Refund Details</SectionTitle>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Refund Methods
          </Typography>
          <ContentText>
            Refunds are processed to the original payment method used during checkout:
          </ContentText>
          <List dense disablePadding>
            <BulletItem><strong>UPI / Net Banking:</strong> Refund credited within 5–7 business days</BulletItem>
            <BulletItem><strong>Credit / Debit Card:</strong> Refund credited within 7–10 business days (may vary by bank)</BulletItem>
            <BulletItem><strong>Wallet Payments:</strong> Refund credited within 3–5 business days</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Refund Amounts
          </Typography>

          {/* Refund amounts table */}
          <Box
            sx={{
              overflowX: "auto",
              mt: 2,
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
                  <th>Scenario</th>
                  <th>Product Refund</th>
                  <th>Shipping Refund</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Damaged / Defective Product</strong></td>
                  <td>✅ Full refund</td>
                  <td>✅ Full refund</td>
                </tr>
                <tr>
                  <td><strong>Wrong Product Received</strong></td>
                  <td>✅ Full refund</td>
                  <td>✅ Full refund</td>
                </tr>
                <tr>
                  <td><strong>Missing Items</strong></td>
                  <td>✅ Refund for missing item(s)</td>
                  <td>❌ Not applicable</td>
                </tr>
                <tr>
                  <td><strong>Order Cancelled (before dispatch)</strong></td>
                  <td>✅ Full refund</td>
                  <td>✅ Full refund</td>
                </tr>
                <tr>
                  <td><strong>Order Refused at Delivery</strong></td>
                  <td>✅ Product refund minus return shipping</td>
                  <td>❌ Not refunded</td>
                </tr>
              </tbody>
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🔄">4. Replacement Policy</SectionTitle>
          <ContentText>
            In many cases, we prefer to send a replacement rather than a refund, especially for damaged or
            defective products. Here&apos;s how replacements work:
          </ContentText>
          <List dense disablePadding>
            <BulletItem>Replacement products are dispatched within <strong>2–3 business days</strong> after approval</BulletItem>
            <BulletItem>Replacement shipping is completely <strong>free of charge</strong></BulletItem>
            <BulletItem>If the same product is out of stock, we will offer you a refund or a comparable alternative product of equal value</BulletItem>
            <BulletItem>You are not required to return the damaged product in most cases. We may request it only for high-value orders</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🚫">5. Order Cancellation</SectionTitle>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Cancellation by Customer
          </Typography>
          <List dense disablePadding>
            <BulletItem>You may cancel your order <strong>before it is dispatched</strong> for a full refund.</BulletItem>
            <BulletItem>To cancel, contact us immediately at <strong>ardecoorganics@gmail.com</strong> or call <strong>+91 9790520023</strong>.</BulletItem>
            <BulletItem>Once an order has been shipped, it cannot be cancelled. You may refuse delivery, but return shipping charges may be deducted from your refund.</BulletItem>
          </List>

          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1a1a1a", mt: 3, mb: 1, fontSize: "1.1rem" }}>
            Cancellation by ARD Eco Organics
          </Typography>
          <ContentText>
            We reserve the right to cancel an order in rare circumstances, including:
          </ContentText>
          <List dense disablePadding>
            <BulletItem>Product is out of stock or discontinued</BulletItem>
            <BulletItem>Pricing or product listing error on our website</BulletItem>
            <BulletItem>Suspected fraudulent or duplicate orders</BulletItem>
            <BulletItem>Inability to deliver to the specified address</BulletItem>
          </List>
          <ContentText sx={{ mt: 2 }}>
            In such cases, you will receive a full refund and will be notified via email.
          </ContentText>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="⚠️">6. Important Notes</SectionTitle>

          {/* Warning box */}
          <Box
            sx={{
              bgcolor: "#fff3e0",
              borderRadius: "16px",
              p: 3,
              mt: 2,
              border: "1px solid #ffe0b2",
              display: "flex",
              gap: 2,
              alignItems: "flex-start",
            }}
            data-aos="fade-up"
          >
            <Typography sx={{ fontSize: "1.5rem", lineHeight: 1 }}>🌿</Typography>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#e65100", mb: 0.5 }}>
                Natural Product Variations
              </Typography>
              <Typography variant="body2" sx={{ color: "#795548", lineHeight: 1.7 }}>
                Our cold-pressed coconut oil and other organic products are 100% natural and unrefined. Minor
                variations in colour (ranging from water-white to light yellow), texture (solidifying in cold
                weather is natural), and aroma between batches are inherent to pure, cold-pressed products.
                These variations are a sign of authenticity and purity, not defects, and do not qualify for returns.
              </Typography>
            </Box>
          </Box>

          <List dense disablePadding sx={{ mt: 3 }}>
            <BulletItem>Refund processing times are estimates. Actual credit to your account depends on your bank or payment provider.</BulletItem>
            <BulletItem>We may request additional information or evidence to process your return/refund claim.</BulletItem>
            <BulletItem>Repeated or abusive return requests may result in restrictions on your account.</BulletItem>
            <BulletItem>This policy does not affect your statutory rights under the Consumer Protection Act, 2019.</BulletItem>
          </List>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="🛡️">7. Our Quality Promise</SectionTitle>
          <ContentText>
            We are committed to delivering only the highest quality organic products. Every batch of our
            cold-pressed coconut oil and other products undergoes rigorous quality testing before dispatch.
            If you ever receive a product that does not meet our quality standards, we will make it right — no
            questions asked.
          </ContentText>

          {/* Promise cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
              gap: 2,
              mt: 3,
            }}
          >
            {[
              { icon: "✅", title: "Quality Guaranteed", desc: "Every product is quality-tested before shipping" },
              { icon: "🤝", title: "Hassle-Free Process", desc: "Simple, transparent return and refund process" },
              { icon: "💬", title: "Responsive Support", desc: "Our team responds within 24 hours" },
              { icon: "🚚", title: "Free Replacement", desc: "No shipping charges for replacement orders" },
              { icon: "🔒", title: "Secure Refunds", desc: "Refunds processed to your original payment method" },
              { icon: "❤️", title: "Customer First", desc: "Your satisfaction is our top priority" },
            ].map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  bgcolor: "#fafafa",
                  borderRadius: "16px",
                  p: 2.5,
                  border: "1px solid #f0f0f0",
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    transform: "translateY(-2px)",
                  },
                }}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
              >
                <Typography sx={{ fontSize: "1.5rem", mb: 1 }}>{item.icon}</Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#1a1a1a", mb: 0.5 }}>
                  {item.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "#888", lineHeight: 1.5, display: "block" }}>
                  {item.desc}
                </Typography>
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 4, borderColor: "#f0f0f0" }} />

          <SectionTitle icon="📧">8. Contact Us</SectionTitle>
          <ContentText>
            For any return, refund, or replacement requests, or if you have questions about this policy, please
            contact us:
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
              ARD Eco Organics — Customer Support
            </Typography>
            <ContentText sx={{ mb: 0.5 }}>
              📍 Thirumanamedu, Trichy, Tamil Nadu 621218, India
            </ContentText>
            <ContentText sx={{ mb: 0.5 }}>📧 ardecoorganics@gmail.com</ContentText>
            <ContentText sx={{ mb: 0.5 }}>📞 +91 9790520023</ContentText>
            <ContentText sx={{ mb: 0.5 }}>⏰ Monday – Saturday, 9:00 AM – 6:00 PM IST</ContentText>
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
              href="/shipping-policy"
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
              🚚 Shipping Policy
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
    title: "Returns & Refunds",
    metaTitle: "Returns & Refunds Policy | ARD Eco Organics",
    metaDescription:
      "Learn about ARD Eco Organics return, replacement, and refund policies. We stand behind the quality of our organic products and ensure your complete satisfaction.",
  };

  return {
    props: {
      pageData,
      layoutData,
    },
  };
}
