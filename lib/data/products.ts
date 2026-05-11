import { Product } from '@/lib/types'

export const products: Product[] = [
  // Women's Dresses
  {
    id: 'w-dress-1',
    slug: 'silk-midi-dress-black',
    name: 'Silk Midi Dress',
    description: 'Luxurious silk midi dress with a flattering A-line silhouette. Features a subtle V-neckline and flowing skirt that moves beautifully. Perfect for evening events or special occasions.',
    price: 289,
    compareAtPrice: 350,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'dresses',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Burgundy', hex: '#722F37' },
      { name: 'Navy', hex: '#000080' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
    tags: ['silk', 'midi', 'evening', 'elegant'],
    createdAt: '2024-01-15',
    featured: true,
  },
  {
    id: 'w-dress-2',
    slug: 'linen-summer-dress',
    name: 'Linen Summer Dress',
    description: 'Breathable linen dress perfect for warm days. Features adjustable straps and a relaxed fit that flatters every body type.',
    price: 145,
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'dresses',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Sand', hex: '#C2B280' },
      { name: 'Olive', hex: '#808000' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    rating: 4.6,
    reviewCount: 89,
    tags: ['linen', 'summer', 'casual'],
    createdAt: '2024-02-20',
    newArrival: true,
  },
  {
    id: 'w-dress-3',
    slug: 'velvet-cocktail-dress',
    name: 'Velvet Cocktail Dress',
    description: 'Stunning velvet cocktail dress with a modern cut. The rich fabric catches the light beautifully, making it perfect for evening events.',
    price: 225,
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'dresses',
    colors: [
      { name: 'Emerald', hex: '#50C878' },
      { name: 'Burgundy', hex: '#722F37' },
    ],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    rating: 4.9,
    reviewCount: 67,
    tags: ['velvet', 'cocktail', 'party'],
    createdAt: '2024-01-10',
    featured: true,
  },

  // Women's Tops
  {
    id: 'w-top-1',
    slug: 'cashmere-sweater-cream',
    name: 'Cashmere Crew Neck Sweater',
    description: 'Ultra-soft cashmere sweater in a classic crew neck style. A timeless piece that elevates any outfit.',
    price: 195,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'tops',
    colors: [
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Grey', hex: '#808080' },
      { name: 'Black', hex: '#000000' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.7,
    reviewCount: 203,
    tags: ['cashmere', 'sweater', 'luxury'],
    createdAt: '2024-01-05',
  },
  {
    id: 'w-top-2',
    slug: 'silk-blouse-ivory',
    name: 'Silk Button-Down Blouse',
    description: 'Elegant silk blouse with a relaxed fit. Features mother-of-pearl buttons and a slightly oversized silhouette.',
    price: 175,
    images: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'tops',
    colors: [
      { name: 'Ivory', hex: '#FFFFF0' },
      { name: 'Blush', hex: '#DE5D83' },
      { name: 'Sky Blue', hex: '#87CEEB' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    rating: 4.5,
    reviewCount: 156,
    tags: ['silk', 'blouse', 'elegant'],
    createdAt: '2024-02-01',
    newArrival: true,
  },
  {
    id: 'w-top-3',
    slug: 'cotton-tee-white',
    name: 'Essential Cotton Tee',
    description: 'Perfect everyday tee made from premium organic cotton. A wardrobe staple with a flattering cut.',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'tops',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Grey', hex: '#808080' },
      { name: 'Navy', hex: '#000080' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.4,
    reviewCount: 412,
    tags: ['cotton', 'basic', 'essential'],
    createdAt: '2024-01-01',
  },

  // Women's Pants
  {
    id: 'w-pants-1',
    slug: 'high-waist-trousers',
    name: 'High-Waist Tailored Trousers',
    description: 'Sophisticated high-waist trousers with a wide leg. Perfect for the office or a polished casual look.',
    price: 165,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'pants',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Navy', hex: '#000080' },
    ],
    sizes: ['24', '25', '26', '27', '28', '29', '30'],
    inStock: true,
    rating: 4.6,
    reviewCount: 178,
    tags: ['tailored', 'high-waist', 'office'],
    createdAt: '2024-01-20',
    featured: true,
  },
  {
    id: 'w-pants-2',
    slug: 'slim-fit-jeans',
    name: 'Slim Fit Vintage Wash Jeans',
    description: 'Classic slim fit jeans with a vintage wash. Made from premium Japanese denim for lasting quality.',
    price: 128,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'pants',
    colors: [
      { name: 'Light Wash', hex: '#A4C8E1' },
      { name: 'Medium Wash', hex: '#5B8BA0' },
      { name: 'Dark Wash', hex: '#1B4D6B' },
    ],
    sizes: ['24', '25', '26', '27', '28', '29', '30'],
    inStock: true,
    rating: 4.7,
    reviewCount: 289,
    tags: ['jeans', 'denim', 'slim'],
    createdAt: '2024-02-10',
  },

  // Women's Outerwear
  {
    id: 'w-outerwear-1',
    slug: 'wool-blend-coat',
    name: 'Wool Blend Overcoat',
    description: 'Timeless wool blend overcoat with a tailored fit. Features notch lapels and a double-breasted closure.',
    price: 425,
    compareAtPrice: 525,
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'outerwear',
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Black', hex: '#000000' },
      { name: 'Grey', hex: '#808080' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    rating: 4.9,
    reviewCount: 92,
    tags: ['wool', 'coat', 'winter'],
    createdAt: '2024-01-08',
    featured: true,
  },
  {
    id: 'w-outerwear-2',
    slug: 'leather-jacket-black',
    name: 'Classic Leather Biker Jacket',
    description: 'Iconic leather biker jacket crafted from buttery soft lambskin. A wardrobe essential that only gets better with age.',
    price: 495,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
    ],
    category: 'women',
    subcategory: 'outerwear',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#964B00' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    rating: 4.8,
    reviewCount: 156,
    tags: ['leather', 'jacket', 'biker'],
    createdAt: '2024-01-12',
  },

  // Men's Shirts
  {
    id: 'm-shirt-1',
    slug: 'oxford-button-down',
    name: 'Oxford Button-Down Shirt',
    description: 'Classic oxford shirt with a modern slim fit. Made from premium cotton with a soft hand feel.',
    price: 95,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
    ],
    category: 'men',
    subcategory: 'shirts',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Light Blue', hex: '#ADD8E6' },
      { name: 'Pink', hex: '#FFC0CB' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    rating: 4.6,
    reviewCount: 234,
    tags: ['oxford', 'button-down', 'classic'],
    createdAt: '2024-01-18',
    featured: true,
  },
  {
    id: 'm-shirt-2',
    slug: 'linen-camp-collar',
    name: 'Linen Camp Collar Shirt',
    description: 'Relaxed linen shirt with a retro-inspired camp collar. Perfect for warm weather and casual occasions.',
    price: 85,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    ],
    category: 'men',
    subcategory: 'shirts',
    colors: [
      { name: 'Sage', hex: '#9DC183' },
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Navy', hex: '#000080' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.5,
    reviewCount: 167,
    tags: ['linen', 'camp-collar', 'summer'],
    createdAt: '2024-02-05',
    newArrival: true,
  },

  // Men's T-Shirts
  {
    id: 'm-tshirt-1',
    slug: 'pima-cotton-tee',
    name: 'Pima Cotton Crew Neck Tee',
    description: 'Premium Pima cotton t-shirt with exceptional softness. A perfectly tailored fit for everyday wear.',
    price: 55,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    ],
    category: 'men',
    subcategory: 't-shirts',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Grey Heather', hex: '#9E9E9E' },
      { name: 'Navy', hex: '#000080' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    rating: 4.7,
    reviewCount: 523,
    tags: ['pima', 'cotton', 'basic'],
    createdAt: '2024-01-02',
  },
  {
    id: 'm-tshirt-2',
    slug: 'graphic-tee-vintage',
    name: 'Vintage Graphic Tee',
    description: 'Soft cotton tee featuring an original vintage-inspired graphic. Pre-washed for a lived-in feel.',
    price: 48,
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80',
    ],
    category: 'men',
    subcategory: 't-shirts',
    colors: [
      { name: 'Faded Black', hex: '#3D3D3D' },
      { name: 'Washed Blue', hex: '#6B8E9B' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.4,
    reviewCount: 198,
    tags: ['graphic', 'vintage', 'casual'],
    createdAt: '2024-02-15',
    newArrival: true,
  },

  // Men's Pants
  {
    id: 'm-pants-1',
    slug: 'chino-pants-classic',
    name: 'Classic Chino Pants',
    description: 'Versatile chino pants with a modern slim fit. Made from stretch cotton for comfort and movement.',
    price: 98,
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
    ],
    category: 'men',
    subcategory: 'pants',
    colors: [
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Navy', hex: '#000080' },
      { name: 'Olive', hex: '#808000' },
      { name: 'Grey', hex: '#808080' },
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    inStock: true,
    rating: 4.5,
    reviewCount: 345,
    tags: ['chino', 'classic', 'versatile'],
    createdAt: '2024-01-22',
  },
  {
    id: 'm-pants-2',
    slug: 'selvedge-denim-jeans',
    name: 'Selvedge Denim Jeans',
    description: 'Premium selvedge denim jeans crafted in Japan. The raw denim will develop a unique patina over time.',
    price: 185,
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
    ],
    category: 'men',
    subcategory: 'pants',
    colors: [
      { name: 'Raw Indigo', hex: '#3F5277' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    inStock: true,
    rating: 4.8,
    reviewCount: 156,
    tags: ['selvedge', 'denim', 'premium'],
    createdAt: '2024-01-15',
    featured: true,
  },

  // Men's Suits & Blazers
  {
    id: 'm-suit-1',
    slug: 'wool-blazer-navy',
    name: 'Italian Wool Blazer',
    description: 'Impeccably tailored blazer in fine Italian wool. Half-canvassed construction for a refined drape.',
    price: 395,
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    ],
    category: 'men',
    subcategory: 'suits',
    colors: [
      { name: 'Navy', hex: '#000080' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['36', '38', '40', '42', '44', '46'],
    inStock: true,
    rating: 4.9,
    reviewCount: 78,
    tags: ['wool', 'blazer', 'italian'],
    createdAt: '2024-01-10',
    featured: true,
  },

  // Men's Outerwear
  {
    id: 'm-outerwear-1',
    slug: 'quilted-field-jacket',
    name: 'Quilted Field Jacket',
    description: 'Versatile field jacket with quilted lining. Features multiple pockets and a weather-resistant outer shell.',
    price: 275,
    images: [
      'https://images.unsplash.com/photo-1544923246-77307dd628b9?w=800&q=80',
    ],
    category: 'men',
    subcategory: 'outerwear',
    colors: [
      { name: 'Olive', hex: '#808000' },
      { name: 'Navy', hex: '#000080' },
      { name: 'Black', hex: '#000000' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.7,
    reviewCount: 134,
    tags: ['quilted', 'field', 'jacket'],
    createdAt: '2024-01-25',
  },
  {
    id: 'm-outerwear-2',
    slug: 'cashmere-topcoat',
    name: 'Cashmere Blend Topcoat',
    description: 'Luxurious topcoat in a cashmere-wool blend. Timeless design with a modern slim silhouette.',
    price: 595,
    compareAtPrice: 750,
    images: [
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1e?w=800&q=80',
    ],
    category: 'men',
    subcategory: 'outerwear',
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.9,
    reviewCount: 45,
    tags: ['cashmere', 'topcoat', 'luxury'],
    createdAt: '2024-01-05',
    featured: true,
  },

  // Accessories - Bags
  {
    id: 'acc-bag-1',
    slug: 'leather-tote-bag',
    name: 'Structured Leather Tote',
    description: 'Elegant structured tote in full-grain leather. Spacious interior with organizational pockets.',
    price: 345,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    ],
    category: 'accessories',
    subcategory: 'bags',
    colors: [
      { name: 'Tan', hex: '#D2B48C' },
      { name: 'Black', hex: '#000000' },
      { name: 'Burgundy', hex: '#722F37' },
    ],
    sizes: ['One Size'],
    inStock: true,
    rating: 4.8,
    reviewCount: 189,
    tags: ['leather', 'tote', 'work'],
    createdAt: '2024-01-14',
    featured: true,
  },
  {
    id: 'acc-bag-2',
    slug: 'crossbody-bag-mini',
    name: 'Mini Crossbody Bag',
    description: 'Compact crossbody bag perfect for essentials. Features an adjustable strap and secure closure.',
    price: 165,
    images: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80',
    ],
    category: 'accessories',
    subcategory: 'bags',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Forest', hex: '#228B22' },
    ],
    sizes: ['One Size'],
    inStock: true,
    rating: 4.6,
    reviewCount: 234,
    tags: ['crossbody', 'mini', 'casual'],
    createdAt: '2024-02-08',
    newArrival: true,
  },

  // Accessories - Jewelry
  {
    id: 'acc-jewelry-1',
    slug: 'gold-hoop-earrings',
    name: 'Gold Vermeil Hoop Earrings',
    description: 'Classic hoop earrings in 18k gold vermeil. The perfect everyday accessory.',
    price: 85,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    ],
    category: 'accessories',
    subcategory: 'jewelry',
    colors: [
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Silver', hex: '#C0C0C0' },
    ],
    sizes: ['Small', 'Medium', 'Large'],
    inStock: true,
    rating: 4.7,
    reviewCount: 312,
    tags: ['gold', 'hoops', 'earrings'],
    createdAt: '2024-01-20',
  },
  {
    id: 'acc-jewelry-2',
    slug: 'chain-necklace-layered',
    name: 'Layered Chain Necklace Set',
    description: 'Set of three delicate chain necklaces designed to be worn together or separately.',
    price: 125,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
    ],
    category: 'accessories',
    subcategory: 'jewelry',
    colors: [
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Silver', hex: '#C0C0C0' },
    ],
    sizes: ['One Size'],
    inStock: true,
    rating: 4.5,
    reviewCount: 178,
    tags: ['chain', 'layered', 'necklace'],
    createdAt: '2024-02-12',
    newArrival: true,
  },

  // Accessories - Watches
  {
    id: 'acc-watch-1',
    slug: 'minimalist-watch-leather',
    name: 'Minimalist Leather Watch',
    description: 'Clean, minimalist watch with a genuine leather strap. Swiss movement for precision timekeeping.',
    price: 225,
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80',
    ],
    category: 'accessories',
    subcategory: 'watches',
    colors: [
      { name: 'Black/Silver', hex: '#000000' },
      { name: 'Brown/Gold', hex: '#964B00' },
    ],
    sizes: ['One Size'],
    inStock: true,
    rating: 4.8,
    reviewCount: 156,
    tags: ['minimalist', 'leather', 'swiss'],
    createdAt: '2024-01-08',
    featured: true,
  },

  // Shoes - Sneakers
  {
    id: 'shoes-sneaker-1',
    slug: 'leather-low-top-sneaker',
    name: 'Leather Low-Top Sneaker',
    description: 'Premium leather sneaker with a clean, minimalist design. Features a cushioned insole for all-day comfort.',
    price: 175,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
    ],
    category: 'shoes',
    subcategory: 'sneakers',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
      { name: 'Navy', hex: '#000080' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    inStock: true,
    rating: 4.7,
    reviewCount: 423,
    tags: ['leather', 'low-top', 'minimalist'],
    createdAt: '2024-01-12',
    featured: true,
  },
  {
    id: 'shoes-sneaker-2',
    slug: 'running-sneaker-performance',
    name: 'Performance Running Sneaker',
    description: 'Lightweight running sneaker engineered for performance. Responsive cushioning and breathable mesh upper.',
    price: 145,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    ],
    category: 'shoes',
    subcategory: 'sneakers',
    colors: [
      { name: 'Grey/Orange', hex: '#808080' },
      { name: 'Black/White', hex: '#000000' },
      { name: 'Blue/White', hex: '#0000FF' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12', '13'],
    inStock: true,
    rating: 4.6,
    reviewCount: 567,
    tags: ['running', 'performance', 'athletic'],
    createdAt: '2024-02-01',
    newArrival: true,
  },

  // Shoes - Boots
  {
    id: 'shoes-boot-1',
    slug: 'chelsea-boot-leather',
    name: 'Leather Chelsea Boot',
    description: 'Classic Chelsea boot in smooth calfskin leather. Elastic side panels for easy on/off and a sleek silhouette.',
    price: 295,
    images: [
      'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80',
    ],
    category: 'shoes',
    subcategory: 'boots',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#964B00' },
      { name: 'Tan', hex: '#D2B48C' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    inStock: true,
    rating: 4.8,
    reviewCount: 234,
    tags: ['chelsea', 'leather', 'classic'],
    createdAt: '2024-01-18',
    featured: true,
  },
  {
    id: 'shoes-boot-2',
    slug: 'ankle-boot-suede',
    name: 'Suede Ankle Boot',
    description: 'Sophisticated suede ankle boot with a block heel. Perfect for transitioning between seasons.',
    price: 245,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
    ],
    category: 'shoes',
    subcategory: 'boots',
    colors: [
      { name: 'Taupe', hex: '#483C32' },
      { name: 'Black', hex: '#000000' },
      { name: 'Cognac', hex: '#9A463D' },
    ],
    sizes: ['5', '6', '7', '8', '9', '10'],
    inStock: true,
    rating: 4.6,
    reviewCount: 189,
    tags: ['suede', 'ankle', 'heel'],
    createdAt: '2024-02-10',
    newArrival: true,
  },

  // Shoes - Heels
  {
    id: 'shoes-heel-1',
    slug: 'stiletto-pump-classic',
    name: 'Classic Stiletto Pump',
    description: 'Timeless stiletto pump in glossy patent leather. The perfect finishing touch for any elegant outfit.',
    price: 265,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
    ],
    category: 'shoes',
    subcategory: 'heels',
    colors: [
      { name: 'Black Patent', hex: '#000000' },
      { name: 'Nude', hex: '#E3BC9A' },
      { name: 'Red', hex: '#FF0000' },
    ],
    sizes: ['5', '6', '7', '8', '9', '10'],
    inStock: true,
    rating: 4.7,
    reviewCount: 145,
    tags: ['stiletto', 'pump', 'patent'],
    createdAt: '2024-01-25',
  },

  // Shoes - Loafers
  {
    id: 'shoes-loafer-1',
    slug: 'penny-loafer-leather',
    name: 'Classic Penny Loafer',
    description: 'Traditional penny loafer crafted from polished calfskin. A versatile shoe for both casual and dressed-up occasions.',
    price: 225,
    images: [
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80',
    ],
    category: 'shoes',
    subcategory: 'loafers',
    colors: [
      { name: 'Burgundy', hex: '#722F37' },
      { name: 'Black', hex: '#000000' },
      { name: 'Tan', hex: '#D2B48C' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    inStock: true,
    rating: 4.8,
    reviewCount: 198,
    tags: ['penny', 'loafer', 'classic'],
    createdAt: '2024-01-30',
    featured: true,
  },

  // Sale Items
  {
    id: 'sale-1',
    slug: 'summer-dress-floral',
    name: 'Floral Print Summer Dress',
    description: 'Breezy summer dress with a beautiful floral print. Flattering wrap style with adjustable ties.',
    price: 89,
    compareAtPrice: 145,
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
    ],
    category: 'sale',
    subcategory: 'dresses',
    colors: [
      { name: 'Blue Floral', hex: '#6495ED' },
      { name: 'Pink Floral', hex: '#FFB6C1' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    rating: 4.4,
    reviewCount: 87,
    tags: ['floral', 'summer', 'wrap'],
    createdAt: '2023-06-15',
  },
  {
    id: 'sale-2',
    slug: 'denim-jacket-classic',
    name: 'Classic Denim Jacket',
    description: 'Timeless denim jacket in a medium wash. A wardrobe staple that goes with everything.',
    price: 95,
    compareAtPrice: 145,
    images: [
      'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800&q=80',
    ],
    category: 'sale',
    subcategory: 'outerwear',
    colors: [
      { name: 'Medium Wash', hex: '#5B8BA0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    rating: 4.6,
    reviewCount: 234,
    tags: ['denim', 'jacket', 'classic'],
    createdAt: '2023-08-20',
  },
  {
    id: 'sale-3',
    slug: 'knit-cardigan-oversized',
    name: 'Oversized Knit Cardigan',
    description: 'Cozy oversized cardigan in a chunky knit. Perfect for layering on cool days.',
    price: 79,
    compareAtPrice: 125,
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    ],
    category: 'sale',
    subcategory: 'tops',
    colors: [
      { name: 'Oatmeal', hex: '#F5DEB3' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['S/M', 'M/L'],
    inStock: true,
    rating: 4.5,
    reviewCount: 156,
    tags: ['knit', 'cardigan', 'cozy'],
    createdAt: '2023-09-10',
  },
]

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductsBySubcategory(category: string, subcategory: string): Product[] {
  return products.filter((p) => p.category === category && p.subcategory === subcategory)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival)
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price)
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags.some((t) => t.toLowerCase().includes(lowerQuery)) ||
      p.category.toLowerCase().includes(lowerQuery)
  )
}
