const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const UNSPLASH_IMAGES = {
  'Electronics': [
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511385553624-4b248e24af4e?q=80&w=800&auto=format&fit=crop'
  ],
  'Gaming Components': [
    'https://images.unsplash.com/photo-1587831990711-2eb26fcb7393?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1615663245857-ac1a9a83d7fc?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1527219525722-f9767a7f2884?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800&auto=format&fit=crop'
  ],
  'Clothing': [
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop'
  ],
  'Shoes': [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop'
  ],
  'Accessories': [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop'
  ],
  'Home': [
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583847268964-b28ce8f30e9c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=800&auto=format&fit=crop'
  ],
  'Other': [
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=800&auto=format&fit=crop'
  ]
};

const updateImages = async () => {
  try {
    await prisma.$connect();
    console.log('Connected to MySQL via Prisma for image update...');

    const products = await prisma.product.findMany();
    console.log(`Found ${products.length} products to update...`);

    let updatedCount = 0;
    for (let product of products) {
      const images = product.images || [];
      if (images.length === 0 || (images[0] && images[0].url && images[0].url.includes('placehold.co'))) {
        const categoryImages = UNSPLASH_IMAGES[product.category] || UNSPLASH_IMAGES['Other'];
        
        // Pick a pseudo-random image based on ID
        const charCodeSum = product.id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
        const imageIndex = charCodeSum % categoryImages.length;
        
        const newImages = [
          {
            public_id: `unsplash_${product.id}`,
            url: categoryImages[imageIndex]
          }
        ];
        
        await prisma.product.update({
          where: { id: product.id },
          data: { images: newImages }
        });
        updatedCount++;
      }
    }
    
    console.log(`Successfully updated ${updatedCount} products with high-quality unsplash photos!`);
    await prisma.$disconnect();
    process.exit();
  } catch (error) {
    console.error('Error updating images:', error);
    process.exit(1);
  }
};

updateImages();
