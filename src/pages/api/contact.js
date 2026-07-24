import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { fullName, email, phone, subject, enquiryType, message } = req.body;

  // Basic validation
  if (!fullName || !email || !message) {
    return res.status(400).json({ message: 'Missing required fields.' });
  }

  // Create transporter
  // We use dummy credentials if environment variables are not set
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: process.env.SMTP_PORT || 587,
    auth: {
      user: process.env.SMTP_USER || 'dummy_user',
      pass: process.env.SMTP_PASS || 'dummy_password',
    },
  });

  try {
    // If SMTP_USER is missing, we just simulate a success response for demo purposes
    if (!process.env.SMTP_USER) {
      console.log('Simulated Email Sent:', req.body);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return res.status(200).json({ message: 'Message sent successfully (Simulated).' });
    }

    await transporter.sendMail({
      from: `"${fullName}" <${email}>`,
      to: process.env.CONTACT_EMAIL || 'hello@ardecoorganics.com',
      subject: `New Enquiry: ${enquiryType} - ${subject}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Enquiry Type:</strong> ${enquiryType}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <h4>Message:</h4>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    return res.status(200).json({ message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Email Error:', error);
    return res.status(500).json({ message: 'Failed to send message.' });
  }
}
