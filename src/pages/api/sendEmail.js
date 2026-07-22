import nodemailer from "nodemailer";
import DOMPurify from "isomorphic-dompurify";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { 
      firstName, lastName, email, phone, enquiry, OrderProduct,
      address, apartment, city, state, zip, country,
      totalAmount, subtotal, shippingCost, orderId
    } = req.body;

    // Sanitize user inputs to prevent XSS in email clients
    const safeFirstName = DOMPurify.sanitize(firstName);
    const safeLastName = DOMPurify.sanitize(lastName);
    const safeEmail = DOMPurify.sanitize(email);
    const safePhone = DOMPurify.sanitize(phone);
    const safeEnquiry = DOMPurify.sanitize(enquiry);
    
    // Address sanitization
    const safeAddress = DOMPurify.sanitize(address || '');
    const safeApartment = DOMPurify.sanitize(apartment || '');
    const safeCity = DOMPurify.sanitize(city || '');
    const safeState = DOMPurify.sanitize(state || '');
    const safeZip = DOMPurify.sanitize(zip || '');
    const safeCountry = DOMPurify.sanitize(country || '');
    const safeOrderId = DOMPurify.sanitize(orderId || '');

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const shippingAddressHtml = `
      <p><strong>Shipping Address:</strong><br/>
      ${safeAddress} ${safeApartment ? ', ' + safeApartment : ''}<br/>
      ${safeCity}, ${safeState} ${safeZip}<br/>
      ${safeCountry}</p>
    `;
    
    const orderTotalsHtml = `
      <p><strong>Order Summary:</strong><br/>
      Subtotal: ₹${DOMPurify.sanitize(String(subtotal || 0))}<br/>
      Shipping: ₹${DOMPurify.sanitize(String(shippingCost || 0))}<br/>
      <strong>Total: ₹${DOMPurify.sanitize(String(totalAmount || 0))}</strong></p>
    `;

    // Mail to Admin
    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.RECEIVER_EMAIL,
      subject: `Product Order from ${safeFirstName} ${safeLastName} ${safeOrderId ? '(ID: ' + safeOrderId + ')' : ''}`,
      text: `
        First Name: ${safeFirstName}
        Last Name: ${safeLastName}
        Email: ${safeEmail}
        Phone: ${safePhone}
        Message: ${safeEnquiry}
      `,
      html: `
        <h3>🌴 ARD Eco Organics Order Submission </h3>
        <p><strong>Name:</strong> ${safeFirstName} ${safeLastName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        ${shippingAddressHtml}
        <p><strong>Message:</strong> ${safeEnquiry}</p>
        <p><strong>Ordered Products:</strong></p>
        <ul>
          ${OrderProduct?.map(
            item => `
              <li>
                <strong>Title:</strong> ${DOMPurify.sanitize(item.title)}<br/>
                <strong>Price:</strong> ₹${DOMPurify.sanitize(String(item.price))}<br/>
                <strong>Quantity:</strong> ${DOMPurify.sanitize(String(item.quantity))}<br/>
              </li>
            `
          ).join("") || 'None'}
        </ul>
        ${orderTotalsHtml}
        <p>Thank you for your submission!</p>
      `,
    };

    // Reply to Customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER,
      to: safeEmail,
      subject: `Thank you for your order! ${safeOrderId ? '(Order ID: ' + safeOrderId + ')' : ''}`,
      html: `
        <p>Dear ${safeFirstName} ${safeLastName},</p>
        <p>Thank you for your order. We have received your payment and will process your items shortly.</p>
        ${shippingAddressHtml}
        <p><strong>Ordered Products:</strong></p>
        <ul>
          ${OrderProduct?.map(
            item => `
              <li>
                <strong>Title:</strong> ${DOMPurify.sanitize(item.title)}<br/>
                <strong>Price:</strong> ₹${DOMPurify.sanitize(String(item.price))}<br/>
                <strong>Quantity:</strong> ${DOMPurify.sanitize(String(item.quantity))}<br/>
              </li>
            `
          ).join("") || 'None'}
        </ul>
        ${orderTotalsHtml}
        <p><strong>Order Notes/Message:</strong> ${safeEnquiry}</p>
        
        <p>Best regards,<br/>The ARD Team</p>
      `,
    };

    try {
      await transporter.sendMail(adminMailOptions); // To admin
      await transporter.sendMail(customerMailOptions); // To customer
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("Email send error:", error);
      return res
        .status(500)
        .json({ success: false, error: "Failed to send email" });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
