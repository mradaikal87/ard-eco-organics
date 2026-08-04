import nodemailer from "nodemailer";
import { sanitize as sanitizeHtml } from '@/utils/sanitize';
import { renderToBuffer } from '@react-pdf/renderer';
import InvoicePDF from '@/components/Invoice/InvoicePDF';

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { 
      firstName, lastName, email, phone, enquiry, OrderProduct,
      address, apartment, city, state, zip, country,
      totalAmount, subtotal, shippingCost, orderId
    } = req.body;

    // Sanitize user inputs to prevent XSS in email clients
    const safeFirstName = sanitizeHtml(firstName);
    const safeLastName = sanitizeHtml(lastName);
    const safeEmail = sanitizeHtml(email);
    const safePhone = sanitizeHtml(phone);
    const safeEnquiry = sanitizeHtml(enquiry);
    
    // Address sanitization
    const safeAddress = sanitizeHtml(address || '');
    const safeApartment = sanitizeHtml(apartment || '');
    const safeCity = sanitizeHtml(city || '');
    const safeState = sanitizeHtml(state || '');
    const safeZip = sanitizeHtml(zip || '');
    const safeCountry = sanitizeHtml(country || '');
    const safeOrderId = sanitizeHtml(orderId || '');

    const emailUser = (process.env.EMAIL_USER || '').replace(/['"]/g, '').trim();
    const emailPass = (process.env.EMAIL_PASS || '').replace(/['"]/g, '').trim();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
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
      Subtotal: ₹${sanitizeHtml(String(subtotal || 0))}<br/>
      Shipping: ₹${sanitizeHtml(String(shippingCost || 0))}<br/>
      <strong>Total: ₹${sanitizeHtml(String(totalAmount || 0))}</strong></p>
    `;

    // Generate Invoice PDF attachment
    let pdfBuffer = null;
    try {
      const orderDetailsForPdf = {
        formData: {
          firstName: safeFirstName,
          lastName: safeLastName,
          email: safeEmail,
          phone: safePhone,
          address: safeAddress,
          apartment: safeApartment,
          city: safeCity,
          state: safeState,
          zip: safeZip,
          country: safeCountry
        },
        items: OrderProduct || [],
        subtotal: Number(subtotal || 0),
        shippingCost: Number(shippingCost || 0),
        total: Number(totalAmount || 0)
      };
      pdfBuffer = await renderToBuffer(<InvoicePDF orderDetails={orderDetailsForPdf} orderId={safeOrderId} />);
    } catch (pdfErr) {
      console.error("Failed to generate PDF invoice attachment:", pdfErr);
    }

    const emailAttachments = pdfBuffer ? [
      {
        filename: `ARD-Invoice-${safeOrderId || 'order'}.pdf`,
        content: pdfBuffer,
        contentType: 'application/pdf'
      }
    ] : [];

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
                <strong>Title:</strong> ${sanitizeHtml(item.title)}<br/>
                <strong>Price:</strong> ₹${sanitizeHtml(String(item.price))}<br/>
                <strong>Quantity:</strong> ${sanitizeHtml(String(item.quantity))}<br/>
              </li>
            `
          ).join("") || 'None'}
        </ul>
        ${orderTotalsHtml}
        <p>Thank you for your submission!</p>
      `,
      attachments: emailAttachments
    };

    // Reply to Customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER,
      to: safeEmail,
      subject: `Thank you for your order! ${safeOrderId ? '(Order ID: ' + safeOrderId + ')' : ''}`,
      html: `
        <p>Dear ${safeFirstName} ${safeLastName},</p>
        <p>Thank you for your order. We have received your payment and will process your items shortly.</p>
        <p>We have attached your official PDF Invoice for your records.</p>
        ${shippingAddressHtml}
        <p><strong>Ordered Products:</strong></p>
        <ul>
          ${OrderProduct?.map(
            item => `
              <li>
                <strong>Title:</strong> ${sanitizeHtml(item.title)}<br/>
                <strong>Price:</strong> ₹${sanitizeHtml(String(item.price))}<br/>
                <strong>Quantity:</strong> ${sanitizeHtml(String(item.quantity))}<br/>
              </li>
            `
          ).join("") || 'None'}
        </ul>
        ${orderTotalsHtml}
        <p><strong>Order Notes/Message:</strong> ${safeEnquiry}</p>
        
        <p>Best regards,<br/>The ARD Team</p>
      `,
      attachments: emailAttachments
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
