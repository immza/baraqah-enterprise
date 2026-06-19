// ─────────────────────────────────────────────────────────────
// PRODUCT CATALOG
//
// This is the file you'll touch most often. Each category holds
// a list of products. To add a product, copy an existing object
// inside that category's `products` array and edit the fields.
//
// IMAGES: drop product photos into /public/products/ and set
// `image` to "/products/your-file-name.jpg". Leave `image` as
// null to show a placeholder dome icon instead — useful while
// you're still photographing stock.
//
// The names and descriptions below are placeholders so the site
// has something to show. Swap them for your real products
// whenever you're ready — nothing else in the code needs to change.
// ─────────────────────────────────────────────────────────────

const categories = [
  {
    slug: 'attar-collection',
    name: 'Attar Collection',
    icon: 'Droplet',
    blurb:
      'Alcohol-free fragrances imported from Saudi Arabia, the UAE, Oman, Turkey and Malaysia — traditional ouds to modern blends.',
    products: [
      {
        id: 'oud-al-malaki',
        name: 'Oud Al Malaki',
        description: 'A deep, smoky oud blend layered with warm amber.',
        image: null,
      },
      {
        id: 'misk-al-haramain',
        name: 'Misk Al Haramain',
        description: 'Soft, powdery musk inspired by the scent of the two holy mosques.',
        image: null,
      },
      {
        id: 'rose-taif',
        name: 'Rose Ta\u2019if',
        description: 'Fresh Ta\u2019if rose petals distilled into a light, floral attar.',
        image: null,
      },
      {
        id: 'mukhallat-zafran',
        name: 'Mukhallat Zafran',
        description: 'Saffron-laced blend with notes of sandalwood and spice.',
        image: null,
      },
    ],
  },
  {
    slug: 'islamic-caps',
    name: 'Islamic Caps (Tupi/Kufi)',
    icon: 'CircleDot',
    blurb:
      'Handcrafted locally and imported from Malaysia, Pakistan and Turkey.',
    products: [
      {
        id: 'madani-kufi',
        name: 'Madani Kufi',
        description: 'Classic white embroidered kufi, hand-stitched locally.',
        image: null,
      },
      {
        id: 'istanbul-velvet-topi',
        name: 'Istanbul Velvet Topi',
        description: 'Imported Turkish velvet cap with fine gold threadwork.',
        image: null,
      },
      {
        id: 'malay-songkok',
        name: 'Malay Songkok',
        description: 'Structured songkok-style cap imported from Malaysia.',
        image: null,
      },
    ],
  },
  {
    slug: 'prayer-mats',
    name: 'Prayer Mats (Sajjadah)',
    icon: 'LandPlot',
    blurb:
      'Superior quality mats sourced from Turkey and China — elegant designs, comfortable materials, durable craftsmanship.',
    products: [
      {
        id: 'anatolian-weave-sajjadah',
        name: 'Anatolian Weave Sajjadah',
        description: 'Plush Turkish prayer mat with a traditional mihrab motif.',
        image: null,
      },
      {
        id: 'travel-fold-sajjadah',
        name: 'Travel-Fold Sajjadah',
        description: 'Lightweight, foldable mat built for travel.',
        image: null,
      },
      {
        id: 'velvet-comfort-sajjadah',
        name: 'Velvet Comfort Sajjadah',
        description: 'Extra-cushioned mat for long hours of prayer.',
        image: null,
      },
    ],
  },
  {
    slug: 'attar-bottles-accessories',
    name: 'Attar Bottles & Accessories',
    icon: 'FlaskConical',
    blurb:
      'Unique and decorative bottles imported from China, for personal and commercial use.',
    products: [
      {
        id: 'crystal-cut-attar-bottle',
        name: 'Crystal-Cut Attar Bottle',
        description: 'Faceted glass bottle with a brass rollerball cap.',
        image: null,
      },
      {
        id: 'mini-travel-vials',
        name: 'Mini Travel Attar Vials',
        description: 'Set of 6 pocket-sized vials for attar on the go.',
        image: null,
      },
      {
        id: 'engraved-oud-flask',
        name: 'Engraved Oud Flask',
        description: 'Decorative flask with traditional engraved detailing.',
        image: null,
      },
    ],
  },
  {
    slug: 'hijab-abaya-burqa',
    name: "Ladies\u2019 Hijab, Abaya & Burqa",
    icon: 'Sparkle',
    blurb:
      'Stylish, modest Islamic wear imported from Saudi Arabia (KSA) and the UAE.',
    products: [
      {
        id: 'khaleeji-abaya',
        name: 'Khaleeji Abaya',
        description: 'Flowing UAE-style abaya in breathable crepe.',
        image: null,
      },
      {
        id: 'chiffon-everyday-hijab',
        name: 'Chiffon Everyday Hijab',
        description: 'Lightweight chiffon hijab with an easy, all-day drape.',
        image: null,
      },
      {
        id: 'modest-closed-burqa',
        name: 'Modest Closed Burqa',
        description: 'Saudi-imported burqa, structured and fully modest.',
        image: null,
      },
    ],
  },
  {
    slug: 'alcohol-free-perfumes',
    name: 'Alcohol-Free Perfumes',
    icon: 'Flower2',
    blurb:
      'Premium halal perfumes imported from Saudi Arabia and the UAE, crafted for long-lasting wear.',
    products: [
      {
        id: 'noor-edp',
        name: 'Noor Eau De Parfum',
        description: 'A bright, long-lasting floral-oud blend.',
        image: null,
      },
      {
        id: 'layali-riyadh',
        name: 'Layali Riyadh',
        description: 'Warm amber and vanilla in an alcohol-free formulation.',
        image: null,
      },
      {
        id: 'misk-tahara',
        name: 'Misk Tahara',
        description: 'Clean, soft musk perfume for everyday wear.',
        image: null,
      },
    ],
  },
]

export default categories
