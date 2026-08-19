const nodemailer = require('nodemailer');
const fs = require('fs');

let emailUser = '';
let emailPass = '';

try {
  const envContent = fs.readFileSync('.env.local', 'utf8');
  envContent.split('\n').forEach(line => {
    if (line.startsWith('EMAIL_USER=')) {
      emailUser = line.replace('EMAIL_USER=', '').replace(/['"]/g, '').trim();
    }
    if (line.startsWith('EMAIL_PASS=')) {
      emailPass = line.replace('EMAIL_PASS=', '').replace(/['"]/g, '').trim();
    }
  });
} catch (e) {
  console.error("Could not read .env.local:", e);
}

console.log("Testing Nodemailer with user:", emailUser);
console.log("Password length:", emailPass.length);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: emailUser,
    pass: emailPass,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("Transporter Verification FAILED:", error);
  } else {
    console.log("Transporter Verification SUCCESSFUL! Ready to send emails.");
    
    transporter.sendMail({
      from: emailUser,
      to: emailUser,
      subject: "Test OTP Email from ARD Eco Organics",
      text: "This is a test OTP email to verify Nodemailer setup."
    }, (err, info) => {
      if (err) {
        console.error("SendMail FAILED:", err);
      } else {
        console.log("SendMail SUCCESSFUL:", info.response);
      }
    });
  }
});
