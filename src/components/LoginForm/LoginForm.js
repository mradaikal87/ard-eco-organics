import { Button, Container, Typography, Box, TextField, Alert, Divider, InputAdornment, IconButton } from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";
import GoogleIcon from "@mui/icons-material/Google";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const router = useRouter();

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await res.json();
      if (res.ok) {
        setSuccess("Password reset email sent! Check your inbox.");
      } else {
        setError(result.message || "Error sending reset email");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (!res.error) {
        const { callbackUrl } = router.query;
        router.push(callbackUrl || "/profile");
      } else {
        setError(res.error);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isForgot) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>Forgot Password</Typography>
        </Box>
        <form onSubmit={handleForgotSubmit}>
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 3 }}
            required
          />
          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}
          
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{ py: 1.5, mb: 2 }}
          >
            {loading ? "Sending..." : "Send Reset Email"}
          </Button>
          <Typography variant="body2" align="center">
            Remembered your password?{" "}
            <span 
              style={{ color: "#1976d2", cursor: "pointer", fontWeight: "bold" }}
              onClick={() => { setIsForgot(false); setError(""); setSuccess(""); }}
            >
              Log In
            </span>
          </Typography>
        </form>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>Welcome Back</Typography>
        <Typography variant="body2" color="text.secondary">Log in to your account</Typography>
      </Box>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 3 }}
          required
        />
        <TextField
          fullWidth
          label="Password"
          variant="outlined"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mb: 1 }}
          required
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <Typography 
            variant="body2" 
            style={{ color: "#1976d2", cursor: "pointer", fontWeight: "bold" }}
            onClick={() => { setIsForgot(true); setError(""); setSuccess(""); }}
          >
            Forgot Password?
          </Typography>
        </Box>
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        
        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={loading}
          sx={{ py: 1.5, mb: 3, fontWeight: "bold", fontSize: "1rem" }}
        >
          {loading ? "Signing in..." : "Log In"}
        </Button>

        <Divider sx={{ mb: 3 }}>OR</Divider>

        <Button
          variant="outlined"
          fullWidth
          startIcon={<GoogleIcon />}
          onClick={() => signIn("google", { callbackUrl: router.query.callbackUrl || "/" })}
          sx={{ py: 1.5, mb: 3, fontWeight: "bold", fontSize: "1rem", color: "#444", borderColor: "#ccc", '&:hover': { borderColor: "#888", backgroundColor: "#f9f9f9" } }}
        >
          Sign in with Google
        </Button>

        <Typography variant="body2" align="center">
          Don't have an account?{" "}
          <span 
            style={{ color: "#1976d2", cursor: "pointer", fontWeight: "bold" }}
            onClick={() => router.push("/signup")}
          >
            Sign Up
          </span>
        </Typography>
      </form>
    </Container>
  );
}
