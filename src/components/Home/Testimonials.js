import React from "react";
import { Box, Typography, Container, Paper } from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

const reviews = [
  {
    name: "Kamali",
    location: "Trichy",
    text: "The virgin coconut oil is incredibly pure. I use it for cooking and on my skin. Absolutely love the quality!",
    rating: 5,
  },
  {
    name: "Vinoth Jayaraj",
    location: "Jayakondam",
    text: "Switched to ARD Eco cold pressed oil 6 months ago. The aroma is authentic and it feels so much lighter than regular oils.",
    rating: 5,
  },
  {
    name: "Amalraj",
    location: "Trichy",
    text: "Their cocopeat blocks are excellent for my terrace garden. Highly recommend their organic farming products.",
    rating: 4,
  },
  {
    name: "Jency",
    location: "Chennai",
    text: "You can really taste the difference in food. It brings back the traditional taste of my grandmother’s cooking.",
    rating: 5,
  },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Box sx={{ py: 12, bgcolor: "#fbfbfb" }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          align="center"
          sx={{ fontWeight: 800, mb: 8, fontFamily: '"Outfit", sans-serif' }}
          data-aos="fade-up"
        >
          Loved by Families
        </Typography>

        <Box data-aos="fade-up" data-aos-delay="200">
          <Slider {...settings}>
            {reviews.map((review, idx) => (
              <Box key={idx} sx={{ px: 2 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: "24px",
                    bgcolor: "#fff",
                    border: "1px solid #f0f0f0",
                    height: "250px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <FormatQuoteIcon
                      sx={{
                        color: "#fab700",
                        fontSize: "3rem",
                        opacity: 0.3,
                        mb: 1,
                        ml: -1,
                      }}
                    />
                    <Typography
                      variant="body1"
                      sx={{ color: "#333", mb: 2, fontStyle: "italic" }}
                    >
                      "{review.text}"
                    </Typography>
                  </Box>
                  <Box>
                    <Typography
                      sx={{ color: "#fab700", fontSize: "0.9rem", mb: 0.5 }}
                    >
                      {"★".repeat(review.rating)}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {review.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      {review.location} •{" "}
                      <span style={{ color: "#4caf50", fontWeight: 600 }}>
                        Verified Purchase
                      </span>
                    </Typography>
                  </Box>
                </Paper>
              </Box>
            ))}
          </Slider>
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;
