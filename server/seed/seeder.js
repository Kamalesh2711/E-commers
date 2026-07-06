const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Category = require('../models/Category');
const Coupon = require('../models/Coupon');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Category.deleteMany();
    await Coupon.deleteMany();

    const categories = await Category.insertMany([
      { name: 'Electronics', description: 'Smartphones, laptops, gadgets and accessories' },
      { name: 'Fashion', description: 'Clothing, shoes, and accessories for men and women' },
      { name: 'Home & Living', description: 'Furniture, decor, and home essentials' },
      { name: 'Sports & Outdoors', description: 'Equipment, apparel, and gear for sports and outdoor activities' },
      { name: 'Books', description: 'Fiction, non-fiction, textbooks, and more' },
      { name: 'Beauty & Personal Care', description: 'Skincare, makeup, and grooming products' }
    ]);

    const createdUsers = await User.create([
      { name: 'Admin', email: 'admin@store.com', password: 'Admin123!', role: 'admin' },
      { name: 'John Doe', email: 'john@example.com', password: 'User123!', role: 'user' }
    ]);

    const adminUser = createdUsers[0]._id;

    await Product.insertMany([
      {
        name: 'iPhone 15 Pro Max', price: 134999, originalPrice: 149999, category: categories[0]._id, stock: 25, featured: true, brand: 'Apple',
        description: 'Titanium design. A17 Pro chip. Advanced camera system.', ratings: { average: 4.8, count: 120 }, 
        images: ['https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'MacBook Air M3', price: 114999, category: categories[0]._id, stock: 15, featured: true, brand: 'Apple',
        description: 'Supercharged by M3. 13.6-inch Liquid Retina display.', ratings: { average: 4.9, count: 85 }, 
        images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Sony WH-1000XM5 Headphones', price: 24999, originalPrice: 29999, category: categories[0]._id, stock: 40, featured: false, brand: 'Sony',
        description: 'Industry leading noise cancellation. 30-hour battery life.', ratings: { average: 4.7, count: 210 }, 
        images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Samsung Galaxy Tab S9', price: 72999, category: categories[0]._id, stock: 20, featured: false, brand: 'Samsung',
        description: '11-inch Dynamic AMOLED 2X display. Snapdragon 8 Gen 2.', ratings: { average: 4.6, count: 50 }, 
        images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Premium Leather Jacket', price: 8999, category: categories[1]._id, stock: 30, featured: true, brand: 'Zara',
        description: 'Genuine leather jacket with a modern fit. Perfect for winter.', ratings: { average: 4.5, count: 45 }, 
        images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Nike Air Max 270', price: 12999, originalPrice: 15999, category: categories[1]._id, stock: 50, featured: true, brand: 'Nike',
        description: 'Max Air 270 unit delivers unrivaled, all-day comfort.', ratings: { average: 4.8, count: 320 }, 
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Ray-Ban Aviator Sunglasses', price: 7499, category: categories[1]._id, stock: 60, featured: false, brand: 'Ray-Ban',
        description: 'Classic aviator style with polarized lenses.', ratings: { average: 4.7, count: 180 }, 
        images: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: "Levi's 501 Original Jeans", price: 4999, category: categories[1]._id, stock: 100, featured: false, brand: "Levi's",
        description: 'The original blue jean since 1873.', ratings: { average: 4.6, count: 400 }, 
        images: ['https://images.unsplash.com/photo-1542272604-780c8d52a5ce?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Ergonomic Office Chair', price: 18999, originalPrice: 24999, category: categories[2]._id, stock: 15, featured: true, brand: 'Herman Miller',
        description: 'Breathable mesh back and adjustable lumbar support.', ratings: { average: 4.9, count: 75 }, 
        images: ['https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Bamboo Bedside Table', price: 6999, category: categories[2]._id, stock: 25, featured: false, brand: 'IKEA',
        description: 'Sustainable bamboo material with a minimalist design.', ratings: { average: 4.4, count: 30 }, 
        images: ['https://images.unsplash.com/photo-1532372320572-cda25653a26d?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Luxury Cotton Bedsheet Set', price: 3499, category: categories[2]._id, stock: 80, featured: false, brand: 'Boutique Home',
        description: '600 thread count 100% Egyptian cotton.', ratings: { average: 4.8, count: 150 }, 
        images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Smart LED Desk Lamp', price: 2499, category: categories[2]._id, stock: 45, featured: false, brand: 'Philips',
        description: 'App-controlled desk lamp with adjustable color temperature.', ratings: { average: 4.5, count: 90 }, 
        images: ['https://images.unsplash.com/photo-1513506003901-1e6a229e9d15?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Yonex Badminton Racket', price: 4999, category: categories[3]._id, stock: 35, featured: true, brand: 'Yonex',
        description: 'Lightweight racket for intermediate and advanced players.', ratings: { average: 4.7, count: 110 }, 
        images: ['https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Nike Dri-FIT Running Shoes', price: 8999, category: categories[3]._id, stock: 40, featured: false, brand: 'Nike',
        description: 'Breathable running shoes with responsive cushioning.', ratings: { average: 4.6, count: 200 }, 
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Fitness Resistance Band Set', price: 1499, category: categories[3]._id, stock: 120, featured: false, brand: 'FitGrip',
        description: 'Set of 5 resistance bands for home workouts.', ratings: { average: 4.5, count: 350 }, 
        images: ['https://images.unsplash.com/photo-1598289431512-b97b0a152b18?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Camping Tent 4-Person', price: 12999, originalPrice: 15999, category: categories[3]._id, stock: 10, featured: false, brand: 'Coleman',
        description: 'Weather-resistant 4-person dome tent.', ratings: { average: 4.8, count: 65 }, 
        images: ['https://images.unsplash.com/photo-1504280390227-3610b27e8ee8?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'The Psychology of Money', price: 399, category: categories[4]._id, stock: 200, featured: true, brand: 'Morgan Housel',
        description: 'Timeless lessons on wealth, greed, and happiness.', ratings: { average: 4.9, count: 1500 }, 
        images: ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Atomic Habits', price: 499, category: categories[4]._id, stock: 250, featured: true, brand: 'James Clear',
        description: 'An easy and proven way to build good habits and break bad ones.', ratings: { average: 4.9, count: 2000 }, 
        images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Sapiens: A Brief History', price: 599, originalPrice: 799, category: categories[4]._id, stock: 150, featured: false, brand: 'Yuval Noah Harari',
        description: 'A brief history of humankind.', ratings: { average: 4.8, count: 1200 }, 
        images: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Clean Code by Robert Martin', price: 2999, category: categories[4]._id, stock: 80, featured: false, brand: 'Prentice Hall',
        description: 'A handbook of agile software craftsmanship.', ratings: { average: 4.7, count: 500 }, 
        images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'The Ordinary Skincare Set', price: 2999, originalPrice: 3999, category: categories[5]._id, stock: 60, featured: false, brand: 'The Ordinary',
        description: 'Daily set with cleanser, hyaluronic acid, and moisturizer.', ratings: { average: 4.6, count: 450 }, 
        images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'MAC Lipstick Collection', price: 1899, category: categories[5]._id, stock: 90, featured: false, brand: 'MAC',
        description: 'Iconic matte lipstick in Ruby Woo.', ratings: { average: 4.7, count: 600 }, 
        images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Dyson Airwrap Styler', price: 44999, category: categories[5]._id, stock: 15, featured: false, brand: 'Dyson',
        description: 'Style your hair without extreme heat.', ratings: { average: 4.8, count: 250 }, 
        images: ['https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop']
      },
      {
        name: 'Nivea Men Grooming Kit', price: 999, category: categories[5]._id, stock: 150, featured: false, brand: 'Nivea',
        description: 'Complete grooming essentials for men.', ratings: { average: 4.5, count: 300 }, 
        images: ['https://images.unsplash.com/photo-1621607512214-68297480165e?q=80&w=800&auto=format&fit=crop']
      }
    ]);

    const dateOneYear = new Date();
    dateOneYear.setFullYear(dateOneYear.getFullYear() + 1);
    
    const dateSixMonths = new Date();
    dateSixMonths.setMonth(dateSixMonths.getMonth() + 6);
    
    const dateThreeMonths = new Date();
    dateThreeMonths.setMonth(dateThreeMonths.getMonth() + 3);

    await Coupon.insertMany([
      { code: 'WELCOME10', type: 'percentage', value: 10, minOrderAmount: 500, maxDiscount: 1000, usageLimit: 100, isActive: true, expiresAt: dateOneYear },
      { code: 'FLAT200', type: 'fixed', value: 200, minOrderAmount: 1000, usageLimit: 50, isActive: true, expiresAt: dateSixMonths },
      { code: 'SUMMER25', type: 'percentage', value: 25, minOrderAmount: 2000, maxDiscount: 500, usageLimit: 200, isActive: true, expiresAt: dateThreeMonths }
    ]);

    console.log('✅ Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
