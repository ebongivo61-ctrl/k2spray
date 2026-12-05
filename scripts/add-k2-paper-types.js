const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/).forEach(l => {
  const m = l.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].trim();
});

const tiers = [
  { quantity: 1, price: 200 },
  { quantity: 2, price: 350 },
  { quantity: 3, price: 450 },
  { quantity: 4, price: 550 },
  { quantity: 5, price: 680 },
  { quantity: 10, price: 1200 },
];

const products = [
  {
    name: 'Liquid-Soaked Sheets',
    slug: 'liquid-soaked-k2-sheets',
    images: ['/images/home/k2-paper.jpg', '/images/k2-paper/k2-liquid-on-paper.jpg'],
    description: 'Liquid-Soaked Sheets are premium A4 sheets fully soaked in our high-strength liquid K2, then slow-dried so the liquid is absorbed evenly through the whole sheet.\n\nEach A4 sheet carries 25 ml (0.845 fl oz) of liquid K2. Once dry, the paper is odorless and colorless and looks like an ordinary sheet of paper. Every order ships in plain, unmarked, discreet packaging.\n\nAvailable in packs of 1, 2, 3, 4, 5 or 10 A4 sheets.',
    countInStock: 60,
    featured: true,
  },
  {
    name: 'Synthetic Cannabinoid-Infused Paper ("Jail Paper")',
    slug: 'synthetic-cannabinoid-infused-paper-jail-paper',
    images: ['/images/k2-paper/bizarro-k2-paper.jpg', '/images/k2-paper/c-liquid-k2-paper.webp'],
    description: 'Synthetic Cannabinoid-Infused Paper, widely known as "Jail Paper", is plain A4 paper infused with a concentrated synthetic cannabinoid blend.\n\nEach A4 sheet is infused with 25 ml (0.845 fl oz) of solution. The finished sheet is odorless, colorless and indistinguishable from regular paper. Every order ships in plain, unmarked, discreet packaging.\n\nAvailable in packs of 1, 2, 3, 4, 5 or 10 A4 sheets.',
    countInStock: 50,
    featured: true,
  },
  {
    name: 'Sprayed Paper',
    slug: 'sprayed-k2-paper',
    images: ['/images/k2-paper/k2-e-liquid-paper.jpg', '/images/k2-paper/diablo-k2-paper.webp'],
    description: 'Sprayed Paper is A4 paper evenly misted with our K2 liquid spray, giving a light, consistent coating across the whole sheet.\n\nEach A4 sheet is sprayed with 25 ml (0.845 fl oz) of liquid K2. The dried paper is odorless and colorless and looks like a normal sheet of paper. Every order ships in plain, unmarked, discreet packaging.\n\nAvailable in packs of 1, 2, 3, 4, 5 or 10 A4 sheets.',
    countInStock: 55,
    featured: false,
  },
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 20000 });
  const col = mongoose.connection.db.collection('products');
  for (const p of products) {
    const now = new Date();
    await col.updateOne(
      { slug: p.slug },
      {
        $set: { ...p, category: 'k2-paper-sheets', price: tiers[0].price, priceVariants: tiers, updatedAt: now },
        $setOnInsert: { rating: 5, numReviews: 0, reviews: [], createdAt: now },
      },
      { upsert: true }
    );
    console.log('saved:', p.name);
  }
  console.log('paper products in DB:', await col.countDocuments({ category: 'k2-paper-sheets' }));
  await mongoose.disconnect();
})().catch(e => { console.error(e.message); process.exit(1); });
