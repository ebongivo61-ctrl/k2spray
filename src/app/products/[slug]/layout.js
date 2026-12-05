import dbConnect from '@/lib/utils/db';
import Product from '@/models/Product';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.k2paperk2spray.com';

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const conn = await dbConnect();
    if (!conn) return {};
    const product = await Product.findOne({ slug }).select('name description category priceVariants images').lean();

    if (!product) {
      return {
        title: 'Product Not Found | K2PaperK2Spray',
        description: 'The product you are looking for could not be found.',
      };
    }

    const startingPrice = product.priceVariants?.[0]?.price;
    const priceText = startingPrice ? ` Starting from \u20AC${startingPrice}.` : '';
    const shortDesc = product.description
      ? product.description.slice(0, 155).replace(/\n/g, ' ').trim() + '…'
      : `Buy ${product.name} online at K2PaperK2Spray — premium quality with discreet shipping.${priceText}`;

    const image = product.images?.[0]
      ? (product.images[0].startsWith('http') ? product.images[0] : `${BASE_URL}${product.images[0]}`)
      : `${BASE_URL}/images/home/k2-paper.jpg`;
    const categoryKeywords = [product.category, product.category + ' for sale', 'buy ' + product.category].filter(Boolean);

    return {
      metadataBase: new URL(BASE_URL),
      title: `Buy ${product.name} Online | K2PaperK2Spray`,
      description: shortDesc,
      keywords: [
        product.name,
        product.name.toLowerCase() + ' for sale',
        'buy ' + product.name.toLowerCase(),
        ...categoryKeywords,
        'k2 paper sheets',
        'k2 liquid spray',
        'k2 powder',
        'k2 spice',
        'etomidate',
        'etomidate powder',
        'K2PaperK2Spray',
        'buy k2 online',
      ],
      alternates: {
        canonical: `/products/${slug}`,
      },
      openGraph: {
        title: `${product.name} | K2PaperK2Spray`,
        description: shortDesc,
        url: `/products/${slug}`,
        type: 'website',
        images: [
          {
            url: image,
            width: 1200,
            height: 630,
            alt: product.name,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${product.name} | K2PaperK2Spray`,
        description: shortDesc,
        images: [image],
      },
    };
  } catch {
    return {
      title: 'K2PaperK2Spray | K2 Paper, Spray & Powder',
      description: 'Premium K2 paper sheets, liquid spray and powder — discreet worldwide shipping.',
    };
  }
}

export default async function ProductLayout({ children, params }) {
  const { slug } = await params;
  let schemas = [];

  try {
    const conn = await dbConnect();
    if (conn) {
      const product = await Product.findOne({ slug })
        .select('name description category price priceVariants images countInStock rating numReviews')
        .lean();

      if (product) {
        const startingPrice = product.priceVariants?.[0]?.price ?? product.price ?? 0;
        const image = product.images?.[0]
          ? (product.images[0].startsWith('http') ? product.images[0] : `${BASE_URL}${product.images[0]}`)
          : `${BASE_URL}/images/home/k2-paper.jpg`;

        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: (product.description || '').slice(0, 500),
          image,
          brand: { '@type': 'Brand', name: 'K2PaperK2Spray' },
          offers: {
            '@type': 'Offer',
            price: startingPrice,
            priceCurrency: 'EUR',
            availability: product.countInStock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            url: `${BASE_URL}/products/${slug}`,
          },
          ...(product.rating ? {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: product.rating,
              reviewCount: product.numReviews || 1,
            },
          } : {}),
        });

        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${BASE_URL}/products` },
            { '@type': 'ListItem', position: 3, name: product.name, item: `${BASE_URL}/products/${slug}` },
          ],
        });
      }
    }
  } catch {}

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      {children}
    </>
  );
}
