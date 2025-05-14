import {
  TextField,
  Button,
  Grid,
  Box,
  MenuItem,
  InputLabel,
  Select,
  FormControl,
  Alert,
} from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/router"; // Add this import to use Next.js routing

export default function SignupForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
    dateOfBirth: "",
    profilePicture: "",
    phoneNumber: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    latitude: "",
    longitude: "",
  });

  const [errorMessage, setErrorMessage] = useState(""); // To hold error messages
  const router = useRouter(); // Hook for routing

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      email: form.email,
      gender: form.gender,
      dateOfBirth: form.dateOfBirth,
      profilePicture: form.profilePicture,
      phoneNumber: form.phoneNumber,
      address1: form.address1,
      address2: form.address2,
      city: form.city,
      state: form.state,
      zipCode: form.zipCode,
      country: form.country,
      latitude: form.latitude || null,
      longitude: form.longitude || null,
    };

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        alert("User signed up successfully!");
        setForm({
          name: "",
          email: "",
          gender: "",
          dateOfBirth: "",
          profilePicture: "",
          phoneNumber: "",
          address1: "",
          address2: "",
          city: "",
          state: "",
          zipCode: "",
          country: "",
          latitude: "",
          longitude: "",
        });
      } else if (result.error === "Email already exists. Please use another.") {
        setErrorMessage("Email ID already exists. Please go to login.");
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <Box sx={{ padding: "2rem" }}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel id="gender-label">Gender</InputLabel>
              <Select
                labelId="gender-label"
                name="gender"
                value={form.gender}
                label="Gender"
                onChange={handleChange}
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              name="dateOfBirth"
              label="Date of Birth"
              type="date"
              value={form.dateOfBirth}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Profile Picture URL"
              name="profilePicture"
              value={form.profilePicture}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Phone Number"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Address Line 1"
              name="address1"
              value={form.address1}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Address Line 2"
              name="address2"
              value={form.address2}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="City"
              name="city"
              value={form.city}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="State"
              name="state"
              value={form.state}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Zip Code"
              name="zipCode"
              value={form.zipCode}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Country"
              name="country"
              value={form.country}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid item xs={6} sm={3}>
            <TextField
              fullWidth
              label="Latitude"
              name="latitude"
              type="number"
              value={form.latitude}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={6} sm={3}>
            <TextField
              fullWidth
              label="Longitude"
              name="longitude"
              type="number"
              value={form.longitude}
              onChange={handleChange}
            />
          </Grid>
        </Grid>

        {errorMessage && (
          <Alert severity="warning" sx={{ marginTop: "1rem" }}>
            {errorMessage} <Button color="primary" onClick={() => router.push("/login")}>Go to Login</Button>
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          sx={{ marginTop: "1rem", padding: "0.7rem 1.5rem" }}
        >
          Sign Up
        </Button>
      </form>
    </Box>
  );
}
