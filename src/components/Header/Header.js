import React, { useState, useEffect } from "react";
import {
  Box,
  MenuItem,
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  Container,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import createCache from "@emotion/cache";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { KeyboardArrowUp } from "@mui/icons-material";
import HomeIcon from "@mui/icons-material/Home";
import { useSelector } from "react-redux";
import cartImage from "../../../public/images/cart.png";
import {
  selectCartItems,
  removeFromCart,
} from "../../../redux/slice/cartSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
// import {  } from '@/redux/slide/cartSlice';
import DeleteIcon from "@mui/icons-material/Delete";

const cache = createCache({
  key: "css",
  prepend: true,
});
export default function Header({ data: headerData }) {
  const cartItems = useSelector(selectCartItems); // Access the cart items
  const itemCount = cartItems?.reduce(
    (total, item) => total + item?.quantity,
    0
  );

  const dispatch = useDispatch();

  // /**** menu open/close function mobile *****/
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [fixedHeader, setFixedHeader] = useState(false);
  const [loading, setLoadingStatus] = useState(true);
  const [openCart, setOpencart] = useState(true);
  const [expand, setExpand] = useState(false);
  const [count, setCount] = useState("");
  const [mobileDropdownCount, setMobileDropdownCount] = useState("");
  const [dropdownexpand, setDropdownExpand] = useState("");
  const roueter = useRouter();
  const handleOpenCart = () => {
    setOpencart(prev => !prev);
  };
  useEffect(() => {
    setOpencart(false);
  }, [roueter.query.slug]);
  const handleCloseCart = () => {
    setOpencart(false);
  };
  useEffect(() => {
    setLoadingStatus(false);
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
  const logo = "/logo.png";

  const buttonOpenInNewWindow = false;

  return (
    <>
      <section
        className={`${loading ? "component-loading" : ""} ${
          fixedHeader ? "fixed-header" : ""
        }`}
      >
        {/* {data?. } */}
        <AppBar className="my-header">
          <Container maxWidth="lg">
            <Toolbar disableGutters className="my-header-inner">
              {/*  logo section starts */}
              <Link
                className="header-logo-link"
                href={`${logoUrl}`}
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
                    style={{
                      width: "35%",
                      height: "auto",
                    }}
                  />
                )}
              </Link>
              {/* mobile menu start */}
              <Box className="mobile-menu-btn">
                {!anchorElNav ? (
                  <IconButton
                    size="large"
                    aria-label="Menu Icon"
                    onClick={handleOpenNavMenu}
                  >
                    <MenuIcon
                      sx={{
                        fontSize: "3.5rem",
                      }}
                    />
                  </IconButton>
                ) : (
                  <IconButton
                    size="large"
                    aria-label="Menu Icon"
                    onClick={handleOpenNavMenu}
                  >
                    <CloseIcon
                      sx={{
                        fontSize: "3.5rem",
                      }}
                    />
                  </IconButton>
                )}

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
                      {headerData &&
                        headerData.map((page, index) => {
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
                      {headerData?.[4]?.button && (
                        <Box
                          className="my-header-right "
                          sx={{ flexGrow: 0, lg: "flex", md: "none" }}
                        >
                          {headerData[4].button.map((item, i) => {
                            return (
                              <Link
                                className="button-myyellow btn"
                                target={item.newwindow ? "_blank" : ""}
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
                                href={item?.buttonlink ? item?.buttonlink : ""}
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
              <Box
                sx={{ flexGrow: 0, display: { xs: "none", md: "flex" } }}
                className="my-header-desktopmenu"
              >
                {/* Single menu starts */}
                {headerData &&
                  headerData.map((page, index) => {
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
              {/* {data?.data[4]?.button && (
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
              )} */}{" "}
              <Box>
                <Box
                  className="my-header-right"
                  sx={{ width: "100%", flexGrow: 0 }}
                >
                  {headerData?.[4]?.button && (
                    <Box
                      className="my-header-right "
                      sx={{ flexGrow: 0, lg: "flex", md: "none" }}
                    >
                      {headerData[4].button.map((item, i) => {
                        return (
                          <Link
                            className="button-myyellow btn"
                            target={item.newwindow ? "_blank" : ""}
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
                            href={item?.buttonlink ? item?.buttonlink : ""}
                            aria-label={item?.buttonName}
                          >
                            {item?.buttonName}
                          </Link>
                        );
                      })}
                    </Box>
                  )}
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, mr: 3, alignItems: 'center', display: { xs: "none", md: "flex" } }}>
                <Link href="/login" style={{ color: "#000", textDecoration: "none", fontWeight: 600, fontSize: "16px" }}>Login</Link>
              </Box>
              <Box className="cart-data" onClick={handleOpenCart}>
                <span> {itemCount}</span>
              </Box>
              {openCart && (
                <Box className="cart-data-popup">
                  <Box className="cart-data-popup-inner">
                    <Box className="cart-header">
                      <Typography variant="h5" className="heading">
                        Added to basket
                      </Typography>
                      <FontAwesomeIcon
                        icon={faX}
                        className="close-icon"
                        onClick={handleCloseCart}
                      />
                    </Box>
                    <Box className="cart-details">
                      {cartItems?.length > 0 ? (
                        <>
                          {cartItems?.map((item, index) => {
                            return (
                              <Box className="cart-item" key={index}>
                                <Image
                                  src={item?.featuredImage}
                                  alt={item?.title}
                                  width={100}
                                  height={100}
                                />

                                <Box className="cart-item-details">
                                  <Link href={`/product/${item?.slug}`}>
                                    <Typography variant="h6" className="title">
                                      {item?.title}
                                    </Typography>
                                  </Link>
                                  {item?.quantity && (
                                    <Typography variant="h6" className="price">
                                      Quantity: {item?.quantity}
                                    </Typography>
                                  )}
                                  <Typography variant="body1" className="price">
                                    ₹{item?.price} <span>EXC. Taxes</span>
                                  </Typography>

                                  <DeleteIcon
                                    onClick={() =>
                                      dispatch(
                                        removeFromCart({ title: item.title })
                                      )
                                    }
                                    style={{
                                      cursor: "pointer",
                                      color: "red",
                                      marginLeft: "auto",
                                    }}
                                  />
                                </Box>
                              </Box>
                            );
                          })}

                          <Box className="cart-button">
                            <Link
                              href="/contact"
                              className="button-myyellow btn"
                              onClick={handleCloseCart}
                            >
                              Send Enquiry
                            </Link>
                            <Link
                              href="/checkout"
                              className="button-myyellow btn"
                              onClick={handleCloseCart}
                            >
                              Checkout
                            </Link>
                          </Box>
                        </>
                      ) : (
                        <Typography variant="h6" className="empty-cart">
                          Your cart is empty
                        </Typography>
                      )}
                    </Box>
                  </Box>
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
