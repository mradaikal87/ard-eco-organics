import fs from 'fs';
import path from 'path';
import connectToDatabase from '../../../lib/mongodb';
import Order from '../../../models/Order';

export default async function handler(req, res) {
  const csvPath = path.join(process.cwd(), 'data', 'orders.csv');

  if (req.method === 'GET') {
    let mongoFailed = false;
    let orders = [];

    // 1. Try Mongo
    try {
      await connectToDatabase();
      const mongoOrders = await Order.find({}).sort({ date: -1 });
      if (mongoOrders && mongoOrders.length > 0) {
        return res.status(200).json(mongoOrders);
      }
    } catch (error) {
      console.error("MongoDB error fetching orders, falling back to CSV:", error);
      mongoFailed = true;
    }

    // 2. CSV Fallback
    try {
      if (fs.existsSync(csvPath)) {
        const fileData = fs.readFileSync(csvPath, 'utf8');
        const lines = fileData.split('\n');
        
        // skip header
        for (let i = 1; i < lines.length; i++) {
          if (lines[i].trim() === '') continue;
          
          const [orderId, customerName, email, amount, status, date, itemsBase64] = lines[i].split(',');
          orders.push({
            orderId,
            customerName,
            email,
            amount: Number(amount),
            status,
            date,
            items: itemsBase64 ? JSON.parse(Buffer.from(itemsBase64, 'base64').toString('utf8')) : []
          });
        }
        // sort descending by date like mongo
        orders.sort((a, b) => new Date(b.date) - new Date(a.date));
      }
      return res.status(200).json(orders);
    } catch (error) {
      return res.status(500).json({ message: 'Error reading orders' });
    }
  }

  if (req.method === 'POST') {
    const { orderId, customerName, email, amount, status, items } = req.body;
    let mongoSuccess = false;

    // 1. Try Mongo
    try {
      await connectToDatabase();
      const newOrder = new Order({
        orderId,
        customerName,
        email,
        amount,
        status,
        items: items || []
      });
      await newOrder.save();
      mongoSuccess = true;
    } catch (error) {
      console.error("MongoDB error saving order, falling back to CSV:", error);
      if (error.code === 11000) {
        return res.status(400).json({ message: 'Order already exists' });
      }
    }

    // 2. CSV Sync/Fallback
    try {
      // Basic duplicate check for CSV (if Mongo didn't catch it)
      if (fs.existsSync(csvPath)) {
        const fileData = fs.readFileSync(csvPath, 'utf8');
        if (fileData.includes(orderId)) {
          if (!mongoSuccess) return res.status(400).json({ message: 'Order already exists' });
        } else {
          const date = new Date().toISOString();
          const itemsBase64 = Buffer.from(JSON.stringify(items || [])).toString('base64');
          const newLine = `${orderId},${customerName},${email},${amount},${status},${date},${itemsBase64}\n`;
          fs.appendFileSync(csvPath, newLine, 'utf8');
        }
      } else {
        const date = new Date().toISOString();
        const itemsBase64 = Buffer.from(JSON.stringify(items || [])).toString('base64');
        const newLine = `${orderId},${customerName},${email},${amount},${status},${date},${itemsBase64}\n`;
        fs.writeFileSync(csvPath, `orderId,customerName,email,amount,status,date,items\n${newLine}`, 'utf8');
      }

      return res.status(200).json({ success: true, message: 'Order saved successfully' });
    } catch (error) {
      if (mongoSuccess) {
        return res.status(200).json({ success: true, message: 'Order saved (DB only)' });
      }
      return res.status(500).json({ message: 'Error saving order' });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
