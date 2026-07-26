// pages/page/login.js
import { signIn } from "next-auth/react";
import { Button, Container, Typography, Box } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

export default function GoogleLogin() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <Typography variant="h4">Login with Google</Typography>
        <Button
          variant="contained"
          startIcon={<GoogleIcon />}
          onClick={() => signIn("google", { callbackUrl: "/profile" })}
          sx={{ mt: 4 }}
        >
          Sign in with Google
        </Button>
      </Box>
    </Container>
  );
}
