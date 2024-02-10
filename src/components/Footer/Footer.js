import React, { useEffect, useState } from "react";
import { Box, Grid, MenuItem, Typography } from "@mui/material";
import { Container } from "@mui/system";
import Link from "next/link";
import FooterMenuReference from "./FooterMenuReference";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faTwitter,
  faDiscord,
  faYoutube,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { KeyboardArrowUp } from "@mui/icons-material";

export default function Footer(props) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [expand, setExpand] = useState("");
  const [data, setData] = useState("");
  const open = Boolean(anchorEl);
  const handleClose = () => {
    setAnchorEl(null);
  };

  const closeExpand = () => {
    setExpand();
  };

  useEffect(() => {
    if (props?.data) {
      setData(props?.data);
    }
  });

  return (
    <Box
      component="section"
      className={`footer-section ${
        data?.footerStyle === "Light" ? "light-text" : "dark-text"
      }`}
      // style={{
      //   backgroundImage: `url(${data?.footerBackgroundImageurl})`,
      // }}
    >
      <Container fixed maxWidth="xl" className="content-wrap">
        <Grid container>
          {data?.footerMenus?.map((footerColumnData, index) => {
            return (
              <>
                {/* Desktop menu starts */}

                <Grid
                  item
                  key={index}
                  className="menu-column"
                  sx={{ display: { sm: "block", xs: "none" } }}
                  xs={12}
                  md
                >
                  {footerColumnData?.footerMenuTitle && (
                    <Typography
                      variant="h5"
                      className="footer-menu-title font-h5"
                    >
                      {footerColumnData?.footerMenuTitle}
                    </Typography>
                  )}
                  {footerColumnData?.menus && (
                    <ul>
                      {footerColumnData?.menus?.map(
                        (footerMenuData, menuCount) => {
                          return (
                            <FooterMenuReference
                              data={footerMenuData}
                              key={menuCount}
                            />
                          );
                        }
                      )}
                    </ul>
                  )}
                </Grid>

                {/* Desktop menu ends */}

                {/* Mobile menu starts */}

                <Grid
                  item
                  key={index}
                  className="menu-column mobile-screen-menu"
                  sx={{ display: { sm: "none", xs: "block" } }}
                  xs={12}
                  md
                >
                  {footerColumnData?.footerMenuTitle && (
                    <Box
                      className="footer-menu-title "
                      aria-controls={open ? "demo-customized-menu" : ""}
                      aria-haspopup="true"
                      aria-expanded={open ? "true" : ""}
                      disableElevation
                      onClick={event => {
                        setAnchorEl(event.currentTarget);
                        expand === index ? setExpand() : setExpand(index);
                      }}
                    >
                      <Typography
                        variant="h5"
                        className=" font-h5"
                        sx={{
                          width: "30%",
                        }}
                      >
                        {footerColumnData?.footerMenuTitle}{" "}
                      </Typography>

                      <span className="arrow-button">
                        {expand === index ? (
                          <KeyboardArrowUp />
                        ) : (
                          <KeyboardArrowDownIcon />
                        )}
                      </span>
                    </Box>
                  )}
                  {expand === index && (
                    <ul anchorEl={anchorEl} open={open} onClose={handleClose}>
                      {footerColumnData?.menus?.map(
                        (footerMenuData, menuCount) => {
                          return (
                            <>
                              <FooterMenuReference
                                data={footerMenuData}
                                key={menuCount}
                                Close={closeExpand}
                              />
                            </>
                          );
                        }
                      )}
                    </ul>
                  )}
                </Grid>

                {/* Mobile menu ends */}
              </>
            );
          })}
          <Grid item className="menu-column social-icons" xs={12} lg={1}>
            <ul>
              {data?.instagramLink && (
                <li className="instagram">
                  <Link
                    href={data?.instagramLink}
                    aria-label="Instagram"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faInstagram} />
                  </Link>
                </li>
              )}
              {data?.twitterLink && (
                <li className="twitter">
                  <Link
                    href={data?.twitterLink}
                    aria-label="Twitter"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faTwitter} />
                  </Link>
                </li>
              )}
              {data?.discordLink && (
                <li className="discord">
                  <Link
                    href={data?.discordLink}
                    aria-label="Discord"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faDiscord} />
                  </Link>
                </li>
              )}
              {data?.youtubeLink && (
                <li className="youtube">
                  <Link
                    href={data?.youtubeLink}
                    aria-label="Youtube"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faYoutube} />
                  </Link>
                </li>
              )}
              {data?.telegramLink && (
                <li className="telegram">
                  <Link
                    href={data?.telegramLink}
                    aria-label="Telegram"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faTelegram} />
                  </Link>
                </li>
              )}
            </ul>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
