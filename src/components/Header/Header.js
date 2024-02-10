import React, { useState, useEffect } from "react";
import {
  Box,
  MenuItem,
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  Container,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import createCache from "@emotion/cache";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { KeyboardArrowUp } from "@mui/icons-material";
import HomeIcon from "@mui/icons-material/Home";

const cache = createCache({
  key: "css",
  prepend: true,
});
export default function Layout(data, ...props) {
  // /**** menu open/close function mobile *****/
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [fixedHeader, setFixedHeader] = useState(false);
  const [loading, setLoadingStatus] = useState(true);
  const [expand, setExpand] = useState(false);
  const [count, setCount] = useState("");
  const [mobileDropdownCount, setMobileDropdownCount] = useState("");
  const [dropdownexpand, setDropdownExpand] = useState("");
  const [expan, setExpan] = useState([]);
  useEffect(() => {
    setLoadingStatus(false);
    if (data) {
      setExpan(data);
    }
  }, []);

  const handleOpenNavMenu = event => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleExpand = num => {
    setDropdownExpand("");
    setMobileDropdownCount(num);
  };

  const handleClose = num => {
    setDropdownExpand(true);
    setMobileDropdownCount(num);
  };

  const handleMouseEnter = num => {
    setExpand(true);
    setCount(num);
  };

  const handleMouseLeave = num => {
    setExpand(false);
    setCount(num);
  };

  const logoUrl = "/";
  const logoAltText = "lotbuy Logo";
  const logo = "./images/logo-png.png/";
  // const buttonBgColor = data?.fields?.button?.fields?.buttonBackgroundColor;

  const buttonOpenInNewWindow = false;
  // const menu = data?.fields?.menus;
  // console.log(data?.fields?.menus);

  // const menuStatic = [
  //   {
  //     menuLink: "/features/",
  //     menuTitle: "Features",
  //     menu: [
  //       {
  //         menu: "DDS",
  //         menuLink: "/features/delayed-delivery-service",
  //       },
  //       {
  //         menu: "myLockbox",
  //         menuLink: "/features/mylockbox",
  //       },
  //       {
  //         menu: "myJournal",
  //         menuLink: "/features/myjournal",
  //       },
  //       {
  //         menu: "Timecapsule",
  //         menuLink: "/features/time-capsule",
  //       },
  //       {
  //         menu: "Digital Estate Management",
  //         menuLink: "/features/digital-estate-management",
  //       },
  //       {
  //         menu: "Digital Asset Inheritance",
  //         menuLink: "/features/digital-asset-inheritance",
  //       },
  //     ],
  //   },
  //   {
  //     menu: "Ecosystem",
  //     menuLink: "/ecosystem/",
  //   },
  //   {
  //     menu: "Pre-registration",
  //     menuLink: "/registration/",
  //   },
  //   {
  //     menu: "Whitepaper",
  //     menuLink: "/whitepaper",
  //   },
  //   {
  //     menuTitle: "Hub",
  //     menu: [
  //       {
  //         menu: "FAQ",
  //         menuLink: "/faq",
  //       },
  //       {
  //         menu: "Blog",
  //         menuLink: "/blog",
  //       },
  //     ],
  //   },
  // ];
  console.log();
  return (
    <>
      <section
        className={`${loading ? "component-loading" : ""} ${
          fixedHeader ? "fixed-header" : ""
        }`}
      >
        {/* {data?. } */}
        <AppBar className="my-header">
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              {/*  logo section starts */}
              <Link
                className="header-logo-link"
                href={`${logoUrl}`}
                style={{
                  flexGrow: 1,
                  marginRight: 2,
                  display: "flex",
                  fontFamily: "monospace",
                  fontWeight: 700,
                  letterSpacing: ".3rem",
                  color: "inherit",
                  textDecoration: "none",
                }}
                aria-label="Logo"
              >
                {logoUrl && (
                  <Image
                    title={logoAltText}
                    className={"logo"}
                    width={142}
                    height={55}
                    alt={logoAltText}
                    // src={logoUrl.src}
                    src={logo}
                  />
                )}
              </Link>
              {/* logo section end */}
              {/* mobile menu starts */}
              {/* flexGrow: 1 */}
              <Box sx={{ display: { xs: "flex", lg: "none" } }}>
                <IconButton
                  size="large"
                  aria-label="Menu Icon"
                  onClick={handleOpenNavMenu}
                  color="inherit"
                >
                  <MenuIcon
                    sx={{
                      fontSize: "3.5rem",
                    }}
                  />
                </IconButton>

                <Menu
                  className="my-mobile-tab-view"
                  id="menu-appbar"
                  anchorEl={anchorElNav}
                  open={Boolean(anchorElNav)}
                  onClose={handleCloseNavMenu}
                  sx={{
                    display: { xs: "block", lg: "none", top: 0 },
                    minWidth: 0,
                  }}
                  // disableScrollLock
                >
                  <MenuItem disableRipple>
                    <Box component="div" sx={{ width: "100%" }}>
                      {data &&
                        expan?.data?.map((page, index) => {
                          return (
                            <Fragment key={index}>
                              {Array.isArray(page?.menu) ? (
                                <div className="dropdown-menu-wrapper">
                                  <Link
                                    className="my-main-menu dropdown-menu-title"
                                    href={page?.menuLink ? page?.menuLink : "#"}
                                    aria-label={page?.menuTitle}
                                    onClick={handleCloseNavMenu}
                                  >
                                    {page?.menuTitle}
                                  </Link>
                                  <span className="arrow-button">
                                    {mobileDropdownCount === index &&
                                    dropdownexpand === true ? (
                                      <KeyboardArrowUp
                                        onClick={() => handleExpand(index)}
                                      />
                                    ) : (
                                      <KeyboardArrowDownIcon
                                        onClick={() => handleClose(index)}
                                      />
                                    )}
                                  </span>
                                  {mobileDropdownCount === index &&
                                    dropdownexpand == true && (
                                      <ul className="dropdown-menu-list">
                                        {page?.menu?.map((page, index) => {
                                          return (
                                            <li key={index}>
                                              {page?.menu && (
                                                <Link
                                                  id={`basic-button-${index}`}
                                                  className="my-main-menu"
                                                  href={page?.menuLink}
                                                  aria-label={page?.menu}
                                                  onClick={() => {
                                                    setDropdownExpand(false);
                                                    setAnchorElNav(null);
                                                  }}
                                                >
                                                  {page?.menu}
                                                </Link>
                                              )}
                                            </li>
                                          );
                                        })}
                                      </ul>
                                    )}
                                </div>
                              ) : (
                                <>
                                  <Link
                                    id={`basic-button-${index}`}
                                    className="my-main-menu"
                                    href={page?.menuLink ? page?.menuLink : "#"}
                                    aria-label={page?.menu}
                                    rel="noreferrer"
                                    style={{
                                      my: 2,
                                      color: "#000",
                                      display: "block",
                                      textTransform: "none",
                                    }}
                                    onClick={handleCloseNavMenu}
                                  >
                                    {page?.menu}
                                  </Link>
                                </>
                              )}
                            </Fragment>
                          );
                        })}
                    </Box>
                  </MenuItem>
                  <MenuItem>
                    <Box
                      className="my-header-right"
                      sx={{ width: "100%", flexGrow: 0 }}
                    >
                      {data?.data[4]?.button && (
                        <Box
                          className="my-header-right "
                          sx={{ flexGrow: 0, lg: "flex", md: "none" }}
                        >
                          {data?.data[4]?.button?.map((item, i) => {
                            return (
                              <Link
                                className="button-myyellow btn"
                                target="_blank"
                                key={i}
                                rel="noreferrer"
                                style={{
                                  backgroundColor: item?.buttonBgColor
                                    ? item?.buttonBgColor
                                    : "",
                                  color: item?.buttonTextColor
                                    ? item?.buttonTextColor
                                    : "",
                                }}
                                href={item?.buttonLink ? item?.buttonLink : ""}
                                aria-label={item?.buttonName}
                              >
                                {item?.buttonName}
                              </Link>
                            );
                          })}
                        </Box>
                      )}
                    </Box>
                  </MenuItem>
                </Menu>
              </Box>
              {/* mobile menu ends */}

              {/* desktop menu starts */}
              <Box sx={{ flexGrow: 0, display: { xs: "none", lg: "flex" } }}>
                {/* Single menu starts */}
                {data &&
                  expan?.data?.map((page, index) => {
                    return (
                      <Fragment key={index}>
                        {page?.menu && (
                          <>
                            {page?.linkOpenInNewWindow == true ? (
                              <Link
                                id={`basic-button-${index}`}
                                className="my-main-menu"
                                href={page?.menuLink}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={page?.menu}
                              >
                                {page?.menu}
                              </Link>
                            ) : (
                              <>
                                {Array.isArray(page?.menu) ? (
                                  <>
                                    <ul className="dropdown-menu-wrapper">
                                      <li
                                        className="dropdown-menu-title"
                                        onMouseEnter={() =>
                                          handleMouseEnter(index)
                                        }
                                        onMouseLeave={() =>
                                          handleMouseLeave(index)
                                        }
                                      >
                                        <Link
                                          className="my-main-menu"
                                          href={
                                            page?.menuLink
                                              ? page?.menuLink
                                              : "#"
                                          }
                                          aria-label={page?.menuTitle}
                                        >
                                          {page?.menuTitle}
                                          <span className="arrow-button">
                                            {count === index &&
                                            expand === true ? (
                                              <KeyboardArrowUp />
                                            ) : (
                                              <KeyboardArrowDownIcon />
                                            )}
                                          </span>
                                        </Link>
                                        {Array.isArray(page?.menu) &&
                                          page?.menu &&
                                          count === index &&
                                          expand === true && (
                                            <ul className="dropdown-menu-list">
                                              {page?.menu?.map(
                                                (page, index) => {
                                                  return (
                                                    <li key={index}>
                                                      {page?.menu && (
                                                        <Link
                                                          id={`basic-button-${index}`}
                                                          className="my-main-menu"
                                                          href={page?.menuLink}
                                                          aria-label={
                                                            page?.menu
                                                          }
                                                          onClick={
                                                            handleMouseLeave
                                                          }
                                                        >
                                                          {page?.menu}
                                                        </Link>
                                                      )}
                                                    </li>
                                                  );
                                                }
                                              )}
                                            </ul>
                                          )}
                                      </li>
                                    </ul>
                                  </>
                                ) : (
                                  <Link
                                    id={`basic-button-${index}`}
                                    className="my-main-menu"
                                    href={page?.menuLink}
                                    aria-label={page?.menu}
                                  >
                                    {page?.menu}
                                  </Link>
                                )}
                              </>
                            )}
                          </>
                        )}
                      </Fragment>
                    );
                  })}
                {/* Single menu ends */}
              </Box>
              {data?.data[4]?.button && (
                <Box
                  className="my-header-right desktop-button"
                  sx={{ flexGrow: 0, lg: "flex", md: "none" }}
                >
                  {data?.data[4]?.button?.map((item, i) => {
                    return (
                      <Link
                        className="button-myyellow btn"
                        target="_blank"
                        key={i}
                        rel="noreferrer"
                        style={{
                          backgroundColor: item?.buttonBgColor
                            ? item?.buttonBgColor
                            : "",
                          color: item?.buttonTextColor
                            ? item?.buttonTextColor
                            : "",
                        }}
                        href={item?.buttonLink ? item?.buttonLink : ""}
                        aria-label={item?.buttonName}
                      >
                        {item?.buttonName}
                      </Link>
                    );
                  })}
                </Box>
              )}

              {/* desktop menu ends */}
            </Toolbar>
          </Container>
        </AppBar>
      </section>
    </>
  );
}
