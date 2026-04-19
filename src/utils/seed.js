require('dotenv').config();
const mongoose = require('mongoose');
const Product  = require('../models/Product');
const User     = require('../models/User');
const connectDB = require('../config/db');

const products = [
  {
    name: 'Abyssal Blue', slug: 'abyssal-blue',
    description: 'A crisp blend of deep-sea minerals, wild spirulina, and a whisper of yuzu.',
    price: 12.99, badge: 'signature',
    flavor_notes: ['Mineral', 'Citrus', 'Refreshing'],
    ingredients: ['Deep-sea minerals', 'Wild spirulina', 'Yuzu extract', 'Sparkling water'],
    stock: 200,
  },
  {
    name: 'Golden Tide', slug: 'golden-tide',
    description: 'Sun-warmed pineapple, organic turmeric, and golden marine extract.',
    price: 13.99, badge: 'new',
    flavor_notes: ['Tropical', 'Earthy', 'Vibrant'],
    ingredients: ['Pineapple juice', 'Organic turmeric', 'Marine extract', 'Sparkling water'],
    stock: 150,
  },
  {
    name: 'Midnight Surge', slug: 'midnight-surge',
    description: 'Activated charcoal, blackcurrant, and nocturnal sea herbs.',
    price: 15.99, badge: 'limited',
    flavor_notes: ['Bold', 'Berry', 'Dark'],
    ingredients: ['Activated charcoal', 'Blackcurrant', 'Sea herb blend', 'Still water'],
    stock: 80,
  },
  {
    name: 'Emerald Current', slug: 'emerald-current',
    description: 'Cold-pressed matcha from Japanese coastal farms with light sea salt and lychee.',
    price: 14.99, badge: 'signature',
    flavor_notes: ['Matcha', 'Floral', 'Clean'],
    ingredients: ['Coastal matcha', 'Sea salt', 'Lychee extract', 'Still water'],
    stock: 120,
  },
  {
    name: 'Coral Bloom', slug: 'coral-bloom',
    description: 'Hibiscus, rose water, and a delicate sea foam finish.',
    price: 12.99, badge: 'new',
    flavor_notes: ['Floral', 'Light', 'Delicate'],
    ingredients: ['Hibiscus', 'Rose water', 'Sea foam extract', 'Sparkling water'],
    stock: 180,
  },
  {
    name: 'Amber Storm', slug: 'amber-storm',
    description: 'Smoked ginger, raw Icelandic coastal honey, and sparkling water.',
    price: 15.99, badge: 'limited',
    flavor_notes: ['Spicy', 'Honey', 'Warming'],
    ingredients: ['Smoked ginger', 'Icelandic honey', 'Sparkling water'],
    stock: 60,
  },
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`✓ Seeded ${products.length} products`);

  // Create admin user if not exists
  const exists = await User.findOne({ email: 'admin@dorca.com' });
  if (!exists) {
    await User.create({ name: 'Admin', email: 'admin@dorca.com', password: 'admin123', role: 'admin' });
    console.log('✓ Admin user created: admin@dorca.com / admin123');
  }

  mongoose.disconnect();
};

seed().catch(err => { console.error(err); process.exit(1); });
