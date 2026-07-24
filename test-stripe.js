const fs = require('fs');
const envStr = fs.readFileSync('.env.local', 'utf8');
const env = envStr.split('\n').reduce((acc, line) => {
  const [key, ...val] = line.split('=');
  if (key && val.length) acc[key.trim()] = val.join('=').trim().replace(/^['"]|['"]$/g, '');
  return acc;
}, {});

const stripe = require("stripe")(env.STRIPE_SECRET_KEY);

async function test() {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: 30000,
      currency: "inr",
      payment_method_types: ["card", "upi"],
    });
    console.log("Success! Client Secret:", paymentIntent.client_secret);
  } catch (error) {
    console.error("Error creating payment intent:", error.message);
  }
}
test();
