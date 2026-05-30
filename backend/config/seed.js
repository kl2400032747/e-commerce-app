const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Product = require('../models/Product');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected for seeding...');
};

const users = [
  {
    name: 'Admin User',
    email: 'admin@store.com',
    password: 'admin123',
    role: 'admin',
    phone: '9876543210',
    address: { street: '123 Admin St', city: 'Mumbai', state: 'Maharashtra', zip: '400001', country: 'India' }
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
    phone: '9123456789',
    address: { street: '45 Park Ave', city: 'Delhi', state: 'Delhi', zip: '110001', country: 'India' }
  }
];

const products = [
  { name: 'Premium Wireless Headphones', description: 'High-quality audio with noise cancellation and 30hr battery life. Crystal clear sound for music and calls.', price: 2999, originalPrice: 4999, category: 'Electronics', brand: 'SoundMax', stock: 50, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'], rating: 4.5, numReviews: 128, featured: true, tags: ['audio', 'wireless', 'headphones'] },
  { name: 'Smart Watch Pro', description: 'Track fitness, receive notifications, and monitor health with this stylish smartwatch. Water resistant up to 50m.', price: 8999, originalPrice: 12999, category: 'Electronics', brand: 'TechWear', stock: 30, images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'], rating: 4.3, numReviews: 95, featured: true, tags: ['watch', 'fitness', 'smart'] },
  { name: 'Leather Laptop Bag', description: 'Premium genuine leather bag for laptops up to 15.6 inches. Multiple compartments and padded protection.', price: 1899, originalPrice: 2999, category: 'Accessories', brand: 'LuxCarry', stock: 75, images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400'], rating: 4.7, numReviews: 64, featured: true, tags: ['bag', 'leather', 'laptop'] },
  { name: 'Running Shoes Ultra', description: 'Lightweight performance running shoes with advanced cushioning technology. Breathable mesh upper.', price: 3499, originalPrice: 5499, category: 'Footwear', brand: 'SpeedRun', stock: 100, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'], rating: 4.6, numReviews: 213, featured: true, tags: ['shoes', 'running', 'sports'] },
  { name: 'Mechanical Keyboard RGB', description: 'Premium mechanical keyboard with Cherry MX switches and customizable RGB lighting. Perfect for gaming and typing.', price: 4499, originalPrice: 6999, category: 'Electronics', brand: 'KeyMaster', stock: 40, images: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400'], rating: 4.8, numReviews: 156, featured: false, tags: ['keyboard', 'gaming', 'rgb'] },
  { name: 'Yoga Mat Premium', description: 'Extra thick 6mm non-slip yoga mat with alignment lines. Eco-friendly materials, perfect for all yoga styles.', price: 899, originalPrice: 1499, category: 'Sports', brand: 'ZenFit', stock: 200, images: ['https://images.unsplash.com/photo-1601925228847-e25c8a1dccf8?w=400'], rating: 4.4, numReviews: 89, featured: false, tags: ['yoga', 'fitness', 'mat'] },
  { name: 'Coffee Maker Deluxe', description: 'Programmable 12-cup coffee maker with built-in grinder and thermal carafe. Brew the perfect cup every morning.', price: 5999, originalPrice: 8999, category: 'Kitchen', brand: 'BrewMaster', stock: 25, images: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'], rating: 4.5, numReviews: 72, featured: false, tags: ['coffee', 'kitchen', 'appliance'] },
  { name: 'Wireless Charging Pad', description: 'Fast 15W wireless charger compatible with all Qi-enabled devices. Sleek design with LED indicator.', price: 1299, originalPrice: 1999, category: 'Electronics', brand: 'ChargeFast', stock: 150, images: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400'], rating: 4.2, numReviews: 48, featured: false, tags: ['charger', 'wireless', 'fast-charging'] },
  { name: 'Sunglasses Aviator Classic', description: 'Polarized UV400 protection aviator sunglasses with stainless steel frame. Timeless style for every occasion.', price: 1599, originalPrice: 2499, category: 'Accessories', brand: 'SunStyle', stock: 60, images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400'], rating: 4.3, numReviews: 37, featured: false, tags: ['sunglasses', 'fashion', 'uv-protection'] },
  { name: 'Backpack Travel Pro', description: '45L waterproof travel backpack with USB charging port, anti-theft pockets, and ergonomic design.', price: 2499, originalPrice: 3999, category: 'Accessories', brand: 'TravelGear', stock: 80, images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'], rating: 4.6, numReviews: 103, featured: true, tags: ['backpack', 'travel', 'waterproof'] },
  { name: 'Bluetooth Speaker Outdoor', description: 'Rugged waterproof Bluetooth speaker with 360° sound. 24-hour battery life, perfect for outdoor adventures.', price: 3299, originalPrice: 4999, category: 'Electronics', brand: 'BoomSound', stock: 45, images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400'], rating: 4.7, numReviews: 187, featured: true, tags: ['speaker', 'bluetooth', 'outdoor'] },
  { name: 'Skincare Gift Set', description: 'Complete 5-piece skincare routine set with cleanser, toner, serum, moisturizer, and SPF. For all skin types.', price: 1799, originalPrice: 2999, category: 'Beauty', brand: 'GlowUp', stock: 90, images: ['https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400'], rating: 4.4, numReviews: 56, featured: false, tags: ['skincare', 'beauty', 'gift'] }
];

const seedDB = async () => {
  try {
    await connectDB();
    await User.deleteMany({});
    await Product.deleteMany({});

    const hashedUsers = await Promise.all(
      users.map(async u => ({ ...u, password: await bcrypt.hash(u.password, 10) }))
    );
    await User.insertMany(hashedUsers);
    await Product.insertMany(products);

    console.log('✅ Database seeded successfully!');
    console.log('👤 Admin: admin@store.com / admin123');
    console.log('👤 User: john@example.com / user123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seedDB();
