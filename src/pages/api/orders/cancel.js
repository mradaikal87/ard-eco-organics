import connectToDatabase from '../../../../lib/mongodb';
import Order from '../../../../models/Order';
import Stripe from 'stripe';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
  }

  const { orderId, cancelReason } = req.body;

  if (!orderId) {
    return res.status(400).json({ message: 'Order ID is required' });
  }

  try {
    await connectToDatabase();
    
    // 1. Retrieve order
    const order = await Order.findOne({ orderId });
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status === 'Cancelled') {
      return res.status(400).json({ message: 'Order is already cancelled' });
    }
    
    if (['Shipped', 'Delivered'].includes(order.status)) {
      return res.status(400).json({ message: `Cannot cancel an order that is already ${order.status.toLowerCase()}` });
    }

    // 2. Issue Stripe Refund if the order is tied to a Stripe Payment Intent
    if (orderId.startsWith('pi_')) {
      if (!process.env.STRIPE_SECRET_KEY) {
        throw new Error('Stripe secret key is not configured');
      }

      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      
      try {
        // Create a full refund for the payment intent
        await stripe.refunds.create({
          payment_intent: orderId,
        });
      } catch (stripeError) {
        console.error('Stripe refund failed:', stripeError);
        
        // If the refund fails because it has already been refunded, we can still mark it as cancelled
        if (stripeError.code !== 'charge_already_refunded') {
          return res.status(400).json({ 
            message: 'Failed to process refund with the payment provider. ' + stripeError.message 
          });
        }
      }
    }

    // 3. Update Order status in Database
    order.status = 'Cancelled';
    if (cancelReason) {
      order.cancelReason = cancelReason;
    }
    await order.save();

    return res.status(200).json({ 
      success: true, 
      message: 'Order successfully cancelled and refunded.', 
      order 
    });

  } catch (error) {
    console.error('Cancellation Error:', error);
    return res.status(500).json({ message: 'Internal server error processing cancellation' });
  }
}
