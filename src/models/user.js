import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user',
    },
    avatar: {
      type: String,
      default: '',
    },
    purchasedProducts: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        title: String,
        price: Number,
        thumbnail: String,
        boughtAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// Avoid model overwrite issue in Next.js dev hot-reload
const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;
