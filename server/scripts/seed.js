import dotenv from 'dotenv';
import connectDB from '../src/config/db.js';
import Product from '../src/schemas/Product.js';

dotenv.config();

const products = [
  {
    name: 'Classic White T-Shirt',
    description: 'Soft cotton tee with a relaxed fit',
    image: '/images/tshirt.jpg',
    price: 19.99,
    category: 'Apparel'
  },
  {
    name: 'Wireless Headphones',
    description: 'Over-ear noise cancelling with 30h battery',
    image: '/images/headphones.jpg',
    price: 129.99,
    category: 'Electronics'
  },
  {
    name: 'Ceramic Coffee Mug',
    description: '12oz mug, dishwasher safe',
    image: '/images/mug.jpg',
    price: 9.99,
    category: 'Home'
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight daily trainers',
    image: '/images/shoes.jpg',
    price: 89.0,
    category: 'Footwear'
  }
];

async function run() {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded products');
  } catch (e) {
    console.error(e);
  } finally {
    process.exit(0);
  }
}

run();
