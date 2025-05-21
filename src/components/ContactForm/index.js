// pages/contact.js
import React from "react";
import {
  TextField,
  Button,
  Box,
  Grid,
  Typography,
  Container,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import SignupForm from "../SignupForm/SignupForm";
import LoginForm from "../LoginForm/LoginForm";
import { useSelector } from "react-redux";
import { selectCartItems } from "../../../redux/slice/cartSlice";
import Link from "next/link";
import Image from "next/image";

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  enquiry: Yup.string().required("Enquiry is required"),
});

export default function ContactForm(props) {
  const cartItems = useSelector(selectCartItems); // Access the cart items

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      enquiry: "",
      OrderProduct: [], // Include cart items in the initial values"",
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await fetch("/api/sendEmail", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // body: JSON.stringify(values),
          body: JSON.stringify({
            ...values,
            OrderProduct: cartItems.length > 0 ? cartItems : [],
          }), // Include cartItems
        });

        const result = await response.json();

        if (result.success) {
          alert("Email sent successfully!");
          resetForm();
        } else {
          alert("Failed to send email. Please try again.");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("An error occurred. Please try again later.");
      }
    },
  });

  return (
    <Box
      className={`contact-form ${props?.class || ""}`}
      component={"section"}
      sx={{
        backgroundImage: `url(${
          props?.data?.backgroundImage ? props?.data?.backgroundImage : ""
        })`,
      }}
    >
      <Container>
        <Box className="contact-form-content">
          <Typography
            variant="h4"
            className="title"
            gutterBottom
            sx={{ textAlign: "center" }}
          >
            {props?.data?.title || ""}
          </Typography>
          <Box className="contact-form-form">
            {props?.data?.formType === "contact" && (
              <form onSubmit={formik.handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="firstName"
                      name="firstName"
                      label="First Name"
                      value={formik.values.firstName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.firstName &&
                        Boolean(formik.errors.firstName)
                      }
                      helperText={
                        formik.touched.firstName && formik.errors.firstName
                      }
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="lastName"
                      name="lastName"
                      label="Last Name"
                      value={formik.values.lastName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.lastName &&
                        Boolean(formik.errors.lastName)
                      }
                      helperText={
                        formik.touched.lastName && formik.errors.lastName
                      }
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      id="email"
                      name="email"
                      label="Email"
                      type="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.email && Boolean(formik.errors.email)
                      }
                      helperText={formik.touched.email && formik.errors.email}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      id="phone"
                      name="phone"
                      label="Phone Number"
                      type="tel"
                      value={formik.values.phone}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.phone && Boolean(formik.errors.phone)
                      }
                      helperText={formik.touched.phone && formik.errors.phone}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    {cartItems?.length > 0 ? (
                      <>
                        {cartItems?.map((item, index) => {
                          return (
                            <Box className="product-item" key={index}>
                              <Image
                                src={item?.featuredImage}
                                alt={item?.title}
                                width={100}
                                height={100}
                              />

                              <Box className="product-details">
                                {/* <Link href={`/product/${item?.slug}`}> */}
                                <Typography
                                  variant="h6"
                                  className="product-title"
                                >
                                  {item?.title}
                                </Typography>
                                {/* </Link> */}
                                {item?.quantity && (
                                  <Typography
                                    variant="h6"
                                    className="product-price"
                                  >
                                    Quantity: {item?.quantity}
                                  </Typography>
                                )}
                                <Typography
                                  variant="body1"
                                  className="product-price"
                                >
                                  ₹{item?.price} <span>EXC. Taxes</span>
                                </Typography>
                              </Box>
                            </Box>
                          );
                        })}
                      </>
                    ) : (
                      ""
                    )}
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      id="enquiry"
                      name="enquiry"
                      label="Your Message"
                      multiline
                      rows={4}
                      value={formik.values.enquiry}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.enquiry && Boolean(formik.errors.enquiry)
                      }
                      helperText={
                        formik.touched.enquiry && formik.errors.enquiry
                      }
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      className="btn"
                      color="primary"
                      variant="contained"
                      type="submit"
                      fullWidth
                    >
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </form>
            )}
            {props?.data?.formType === "signup" && <SignupForm />}
            {props?.data?.formType === "Login" && <LoginForm />}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
