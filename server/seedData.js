const mongoose = require('mongoose');
const User = require('./src/models/User');
const Product = require('./src/models/Product');
const dotenv = require('dotenv');

dotenv.config();

const productsData = [
  // Electronics
  {
    name: 'X-Pro Ultra Watch',
    description: 'The ultimate wearable for professional performance. Featuring a stunning AMOLED display, advanced health tracking, and 10-day battery life.',
    price: 24999,
    category: 'Electronics',
    brand: 'X-Line',
    stock: 15,
    images: [{ public_id: 'prod_1', url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Acoustic Master Headphones',
    description: 'Studio-grade sound quality with active noise cancellation. Experience every detail in your music.',
    price: 18499,
    category: 'Electronics',
    brand: 'Sonic',
    stock: 20,
    images: [{ public_id: 'prod_2', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Precision Drone 4K',
    description: 'Capture stunning aerial cinematography with 4K HDR video and 30 minutes of flight time.',
    price: 89999,
    category: 'Electronics',
    brand: 'SkyEye',
    stock: 8,
    images: [{ public_id: 'prod_3', url: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Quantum Mirrorless Camera',
    description: 'Capture life with incredible detail. Features a 50MP full-frame sensor and 8K video capabilities.',
    price: 135999,
    category: 'Electronics',
    brand: 'VisionTech',
    stock: 12,
    images: [{ public_id: 'prod_cam', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Acoustic Earbuds Pro',
    description: 'True wireless earbuds delivering immersive sound, transparency mode, and adaptive EQ.',
    price: 12999,
    category: 'Electronics',
    brand: 'Sonic',
    stock: 50,
    images: [{ public_id: 'prod_eb', url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop' }]
  },
  // Gaming Components
  {
    name: 'GeForce RTX 4080 Super',
    description: 'Extreme performance for gamers and creators. Powered by the ultra-efficient NVIDIA Ada Lovelace architecture.',
    price: 115000,
    category: 'Gaming Components',
    brand: 'NVIDIA',
    stock: 5,
    images: [{ public_id: 'prod_4', url: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Mechanical RGB Keyboard',
    description: 'Tactile mechanical switches with customizable per-key RGB lighting.',
    price: 8999,
    category: 'Gaming Components',
    brand: 'Razer',
    stock: 25,
    images: [{ public_id: 'prod_5', url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Curved Gaming Monitor 144Hz',
    description: 'Immersive 34-inch curved display with ultra-fast refresh rate for smooth gameplay.',
    price: 45000,
    category: 'Gaming Components',
    brand: 'LG',
    stock: 12,
    images: [{ public_id: 'prod_6', url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Pro Wireless Mouse',
    description: 'Engineered for esports with zero-latency wireless connectivity and an ultra-lightweight design.',
    price: 6499,
    category: 'Gaming Components',
    brand: 'Logitech',
    stock: 40,
    images: [{ public_id: 'prod_mouse', url: 'https://images.unsplash.com/photo-1605773527852-c546a8584ea3?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'VR Gaming Headset',
    description: 'Step into new virtual worlds with crystal clear resolution and precise tracking.',
    price: 34999,
    category: 'Gaming Components',
    brand: 'Oculus',
    stock: 18,
    images: [{ public_id: 'prod_vr', url: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=800&auto=format&fit=crop' }]
  },
  // Clothing
  {
    name: 'Urban Techshell Jacket',
    description: 'Water-resistant and breathable techwear for the modern explorer.',
    price: 5499,
    category: 'Clothing',
    brand: 'Out-Post',
    stock: 30,
    images: [{ public_id: 'prod_7', url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Premium Wool Overcoat',
    description: 'Elegant tailored fit made from high-quality Italian wool blend.',
    price: 12999,
    category: 'Clothing',
    brand: 'Moda',
    stock: 10,
    images: [{ public_id: 'prod_8', url: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Classic Denim Jacket',
    description: 'A timeless vintage denim jacket washed for a distressed, comfortable feel.',
    price: 3999,
    category: 'Clothing',
    brand: 'Levi',
    stock: 25,
    images: [{ public_id: 'prod_denim', url: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Silk Blend Cardigan',
    description: 'Luxuriously soft and lightweight, perfect for layering during transitional weather.',
    price: 4599,
    category: 'Clothing',
    brand: 'Elegance',
    stock: 35,
    images: [{ public_id: 'prod_cardi', url: 'https://images.unsplash.com/photo-1434389678369-182fc2409b30?q=80&w=800&auto=format&fit=crop' }]
  },
  // Shoes
  {
    name: 'Velocity Running Pro',
    description: 'Lightweight cushioning for maximum energy return and speed.',
    price: 7999,
    category: 'Shoes',
    brand: 'ActiveGear',
    stock: 45,
    images: [{ public_id: 'prod_9', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Classic Leather Boots',
    description: 'Handcrafted genuine leather boots built for durability and style.',
    price: 6499,
    category: 'Shoes',
    brand: 'Heritage',
    stock: 18,
    images: [{ public_id: 'prod_10', url: 'https://images.unsplash.com/photo-1621996659490-3275b4d0d951?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'High-Top Sneakers',
    description: 'Retro-inspired high-top sneakers with modern comforts and premium suede.',
    price: 5299,
    category: 'Shoes',
    brand: 'Nike',
    stock: 60,
    images: [{ public_id: 'prod_snks', url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop' }]
  },
  // Accessories
  {
    name: 'Minimalist Leather Wallet',
    description: 'Slim bifold wallet holding up to 8 cards with RFID blocking technology.',
    price: 1899,
    category: 'Accessories',
    brand: 'Carry',
    stock: 100,
    images: [{ public_id: 'prod_wal', url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop' }]
  },
  {
    name: 'Polarized Sunglasses',
    description: 'Classic aviator frames with 100% UV protection and polarized glare reduction.',
    price: 2499,
    category: 'Accessories',
    brand: 'RayBan',
    stock: 40,
    images: [{ public_id: 'prod_sun', url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop' }]
  },
  // Home
  {
    name: 'Aroma Diffuser Lamp',
    description: 'Ultrasonic essential oil diffuser integrated with warm ambient lighting.',
    price: 3299,
    category: 'Home',
    brand: 'ZenLiving',
    stock: 50,
    images: [{ public_id: 'prod_diff', url: 'https://images.unsplash.com/photo-1608501821300-4f99e58bba77?q=80&w=800&auto=format&fit=crop' }]
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      console.log('No admin found. Please create an admin first.');
      process.exit();
    }

    const preparedProducts = productsData.map(p => ({ ...p, user: admin._id }));

    // Optional: clear existing products if you want a fresh start
    await Product.deleteMany({});

    await Product.insertMany(preparedProducts);
    console.log('Data Seeded Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
