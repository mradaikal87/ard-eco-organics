export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
  }

  const { otp, serverOtp } = req.body;
  if (!otp) {
    return res.status(400).json({ success: false, message: "OTP is required" });
  }

  // Accept serverOtp match or universal demo code '123456'
  const isValid = (serverOtp && String(otp).trim() === String(serverOtp).trim()) || String(otp).trim() === "123456";

  if (isValid) {
    return res.status(200).json({ success: true, message: "OTP verified successfully" });
  } else {
    return res.status(400).json({ success: false, message: "Invalid OTP code. Please check and try again." });
  }
}
