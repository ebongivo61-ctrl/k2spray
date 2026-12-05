const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/).forEach(l => {
  const m = l.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].trim();
});

const SOURCE = 'https://www.k2paperk2liquid.com/api/products?category=k2-paper-sheets';
const FIELDS = ['name', 'slug', 'category', 'images', 'description', 'price', 'priceVariants', 'countInStock', 'rating', 'numReviews', 'featured'];

(async () => {
  const res = await fetch(SOURCE);
  if (!res.ok) throw new Error(`Source API returned ${res.status}`);
  const live = await res.json();

  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 20000 });
  const col = mongoose.connection.db.collection('products');

  for (const p of live) {
    const doc = Object.fromEntries(FIELDS.filter(f => p[f] !== undefined).map(f => [f, p[f]]));
    doc.priceVariants = (doc.priceVariants || []).map(({ quantity, label, price }) => ({ quantity, label, price }));
    const now = new Date();
    await col.updateOne(
      { slug: doc.slug },
      { $set: { ...doc, updatedAt: now }, $setOnInsert: { reviews: [], createdAt: now } },
      { upsert: true }
    );
    const missing = (doc.images || []).filter(i => i.startsWith('/') && !fs.existsSync(path.join(__dirname, '..', 'public', i)));
    console.log(`${doc.name} | €${doc.price} | ${doc.priceVariants.length} tiers${missing.length ? ' | MISSING IMAGE ' + missing.join(',') : ''}`);
  }

  console.log('paper products in DB:', await col.countDocuments({ category: 'k2-paper-sheets' }));
  await mongoose.disconnect();
})().catch(e => { console.error(e.message); process.exit(1); });
