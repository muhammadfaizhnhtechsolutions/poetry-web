export const defaultProducts = [
  {
    id: 'p-aurora-tote',
    name: 'Aurora Leather Tote',
    price: 198,
    category: 'Bags',
    stock: 24,
    rating: 4.8,
    featured: true,
    description:
      'Handcrafted full-grain leather tote with interior laptop sleeve and zip pocket. Designed for everyday versatility and durability.',
    image:
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
    colors: ['Cognac', 'Black', 'Olive'],
  },
  {
    id: 'p-noir-boots',
    name: 'Noir Chelsea Boots',
    price: 248,
    category: 'Footwear',
    stock: 18,
    rating: 4.9,
    featured: true,
    description:
      'Premium Italian leather boots with elastic side panels and stacked leather sole. A timeless silhouette built to last.',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
    colors: ['Jet Black', 'Earth Brown'],
  },
  {
    id: 'p-lumen-watch',
    name: 'Lumen Automatic Watch',
    price: 525,
    category: 'Accessories',
    stock: 12,
    rating: 4.7,
    featured: false,
    description:
      'Automatic movement timepiece with sapphire crystal, luminous dial, and interchangeable vegetable-tanned leather straps.',
    image:
      'https://images.unsplash.com/photo-1524594154908-edd360654066?auto=format&fit=crop&w=900&q=80',
    colors: ['Slate', 'Sand'],
  },
  {
    id: 'p-cascade-jacket',
    name: 'Cascade Field Jacket',
    price: 328,
    category: 'Apparel',
    stock: 30,
    rating: 4.6,
    featured: false,
    description:
      'Water-resistant cotton canvas jacket with removable insulated liner, hidden hood, and twelve functional pockets.',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    colors: ['Forest', 'Charcoal', 'Sandstone'],
  },
  {
    id: 'p-harbor-knit',
    name: 'Harbor Merino Crew',
    price: 168,
    category: 'Apparel',
    stock: 42,
    rating: 4.4,
    featured: true,
    description:
      'Mid-weight merino wool crewneck sweater with seamless construction and thermoregulating performance.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    colors: ['Maritime', 'Stone', 'Amber'],
  },
  {
    id: 'p-strata-pack',
    name: 'Strata Weekender Pack',
    price: 285,
    category: 'Bags',
    stock: 15,
    rating: 4.5,
    featured: false,
    description:
      'Modular travel pack with compression straps, 27L capacity, and weatherproof Cordura shell.',
    image:
      'https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&w=900&q=80',
    colors: ['Charcoal', 'Navy'],
  },
];

export const defaultOrders = [
  {
    id: 'o-1001',
    createdAt: '2025-11-10T15:32:00.000Z',
    status: 'Processing',
    subtotal: 248,
    tax: 21.08,
    total: 269.08,
    customer: {
      name: 'Alex Rivera',
      email: 'alex.rivera@example.com',
      address: '125 Market Street, Suite 7B, San Francisco, CA 94105',
    },
    items: [
      {
        productId: 'p-noir-boots',
        name: 'Noir Chelsea Boots',
        price: 248,
        quantity: 1,
      },
    ],
  },
  {
    id: 'o-1002',
    createdAt: '2025-11-09T09:18:00.000Z',
    status: 'Delivered',
    subtotal: 366,
    tax: 31.11,
    total: 397.11,
    customer: {
      name: 'Morgan Liu',
      email: 'morgan.liu@example.com',
      address: '408 Cedar Avenue, Portland, OR 97209',
    },
    items: [
      {
        productId: 'p-aurora-tote',
        name: 'Aurora Leather Tote',
        price: 198,
        quantity: 1,
      },
      {
        productId: 'p-harbor-knit',
        name: 'Harbor Merino Crew',
        price: 168,
        quantity: 1,
      },
    ],
  },
];

export const defaultState = {
  products: defaultProducts,
  cart: [],
  orders: defaultOrders,
};

export const STORAGE_KEY = 'aurora-collective-store';

