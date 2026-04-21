import { connectDB } from '@/lib/mongodb';
import User from '@/models/user';
import Product from '@/models/product';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  }

  await connectDB();

  const { userId, productId } = req.body;

  if (!userId || !productId) {
    return res.status(400).json({ success: false, message: 'userId and productId are required' });
  }

  try {
    const [user, product] = await Promise.all([
      User.findById(userId),
      Product.findById(productId),
    ]);

    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    if (product.stock < 1) {
      return res.status(400).json({ success: false, message: 'Product is out of stock' });
    }

    user.purchasedProducts.push({
      productId: product._id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    });
    product.stock -= 1;

    await Promise.all([user.save(), product.save()]);

    const totalSpent = user.purchasedProducts.reduce((sum, p) => sum + p.price, 0);

    return res.status(200).json({
      success: true,
      message: `Successfully purchased "${product.title}"`,
      data: {
        purchasedProducts: user.purchasedProducts,
        totalSpent: parseFloat(totalSpent.toFixed(2)),
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}
