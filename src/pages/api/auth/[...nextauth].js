// pages/api/auth/[...nextauth].js
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import connectToDatabase from "../../../../lib/mongodb";
import User from "../../../../models/user";
import sanitizeHtml from "sanitize-html";

export default NextAuth({
  secret: process.env.NEXTAUTH_SECRET || "fallback_secret_key_for_testing_purposes_ard_eco",
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        // Sanitize incoming credentials
        const email = sanitizeHtml(credentials.email || "", { allowedTags: [], allowedAttributes: {} }).trim().toLowerCase();
        const password = sanitizeHtml(credentials.password || "", { allowedTags: [], allowedAttributes: {} });

        if (!email || !password) {
          throw new Error("Missing email or password");
        }

        await connectToDatabase();
        const user = await User.findOne({ email });

        if (!user) {
          throw new Error("No user found with this email");
        }
        
        // In a real app, you'd securely compare passwords using bcrypt.
        if (user.password !== credentials.password) {
          throw new Error("Incorrect password");
        }

        return { id: user._id, name: user.name, email: user.email };
      }
    })
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account.provider === "google") {
        await connectToDatabase();
        let existingUser = await User.findOne({ email: user.email });
        
        if (!existingUser) {
          // Create new verified user from Google
          existingUser = new User({
            name: user.name,
            email: user.email,
            isVerified: true,
          });
          await existingUser.save();
        }
      }
      return true;
    }
  }
});
