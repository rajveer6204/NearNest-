import { Shop, Product, SellerApplication, Category } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Grocery', icon: 'ShoppingCart', description: 'Grains, oils, pulses & daily essentials' },
  { id: '2', name: 'Fruits & Veggies', icon: 'Apple', description: 'Farm fresh produce & organic greens' },
  { id: '3', name: 'Dairy & Bakery', icon: 'Croissant', description: 'Fresh milk, artisan breads, curd & butter' },
  { id: '4', name: 'Food & Drinks', icon: 'Coffee', description: 'Ready to eat snacks & cold drinks' },
  { id: '5', name: 'Stationery', icon: 'BookOpen', description: 'School books, art supplies & pens' },
  { id: '6', name: 'Hardware', icon: 'Wrench', description: 'Tools, electricals & plumbing parts' },
  { id: '7', name: 'Household', icon: 'Home', description: 'Cleaning supplies & home essentials' },
  { id: '8', name: 'Electronics', icon: 'Laptop', description: 'Cables, chargers & audio gadgets' },
  { id: '9', name: 'Beauty & Care', icon: 'Sparkles', description: 'Skin care, cosmetics & grooming' },
  { id: '10', name: 'Clothing', icon: 'Shirt', description: 'Everyday apparel & tailoring' },
  { id: '11', name: 'Pharmacy', icon: 'PlusCircle', description: 'Medicines, first-aid & health supplies' },
  { id: '12', name: 'Others', icon: 'Grid', description: 'Local services & special shops' }
];

export const INITIAL_SHOPS: Shop[] = [
  {
    shopId: 's1',
    ownerUid: 'u2',
    shopName: 'Fresh Mart Grocery',
    category: 'Grocery',
    description: 'Fresh daily essentials, basmati rice, flour & packaged groceries right in your sector.',
    address: 'Shop 4, Main Market, Sector 12',
    latitude: 28.6189,
    longitude: 77.2140,
    isOpen: true,
    approvalStatus: 'APPROVED',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80'
  },
  {
    shopId: 's2',
    ownerUid: 'seller_pooja',
    shopName: 'Green Basket Organics',
    category: 'Fruits & Veggies',
    description: '100% farm-fresh seasonal vegetables, organic greens and crisp imported fruits.',
    address: 'Shop 12, Green Avenue, Sector 14',
    latitude: 28.6250,
    longitude: 77.2190,
    isOpen: true,
    approvalStatus: 'APPROVED',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80'
  },
  {
    shopId: 's3',
    ownerUid: 'seller_suresh',
    shopName: 'Daily Needs General Store',
    category: 'Household',
    description: 'Household hygiene, detergents, toiletries, utility goods and plastic wares.',
    address: '8/A Central Avenue Market',
    latitude: 28.6090,
    longitude: 77.2050,
    isOpen: true,
    approvalStatus: 'APPROVED',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=600&q=80'
  },
  {
    shopId: 's4',
    ownerUid: 'seller_kiran',
    shopName: 'Corner Bakery & Dairy',
    category: 'Dairy & Bakery',
    description: 'Freshly baked morning loaves, muffins, pure farm milk, paneer & artisan pastries.',
    address: 'Shop 1, Baker Street, Sector 12',
    latitude: 28.6210,
    longitude: 77.2210,
    isOpen: true,
    approvalStatus: 'APPROVED',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'
  },
  {
    shopId: 's5',
    ownerUid: 'seller_meena',
    shopName: 'City Books & Stationery',
    category: 'Stationery',
    description: 'Academic notebooks, office supplies, novels, pens and craft materials.',
    address: 'Shop 2, College Road, Sector 12',
    latitude: 28.6145,
    longitude: 77.2010,
    isOpen: true,
    approvalStatus: 'APPROVED',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80'
  },
  {
    shopId: 's6',
    ownerUid: 'seller_anil',
    shopName: 'Care 24/7 Pharmacy',
    category: 'Pharmacy',
    description: 'Essential prescription medicines, baby care, sanitizers and first aid supplies.',
    address: 'Shop 9, Hospital Road, Sector 12',
    latitude: 28.6160,
    longitude: 77.2180,
    isOpen: true,
    approvalStatus: 'APPROVED',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Fresh Mart Grocery (s1)
  {
    productId: 'p1',
    shopId: 's1',
    shopName: 'Fresh Mart Grocery',
    name: 'Fresh Toned Milk',
    category: 'Dairy & Bakery',
    description: 'Pasteurized homogenized milk with vitamins A & D.',
    price: 60,
    unit: '1 Litre',
    stockQuantity: 45,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80'
  },
  {
    productId: 'p2',
    shopId: 's1',
    shopName: 'Fresh Mart Grocery',
    name: 'Premium Basmati Rice',
    category: 'Grocery',
    description: 'Aromatic long-grain aged basmati rice for biryanis and everyday meals.',
    price: 135,
    unit: '1 kg',
    stockQuantity: 80,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80'
  },
  {
    productId: 'p3',
    shopId: 's1',
    shopName: 'Fresh Mart Grocery',
    name: 'Whole Wheat Atta',
    category: 'Grocery',
    description: '100% whole grain stone-ground chakki fresh wheat flour.',
    price: 240,
    unit: '5 kg',
    stockQuantity: 30,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1610450949065-2f913d87b925?auto=format&fit=crop&w=400&q=80'
  },
  {
    productId: 'p4',
    shopId: 's1',
    shopName: 'Fresh Mart Grocery',
    name: 'Pure Mustard Oil',
    category: 'Grocery',
    description: 'Cold-pressed traditional kachi ghani mustard oil for authentic cooking.',
    price: 165,
    unit: '1 Litre',
    stockQuantity: 25,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80'
  },

  // Green Basket Organics (s2)
  {
    productId: 'p5',
    shopId: 's2',
    shopName: 'Green Basket Organics',
    name: 'Farm Fresh Tomatoes',
    category: 'Fruits & Veggies',
    description: 'Locally grown red juicy tomatoes rich in vitamin C.',
    price: 40,
    unit: '1 kg',
    stockQuantity: 60,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb7?auto=format&fit=crop&w=400&q=80'
  },
  {
    productId: 'p6',
    shopId: 's2',
    shopName: 'Green Basket Organics',
    name: 'Fresh Spinach (Palak)',
    category: 'Fruits & Veggies',
    description: 'Crisp green farm-harvested spinach bundle, washed and cleaned.',
    price: 30,
    unit: '500g Bunch',
    stockQuantity: 40,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80'
  },
  {
    productId: 'p7',
    shopId: 's2',
    shopName: 'Green Basket Organics',
    name: 'Kashmiri Royal Apples',
    category: 'Fruits & Veggies',
    description: 'Crisp, sweet mountain apples freshly hand-picked.',
    price: 140,
    unit: '1 kg',
    stockQuantity: 35,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80'
  },

  // Corner Bakery (s4)
  {
    productId: 'p8',
    shopId: 's4',
    shopName: 'Corner Bakery & Dairy',
    name: 'Artisan Whole Wheat Bread',
    category: 'Dairy & Bakery',
    description: 'Freshly baked brown loaf with rolled oats topping, zero maida.',
    price: 50,
    unit: '400g Pack',
    stockQuantity: 20,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80'
  },
  {
    productId: 'p9',
    shopId: 's4',
    shopName: 'Corner Bakery & Dairy',
    name: 'Farm Fresh Paneer',
    category: 'Dairy & Bakery',
    description: 'Soft, melt-in-the-mouth cottage cheese made daily from pure whole cow milk.',
    price: 95,
    unit: '250g',
    stockQuantity: 18,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80'
  },

  // City Books & Stationery (s5)
  {
    productId: 'p10',
    shopId: 's5',
    shopName: 'City Books & Stationery',
    name: 'Classmate Spiral Notebook',
    category: 'Stationery',
    description: '300 pages unruled smooth bright paper with durable poly cover.',
    price: 110,
    unit: '1 Piece',
    stockQuantity: 50,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=400&q=80'
  }
];

export const INITIAL_APPLICATIONS: SellerApplication[] = [
  {
    id: 'app1',
    applicantName: 'Pooja Sharma',
    shopName: 'Green Basket Organics',
    category: 'Fruits & Veggies',
    phone: '+91 98765 11111',
    email: 'pooja.organic@example.com',
    address: 'Shop 12, Green Avenue, Sector 14, Delhi',
    description: 'Fresh organic produce and farm greens directly from farmers.',
    status: 'APPROVED',
    approvalId: 'NN-TEST-0001',
    applicationDate: '28 Nov 2026, 10:00 AM'
  },
  {
    id: 'app2',
    applicantName: 'Rakesh Kumar',
    shopName: 'Quick Hardware & Electricals',
    category: 'Hardware',
    phone: '+91 98765 22222',
    email: 'quick.hardware@example.com',
    address: 'Shop 5, Hardware Lane, Sector 12, Delhi',
    description: 'Quality construction tools, drill bits, wiring and home fittings.',
    status: 'PENDING',
    applicationDate: '29 Nov 2026, 11:30 AM'
  },
  {
    id: 'app3',
    applicantName: 'Suresh Gupta',
    shopName: 'Daily Needs General Store',
    category: 'Household',
    phone: '+91 98765 33333',
    email: 'fresh.valley@example.com',
    address: '8/A Central Avenue, Sector 10, Delhi',
    description: 'Household hygiene supplies and everyday essentials.',
    status: 'APPROVED',
    approvalId: 'NN-TEST-0002',
    applicationDate: '27 Nov 2026, 04:15 PM'
  }
];
