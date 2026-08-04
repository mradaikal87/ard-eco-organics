import connectToDatabase from "../../../lib/mongodb";
import Subscriber from "../../../models/Subscriber";
import nodemailer from "nodemailer";
import { sanitize as sanitizeHtml } from "@/utils/sanitize";

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === "GET") {
    try {
      const subscribers = await Subscriber.find({}).sort({ subscribedAt: -1 });
      return res.status(200).json(subscribers);
    } catch (error) {
      console.error("Error fetching subscribers:", error);
      return res.status(500).json({ message: "Failed to fetch subscribers" });
    }
  }

  if (req.method === "POST") {
    const { email } = req.body;

    if (!email || !email.includes("@")) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    const cleanEmail = sanitizeHtml(email).toLowerCase().trim();

    try {
      const newSubscriber = new Subscriber({ email: cleanEmail });
      await newSubscriber.save();

      const emailUser = (process.env.EMAIL_USER || "").replace(/['"]/g, "").trim();
      const emailPass = (process.env.EMAIL_PASS || "").replace(/['"]/g, "").trim();

      // Optionally send welcome email via Nodemailer
      if (emailUser && emailPass) {
        try {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: emailUser,
              pass: emailPass,
            },
          });

          const mailOptions = {
            from: emailUser,
            to: cleanEmail,
            subject: "Welcome to ARD Eco Organics Newsletter! 🌿",
            html: `
              <div style="font-family: sans-serif; max-width: 550px; margin: 0 auto; padding: 30px; background-color: #fbfbfb; border-radius: 16px; border: 1px solid #eee; text-align: center;">
                <h2 style="color: #1a1a1a;">Thank You for Subscribing! 🌴</h2>
                <p style="color: #555; line-height: 1.6;">You're now part of the <strong>ARD Eco Organics</strong> community. You'll receive updates on our pure, cold-pressed organic products, farming stories, and exclusive offers.</p>
                <div style="margin: 30px 0;">
                  <a href="${process.env.NEXTAUTH_URL || 'https://ardecoorganics.com'}" style="background-color: #fab700; color: #1a1a1a; font-weight: bold; text-decoration: none; padding: 12px 28px; border-radius: 30px; display: inline-block;">Explore Our Products</a>
                </div>
                <p style="color: #999; font-size: 12px;">Warm regards,<br/>The ARD Eco Organics Team</p>
              </div>
            `,
          };

          await transporter.sendMail(mailOptions);
        } catch (mailError) {
          console.error("Welcome email send error:", mailError);
        }
      }

      return res.status(201).json({
        success: true,
        message: "Thank you for subscribing to our newsletter!",
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: "This email is already subscribed to our newsletter!",
        });
      }
      console.error("Subscription error:", error);
      return res.status(500).json({
        success: false,
        message: "An error occurred while subscribing. Please try again.",
      });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
