// // pages/api/sendEmail.js
// import nodemailer from "nodemailer";

// export default async function handler(req, res) {
//   if (req.method === "POST") {
//     // ✅ Match these names exactly with frontend
//     const { firstName, lastName, email, phone, enquiry, OrderProduct } =
//       req.body;

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: process.env.RECEIVER_EMAIL,
//       subject: `New Contact Form Submission from ${firstName} ${lastName}`,
//       text: `
//         First Name: ${firstName}
//         Last Name: ${lastName}
//         Email: ${email}
//         Phone: ${phone}
//         Message: ${enquiry}
//       `,
//       html: `
//   <h3>New Contact Form Submission</h3>
//   <p><strong>First Name:</strong> ${firstName}</p>
//   <p><strong>Last Name:</strong> ${lastName}</p>
//   <p><strong>Email:</strong> ${email}</p>
//   <p><strong>Phone:</strong> ${phone}</p>
//   <p><strong>Message:</strong> ${enquiry}</p>
//   <p><strong>Order Product:</strong></p>
//   <ul>
//     ${OrderProduct.map(
//       item => `
//         <li>
//           <strong>Title:</strong> ${item.title}<br/>
//           <strong>Price:</strong> ₹${item.price}<br/>
//           <strong>Quantity:</strong> ${item.quantity}<br/>
//         </li>
//       `
//     ).join("")}
//   </ul>
//   <p>Thank you for your submission!</p>
// `,
//     };

//     try {
//       await transporter.sendMail(mailOptions);
//       return res.status(200).json({ success: true });
//     } catch (error) {
//       console.error("Email send error:", error);
//       return res
//         .status(500)
//         .json({ success: false, error: "Failed to send email" });
//     }
//   } else {
//     res.setHeader("Allow", ["POST"]);
//     return res.status(405).end(`Method ${req.method} Not Allowed`);
//   }
// }


import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { firstName, lastName, email, phone, enquiry, OrderProduct } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Mail to Admin
    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.RECEIVER_EMAIL,
      subject: `Product Order from ${firstName} ${lastName}`,
      text: `
        First Name: ${firstName}
        Last Name: ${lastName}
        Email: ${email}
        Phone: ${phone}
        Message: ${enquiry}
      `,
      html: `
        <h3>🌴 ARD Eco Organics Order Submission </h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${enquiry}</p>
        <p><strong>Order Product:</strong></p>
        <ul>
          ${OrderProduct.map(
            item => `
              <li>
                <strong>Title:</strong> ${item.title}<br/>
                <strong>Price:</strong> ₹${item.price}<br/>
                <strong>Quantity:</strong> ${item.quantity}<br/>
              </li>
            `
          ).join("")}
        </ul>
        <p>Thank you for your submission!</p>
      `,
    };

    // Reply to Customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank you for contacting us!",
      html: `
        <p>Dear ${firstName} ${lastName},</p>
        <p>Thank you for reaching out to us. We have received your enquiry and will get back to you shortly.</p>
        <p><strong>Ordered Products:</strong></p>
        <ul>
          ${OrderProduct.map(
            item => `
              <li>
                <strong>Title:</strong> ${item.title}<br/>
                <strong>Price:</strong> ₹${item.price}<br/>
                <strong>Quantity:</strong> ${item.quantity}<br/>
              </li>
            `
          ).join("")}
        </ul>
        <p><strong>Your Message:</strong> ${enquiry}</p>
        
        <p>Best regards,<br/>The ARD Team</p>
      `,
    };

    try {
      await transporter.sendMail(adminMailOptions); // To admin
      await transporter.sendMail(customerMailOptions); // To customer
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("Email send error:", error);
      return res.status(500).json({ success: false, error: "Failed to send email" });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
