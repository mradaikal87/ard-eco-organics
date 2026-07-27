import connectToDatabase from '../../../lib/mongodb';
import Order from '../../../models/Order';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { orderId, email } = req.query;
    try {
      await connectToDatabase();
      if (orderId) {
        const order = await Order.findOne({ orderId });
        if (!order) return res.status(404).json({ message: 'Order not found' });
        return res.status(200).json(order);
      }
      if (email) {
        const userOrders = await Order.find({ email }).sort({ date: -1 });
        return res.status(200).json(userOrders);
      }
      const orders = await Order.find({}).sort({ date: -1 });
      return res.status(200).json(orders);
    } catch (error) {
      console.error("MongoDB error fetching orders:", error);
      return res.status(500).json({ message: 'Error fetching orders' });
    }
  }

  if (req.method === 'PATCH') {
    const { orderId, status, paidAmount, balanceAmount } = req.body;
    try {
      await connectToDatabase();
      if (!orderId) {
        return res.status(400).json({ message: 'Missing orderId' });
      }
      
      const updateData = {};
      if (status !== undefined) updateData.status = status;
      if (paidAmount !== undefined) updateData.paidAmount = paidAmount;
      if (balanceAmount !== undefined) updateData.balanceAmount = balanceAmount;

      const updatedOrder = await Order.findOneAndUpdate(
        { orderId },
        updateData,
        { new: true }
      );
      if (!updatedOrder) return res.status(404).json({ message: 'Order not found' });
      return res.status(200).json({ success: true, message: 'Order updated', order: updatedOrder });
    } catch (error) {
      console.error("MongoDB error updating order:", error);
      return res.status(500).json({ message: 'Error updating order' });
    }
  }

  if (req.method === 'POST') {
    const { 
      orderId, customerName, email, amount, subtotal, shippingCost, status, items, shippingDetails,
      orderType, paidAmount, balanceAmount, phone 
    } = req.body;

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
        shippingDetails,
        orderType: orderType || 'Online',
        paidAmount: paidAmount || 0,
        balanceAmount: balanceAmount || 0,
        phone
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
