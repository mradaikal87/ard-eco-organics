import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import connectToDatabase from "../../../../lib/mongodb";
import User from "../../../../models/user";

const handler = NextAuth({
  secret: process.env.NEXTAUTH_SECRET || "fallback_secret_key_for_testing_purposes_ard_eco",
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }
        await connectToDatabase();
        const user = await User.findOne({ email: credentials.email });
        if (!user) throw new Error("No user found with this email");
        if (user.password !== credentials.password) throw new Error("Incorrect password");
        return { id: user._id, name: user.name, email: user.email };
      }
    })
  ],
  pages: { signIn: "/login" }
});

export default handler;
