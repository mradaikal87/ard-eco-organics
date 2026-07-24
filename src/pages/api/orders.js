import connectToDatabase from '../../../lib/mongodb';
import Order from '../../../models/Order';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { orderId } = req.query;
    try {
      await connectToDatabase();
      if (orderId) {
        const order = await Order.findOne({ orderId });
        if (!order) return res.status(404).json({ message: 'Order not found' });
        return res.status(200).json(order);
      }
      const orders = await Order.find({}).sort({ date: -1 });
      return res.status(200).json(orders);
    } catch (error) {
      console.error("MongoDB error fetching orders:", error);
      return res.status(500).json({ message: 'Error fetching orders' });
    }
  }

  if (req.method === 'POST') {
    const { orderId, customerName, email, amount, subtotal, shippingCost, status, items, shippingDetails } = req.body;

    try {
      await connectToDatabase();
      const newOrder = new Order({
        orderId,
        customerName,
        email,
        amount,
        subtotal,
        shippingCost,
        status,
        items: items || [],
        shippingDetails
      });
      await newOrder.save();
      return res.status(200).json({ success: true, message: 'Order saved successfully' });
    } catch (error) {
      console.error("MongoDB error saving order:", error);
      if (error.code === 11000) {
        return res.status(400).json({ message: 'Order already exists' });
      }
      return res.status(500).json({ message: 'Error saving order' });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
