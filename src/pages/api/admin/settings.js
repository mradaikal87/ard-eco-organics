import connectToDatabase from '../../../../lib/mongodb';
import Setting from '../../../../models/Setting';

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === 'GET') {
    try {
      let setting = await Setting.findOne();
      if (!setting) {
        // Create default settings if none exist
        setting = await Setting.create({});
      }
      return res.status(200).json(setting);
    } catch (error) {
      console.error('Error fetching settings:', error);
      return res.status(500).json({ message: 'Error fetching settings' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { storeName, contactEmail, contactPhone, storeAddress, shippingFlatRate, currency } = req.body;
      
      let setting = await Setting.findOne();
      if (setting) {
        setting.storeName = storeName;
        setting.contactEmail = contactEmail;
        setting.contactPhone = contactPhone;
        setting.storeAddress = storeAddress;
        setting.shippingFlatRate = shippingFlatRate;
        setting.currency = currency;
        await setting.save();
      } else {
        setting = await Setting.create({ storeName, contactEmail, contactPhone, storeAddress, shippingFlatRate, currency });
      }

      return res.status(200).json({ success: true, setting, message: 'Settings saved successfully' });
    } catch (error) {
      console.error('Error saving settings:', error);
      return res.status(500).json({ message: 'Error saving settings' });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
