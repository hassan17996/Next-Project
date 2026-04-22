import { connectDB } from '@/lib/mongodb';
import User from '@/models/user';
import Product from '@/models/product';
import dummyUsers from '@/data/users';
import dummyProducts from '@/data/products';

export default async function handler(req, res) {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ success: false, message: 'Seed not allowed in production' });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  }

  await connectDB();

  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Insert dummy data
    const users = await User.insertMany(dummyUsers);
    const products = await Product.insertMany(dummyProducts);

    return res.status(201).json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        usersInserted: users.length,
        productsInserted: products.length,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}
