import type { Product } from '@/types';

export const MOCK_PRODUCTS: Product[] = [
  // Kurti Sets (1-10)
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `ks-${i + 1}`,
    name: i % 2 === 0 ? "Beige Floral Kurti Set with Dupatta" : "Royal Blue Silk Kurti Set",
    description: "A premium embroidered Kurti set featuring hand-worked details and a matching silk dupatta. Perfect for grand ethnic events.",
    price: 3499,
    discount_price: 2899,
    category: "Kurti Sets" as const,
    images: [
      `https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=800&auto=format&fit=crop`
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 15 + i,
    created_at: new Date().toISOString(),
  })),
  // Cord sets (11-20)
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `sr-${i + 11}`,
    name: i % 2 === 0 ? "Designer Cord Set" : "Cotton Cord Set",
    description: "Chic and comfortable cord set for the modern woman. Stylish silhouettes in premium fabrics.",
    price: 5999,
    discount_price: 4999,
    category: "Cord sets" as const,
    images: [
      `https://images.unsplash.com/photo-1610030469668-935142b96fe4?q=80&w=800&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=800&auto=format&fit=crop`
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 8 + i,
    created_at: new Date().toISOString(),
  })),
  // Kurtis (21-30)
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `ku-${i + 21}`,
    name: i % 2 === 0 ? "Daily Wear Cotton Kurti" : "Vibrant Printed Ethnic Kurti",
    description: "Comfortable and stylish cotton kurti for daily wear or casual outings. Breathable fabric with ethnic prints.",
    price: 1299,
    discount_price: 899,
    category: "Kurtis" as const,
    images: [
      `https://images.unsplash.com/photo-1609357940147-a7c59b052140?q=80&w=800&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1617175548993-e73795553ff1?q=80&w=800&auto=format&fit=crop`
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 25 + i,
    created_at: new Date().toISOString(),
  })),
  // Premium Kurtis (31-40)
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `ms-${i + 31}`,
    name: i % 2 === 0 ? "Premium Embroidered Kurti" : "Designer Handloom Kurti",
    description: "Authentic premium kurtis with elegant hand-worked details. Soft on the skin and high in quality.",
    price: 2499,
    category: "Premium Kurtis" as const,
    images: [
      `https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=800&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop`
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 12 + i,
    created_at: new Date().toISOString(),
  })),
  // 3 piece sets (41-50)
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `ss-${i + 41}`,
    name: i % 2 === 0 ? "Premium 3 Piece Set" : "Designer 3 Piece Suit",
    description: "Elegant 3 piece sets for festivals and weddings. Featuring heavy embroidery and premium stitching.",
    price: 4299,
    discount_price: 3499,
    category: "3 piece sets" as const,
    images: [
      `https://images.unsplash.com/photo-1622519407650-3d98b3952a8a?q=80&w=800&auto=format&fit=crop`,
      `https://images.unsplash.com/photo-1598501479155-90b4d45be326?q=80&w=800&auto=format&fit=crop`
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inventory: 10 + i,
    created_at: new Date().toISOString(),
  })),
];
