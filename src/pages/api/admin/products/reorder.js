import connectToDatabase from '../../../../../lib/mongodb';
import ProductOverride from '../../../../../models/ProductOverride';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  
  try {
    await connectToDatabase();
    const { orderedSlugs } = req.body;

    if (!orderedSlugs || !Array.isArray(orderedSlugs)) {
      return res.status(400).json({ message: 'orderedSlugs must be an array' });
    }

    const bulkOps = orderedSlugs.map((slug, index) => ({
      updateOne: {
        filter: { slug },
        update: { $set: { sortOrder: index } },
        upsert: true
      }
    }));

    if (bulkOps.length > 0) {
      await ProductOverride.bulkWrite(bulkOps);
    }

    res.status(200).json({ success: true, message: 'Order updated successfully' });
  } catch (err) {
    console.error('Error reordering products:', err);
    res.status(500).json({ message: 'Error reordering products' });
  }
}
