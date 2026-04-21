import { connectDB } from '@/lib/mongodb';
import User from '@/models/user';

export default async function handler(req, res) {
  await connectDB();

  if (req.method === 'GET') {
    try {
      const users = await User.find({}).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: users });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const user = await User.create(req.body);
      return res.status(201).json({ success: true, data: user });
    } catch (error) {
      // Duplicate email
      if (error.code === 11000) {
        return res.status(400).json({ success: false, message: 'Email already exists.' });
      }
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
}
