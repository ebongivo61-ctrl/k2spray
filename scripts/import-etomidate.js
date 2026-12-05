const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/).forEach(l => {
  const m = l.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].trim();
});

const IMAGE_BY_SLUG = {
  'etomidate-powder-pure': '/images/etomidate/etomidate-powder-pure.jpg',
  'etomidate-powder-research': '/images/etomidate/etomidate-powder-research.jpg',
  'research-grade-powder': '/images/etomidate/research-grade-powder.jpg',
  'medetomidine-powder': '/images/etomidate/medetomidine-powder.jpg',
  'tiletamine-powder': '/images/etomidate/tiletamine-powder.jpg',
  'spirochlorphine-r6890': '/images/etomidate/spirochlorphine-r6890.jpg',
};
const FEATURED = new Set(['etomidate-powder-pure', 'etomidate-powder-research']);
const grams = label => { const n = parseFloat(label); return /kg/i.test(label) ? n * 1000 : n; };

(async () => {
  const res = await fetch('https://www.etomidatesolution.com/api/products');
  if (!res.ok) throw new Error(`Source API returned ${res.status}`);
  const powders = (await res.json()).products.filter(p => p.category === 'powder');

  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 20000 });
  const col = mongoose.connection.db.collection('products');

  for (const p of powders) {
    const img = IMAGE_BY_SLUG[p.slug];
    const doc = {
      name: p.name,
      slug: p.slug,
      category: 'etomidate',
      images: img ? [img] : [],
      description: p.description + (p.specifications?.length
        ? '\n\nSpecifications:\n' + p.specifications.map(s => '- ' + s).join('\n') : ''),
      price: p.price,
      priceVariants: (p.sizes || []).map(s => ({ quantity: grams(s.label), label: s.label, price: s.price })),
      countInStock: p.inStock ? 50 : 0,
      featured: FEATURED.has(p.slug),
      updatedAt: new Date(),
    };
    const missing = doc.images.filter(i => !fs.existsSync(path.join(__dirname, '..', 'public', i)));
    if (missing.length) console.log('MISSING IMAGE:', p.slug, missing.join(','));
    await col.updateOne(
      { slug: doc.slug },
      { $set: doc, $setOnInsert: { rating: 5, numReviews: 0, reviews: [], createdAt: new Date() } },
      { upsert: true }
    );
    console.log(`${doc.name} | €${doc.price} | ${doc.priceVariants.map(v => v.label + '=€' + v.price).join(', ')}`);
  }

  console.log('etomidate in DB:', await col.countDocuments({ category: 'etomidate' }));
  await mongoose.disconnect();
})().catch(e => { console.error(e.message); process.exit(1); });
