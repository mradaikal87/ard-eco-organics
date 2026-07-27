import fs from 'fs';
import path from 'path';
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import connectToDatabase from "../../../../lib/mongodb";
import User from "../../../../models/user";

function stripHtml(str) {
  return str.replace(/<[^>]*>/g, '').trim();
}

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
      const email = stripHtml(credentials.email || "").replace(/[&<>"'\s]/g, '').toLowerCase();
      const password = stripHtml(credentials.password || "");
      if (!email || !password) throw new Error("Missing email or password");
      
      try {
        await connectToDatabase();
        const user = await User.findOne({ email });
        
        if (user && user.password === password) {
          return { id: user._id.toString(), name: user.name, email: user.email };
        }
      } catch (dbError) {
        console.error("MongoDB error in authorize:", dbError);
      }

      // Fallback to CSV
      const csvPath = path.join(process.cwd(), 'data', 'customer.csv');
      if (fs.existsSync(csvPath)) {
        const fileData = fs.readFileSync(csvPath, 'utf8');
        const lines = fileData.split('\n');
        for (let i = 1; i < lines.length; i++) {
          if (lines[i].trim() === '') continue;
          const [name, userEmail, userPassword] = lines[i].split(',');
          if (userEmail === email && userPassword === password) {
            return { id: email, name, email };
          }
        }
      }

      throw new Error("Incorrect password");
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
