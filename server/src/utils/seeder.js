const dotenv = require('dotenv');
dotenv.config({ path: './.env' });
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

dotenv.config({ path: './.env' });

const productsData = [
  // Electronics
  { name: 'Quantum Pro Laptop', price: 95000, category: 'Electronics', brand: 'Quantix', stock: 15, description: 'High-performance laptop with 32GB RAM and 1TB SSD.' },
  { name: 'UltraSync Wireless Headphones', price: 12000, category: 'Electronics', brand: 'AudioPlus', stock: 50, description: 'Noise-cancelling over-ear headphones with 40h battery.' },
  { name: 'SmartEye 4K Camera', price: 45000, category: 'Electronics', brand: 'VisionPro', stock: 10, description: 'Compact mirrorless camera with AI autofocus.' },
  { name: 'PulseFit Smartwatch', price: 5000, category: 'Electronics', brand: 'Pulse', stock: 100, description: 'Fitness tracker with SpO2 and Heart Rate monitoring.' },
  
  // Gaming Components
  { name: 'Titan RTX 4090 GPU', price: 180000, category: 'Gaming Components', brand: 'NV-Power', stock: 5, description: 'Ultimate gaming performance with Ray Tracing.' },
  { name: 'Mechanical RGB Keyboard', price: 8000, category: 'Gaming Components', brand: 'KeyFlex', stock: 30, description: 'Tactile blue switches with customizable RGB lighting.' },
  { name: 'AeroStream PC Case', price: 12000, category: 'Gaming Components', brand: 'CaseCool', stock: 20, description: 'Mid-tower case with tempered glass and mesh front.' },
  { name: 'Ryzen 9 7950X CPU', price: 55000, category: 'Gaming Components', brand: 'PowerChip', stock: 12, description: '16-core flagship processor for creators and gamers.' },

  // Clothing
  { name: 'Urban Tech Hoodie', price: 2500, category: 'Clothing', brand: 'UrbanStyle', stock: 200, description: 'Water-resistant fabric with oversized fit.' },
  { name: 'Classic Denim Jacket', price: 3500, category: 'Clothing', brand: 'DenimCo', stock: 150, description: 'Timeless blue denim with sherpa lining.' },
  { name: 'ActiveDry Training Tee', price: 1200, category: 'Clothing', brand: 'SportFit', stock: 300, description: 'Moisture-wicking fabric for intense workouts.' },
  { name: 'Elite Chino Pants', price: 2800, category: 'Clothing', brand: 'UrbanStyle', stock: 100, description: 'Slim fit chinos with stretch cotton.' },

  // Shoes
  { name: 'SpeedRun Pro Sneakers', price: 8500, category: 'Shoes', brand: 'Velocity', stock: 80, description: 'Ultra-lightweight running shoes with carbon plate.' },
  { name: 'Leather Chelsea Boots', price: 6500, category: 'Shoes', brand: 'ClassicStep', stock: 45, description: 'Premium suede boots with elastic side panels.' },
  { name: 'CloudWalk Sandals', price: 1500, category: 'Shoes', brand: 'Comfort+', stock: 120, description: 'Soft foam footbed for all-day cushioning.' },

  // Home
  { name: 'Lumina Smart Lamp', price: 4500, category: 'Home', brand: 'Lumi', stock: 60, description: 'Voice-controlled RGB lamp with ambient effects.' },
  { name: 'Argo Ergonomic Chair', price: 18000, category: 'Home', brand: 'WorkEase', stock: 25, description: 'Full mesh office chair with lumbar support.' },
  { name: 'PureAir Purifier', price: 12000, category: 'Home', brand: 'Brethe', stock: 30, description: 'HEPA filter air purifier for large rooms.' },
];

const seedProducts = async () => {
  try {
    await prisma.$connect();
    console.log('Connected to MySQL via Prisma for seeding...');

    // Find an admin user to assign products to
    const adminUser = await prisma.user.findFirst({ where: { role: 'admin' } });
    if (!adminUser) {
      console.error('No admin user found. Create an admin first.');
      process.exit(1);
    }

    // Clear existing products optionally
    // await prisma.product.deleteMany();
    // console.log('Cleared existing products.');

    const UN_IMAGES = [
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511385553624-4b248e24af4e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587831990711-2eb26fcb7393?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615663245857-ac1a9a83d7fc?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527219525722-f9767a7f2884?q=80&w=800&auto=format&fit=crop'
    ];

    // Generate 100 products by cycling through and mutating names
    const finalProducts = [];
    for (let i = 0; i < 100; i++) {
        const base = productsData[i % productsData.length];
        
        finalProducts.push({
            name: `${base.name} v${Math.floor(i / productsData.length) + 1} - Model ${i + 1}`,
            description: base.description,
            price: base.price,
            category: base.category,
            brand: base.brand,
            stock: base.stock,
            images: [
                {
                    public_id: `seed_img_${i}`,
                    url: UN_IMAGES[i % UN_IMAGES.length]
                }
            ],
            userId: adminUser.id,
            ratings: Math.floor(Math.random() * 2) + 3.5, // 3.5 to 5.0
            numReviews: Math.floor(Math.random() * 50) + 5,
        });
    }

    // Insert new products
    await prisma.product.createMany({
      data: finalProducts
    });
    
    console.log('Successfully seeded 100 products!');

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedProducts();
