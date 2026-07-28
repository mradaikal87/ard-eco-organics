const stripe = require("stripe")("sk_test_51TvtoRAscPiWy1ibSuWOwUqCDeyQE3HgxawwAuQSUglk1w33JZ5Yrx2bT2BvAxz8Ek6SUdBzP95HVn579MOFE6J500HgR71ibQ");

async function test() {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: 5000,
      currency: "inr",
      payment_method_types: ["card", "upi"],
    });
    console.log("Success:", paymentIntent.client_secret);
  } catch (error) {
    console.error("Error:", error.message);
  }
}
test();
