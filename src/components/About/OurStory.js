import React from "react";
import { Box, Typography, Container, Grid } from "@mui/material";

const OurStory = ({ data }) => {
  return (
    <Box sx={{ py: 12, bgcolor: "#fff" }}>
      <Container maxWidth="xl">
        <Grid container spacing={8} alignItems="center">
          {/* Left - Image */}
          <Grid item xs={12} md={5} data-aos="fade-right">
            <Box
              sx={{
                width: "100%",
                height: { xs: "400px", md: "700px" },
                borderRadius: "24px",
                backgroundImage: `url("${data.image}")`,
                backgroundSize: "contain",
                backgroundPosition: "center",
                boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
              }}
            />
          </Grid>

          {/* Right - Content */}
          <Grid item xs={12} md={7} data-aos="fade-left">
            <Typography
              variant="overline"
              sx={{
                color: "#fab700",
                fontWeight: 800,
                fontSize: "1rem",
                letterSpacing: "2px",
              }}
            >
              OUR STORY
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                mt: 1,
                mb: 4,
                fontFamily: '"Outfit", sans-serif',
                lineHeight: 1.2,
              }}
            >
              {data.heading}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                mb: 3,
                fontSize: "1.1rem",
                lineHeight: 1.8,
              }}
            >
              {data.content}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#1a1a1a",
                fontWeight: 600,
                mb: 6,
                fontSize: "1.2rem",
                lineHeight: 1.8,
                borderLeft: "4px solid #fab700",
                pl: 3,
              }}
            >
              {data.mission}
            </Typography>

            {/* Timeline */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 4,
              }}
            >
              {data.milestones?.map((milestone, idx) => (
                <Box key={idx} data-aos="fade-up" data-aos-delay={idx * 150}>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 900, color: "#fab700", mb: 1 }}
                  >
                    {milestone.year}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {milestone.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {milestone.desc}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default OurStory;
