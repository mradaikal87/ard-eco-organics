import { signIn } from "next-auth/react";
import { Button, Container, Typography, Box, TextField } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [step, setStep] = useState(1); // Track steps (1 = Email input, 2 = Password input)

  const handleEmailChange = e => {
    setEmail(e.target.value);
    setError(""); // Clear any previous error
  };

  const validateEmail = email => {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  };

  const handleSubmitEmail = async e => {
    e.preventDefault();

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      // const response = await signIn("google", { redirect: false, email });

      if (response.error) {
        setError(
          "Email not associated with a Google account. Please try again."
        );
      } else {
        // Email exists in Google, proceed to password step
        setStep(2);
      }
    } catch (err) {
      console.error("Error during sign-in", err);
      setError(
        "Email not associated with a Google account. Please create an account."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitPassword = async e => {
    e.preventDefault();
    // Handle the logic for password verification here,
    // e.g., make an API call to verify the password (if required).
    alert("Password submitted successfully!");
  };

  return (
    <Container maxWidth="sm">
      {/* Email Step */}
      {step === 1 && (
        <>
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            value={email}
            onChange={handleEmailChange}
            sx={{ mt: 4 }}
            error={!!error} // Display error state
            helperText={error} // Show error message
          />
          {error ? (
            <Button
              variant="contained"
              startIcon={<GoogleIcon />}
              onClick={() => signIn("google", { callbackUrl: "/" })}
              sx={{ mt: 4 }}
            >
              Sign in with Google
            </Button>
          ) : (
            <Button
              variant="contained"
              startIcon={<GoogleIcon />}
              onClick={handleSubmitEmail}
              sx={{ mt: 4 }}
              disabled={loading}
            >
              {loading ? "Signing in..." : "Submit Email"}
            </Button>
          )}
        </>
      )}

      {/* Password Step */}
      {step === 2 && (
        <>
          <TextField
            fullWidth
            label="Password"
            variant="outlined"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            sx={{ mt: 4 }}
          />
          <Button
            variant="contained"
            onClick={handleSubmitPassword}
            sx={{ mt: 4 }}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Submit Password"}
          </Button>
        </>
      )}
    </Container>
  );
}
