import React from "react";
import Link from "next/link";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faTwitter,
  faLinkedinIn,
  faFacebookF,
  faPinterestP,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/router";
import { Box, Container, Typography } from "@mui/material";

export default function ThemeSocialShare(props) {
  const { asPath } = useRouter();
  let location = `https://myjeenie.com${asPath}`;
  return (
    <>
      <Box component="section" className="theme-social-share-section">
        <Container>
          <Box component="div" className="share-section">
            <Typography component="h3" className="font-h4">
              Share with your Colleagues and Peers!
            </Typography>
            <Box component="div" className="theme-social-share-buttons">
              {/* Share Email */}
              <Link
                href={`mailto:?subject=myjeenie social share&body=Check out this site ${location}`}
                aria-label="Email"
                target="_blank"
              >
                <FontAwesomeIcon icon={faEnvelope} className="social-icon" />
                <span>Email</span>
              </Link>

              {/* Share Twitter */}
              <Link
                href={`https://twitter.com/intent/tweet?text=Myjeenie Blog url=${location}`}
                aria-label="Twitter"
                target="_blank"
              >
                <FontAwesomeIcon icon={faTwitter} className="social-icon" />
                <span>Twitter</span>
              </Link>

              {/* Share LinkedIn */}
              <Link
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${location}`}
                aria-label="Share"
                target="_blank"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="social-icon" />
                <span>Share</span>
              </Link>

              {/* Share Facebook */}
              <Link
                href={`https://www.facebook.com/sharer/sharer.php?u=${location}`}
                aria-label="Facebook"
                target="_blank"
              >
                <FontAwesomeIcon icon={faFacebookF} className="social-icon" />
                <span>Facebook</span>
              </Link>

              {/* Share Pinterest */}
              {/* <Link
                href={`https://www.pinterest.com/pin/create/button/?url=${location}`}
                aria-label="Pinterest"
                target="_blank"
              >
                <FontAwesomeIcon icon={faPinterestP} className="social-icon" />
                <span>Pinterest</span>
              </Link> */}
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}
