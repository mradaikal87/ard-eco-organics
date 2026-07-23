import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import connectToDatabase from "../../../../lib/mongodb";
import User from "../../../../models/user";
import sanitizeHtml from "sanitize-html";

const providers = [];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

providers.push(
  CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      const email = sanitizeHtml(credentials.email || "", { allowedTags: [], allowedAttributes: {} }).trim().toLowerCase();
      const password = sanitizeHtml(credentials.password || "", { allowedTags: [], allowedAttributes: {} });
      if (!email || !password) throw new Error("Missing email or password");
      await connectToDatabase();
      const user = await User.findOne({ email });
      if (!user) throw new Error("No user found with this email");
      if (user.password !== password) throw new Error("Incorrect password");
      return { id: user._id.toString(), name: user.name, email: user.email };
    },
  })
);

export default NextAuth({
  secret: process.env.NEXTAUTH_SECRET || "fallback_secret_key_for_testing_purposes_ard_eco",
  providers,
  pages: { signIn: "/login" },
  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "google") {
        await connectToDatabase();
        const existingUser = await User.findOne({ email: user.email });
        if (!existingUser) {
          await new User({ name: user.name, email: user.email, isVerified: true }).save();
        }
      }
      return true;
    },
  },
});
