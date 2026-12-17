export type Category = "Mobiles" | "Earbuds" | "Watches" | "Chargers" | "Covers";

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  emoji: string;
  image: string;
  gradient: string;
  desc: string;
  specs: string[];
}

export const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Mobiles",
  "Earbuds",
  "Watches",
  "Chargers",
  "Covers",
];

export const PRODUCTS: Product[] = [
  {
    id: 1, name: "Galaxy A55 5G — 8GB / 256GB", category: "Mobiles",
    price: 118999, oldPrice: 134999, rating: 4.8, reviews: 214, badge: "Best Seller",
    emoji: "📱", gradient: "linear-gradient(145deg,#065f46,#0ea5a4)",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80",
    desc: "Super AMOLED 120Hz display, 50MP OIS camera aur 5000mAh battery. PTA approved, official warranty ke saath.",
    specs: ["6.6\" Super AMOLED 120Hz", "8GB RAM · 256GB Storage", "50MP OIS Camera", "5000mAh · 25W Fast Charge"],
  },
  {
    id: 2, name: "Redmi Note 13 Pro — 8GB / 256GB", category: "Mobiles",
    price: 74999, oldPrice: 84999, rating: 4.7, reviews: 386, badge: "Hot Deal",
    emoji: "📱", gradient: "linear-gradient(145deg,#7c2d12,#f59e0b)",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
    desc: "200MP camera, AMOLED display aur 67W turbo charging — is price me sab se zyada value.",
    specs: ["6.67\" AMOLED 120Hz", "8GB RAM · 256GB Storage", "200MP Camera", "67W Turbo Charging"],
  },
  {
    id: 3, name: "iPhone 13 — 128GB", category: "Mobiles",
    price: 189999, rating: 4.9, reviews: 158,
    emoji: "🍎", gradient: "linear-gradient(145deg,#111827,#475569)",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
    desc: "A15 Bionic chip, dual camera aur premium design. Sealed pack, PTA approved.",
    specs: ["6.1\" Super Retina XDR", "128GB Storage", "12MP Dual Camera", "Face ID · iOS"],
  },
  {
    id: 4, name: "Infinix Hot 40i — 8GB / 128GB", category: "Mobiles",
    price: 32999, oldPrice: 37999, rating: 4.5, reviews: 512, badge: "Budget King",
    emoji: "📱", gradient: "linear-gradient(145deg,#14532d,#22c55e)",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    desc: "Roz-marra istemal ke liye best budget phone — bari screen, achi battery, kam price.",
    specs: ["6.56\" 90Hz Display", "8GB RAM · 128GB Storage", "50MP Camera", "5000mAh Battery"],
  },
  {
    id: 5, name: "AirPods Pro Style Earbuds — ANC", category: "Earbuds",
    price: 4499, oldPrice: 6999, rating: 4.6, reviews: 927, badge: "Best Seller",
    emoji: "🎧", gradient: "linear-gradient(145deg,#0f766e,#2dd4bf)",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    desc: "Active noise cancellation, crystal-clear sound aur 30 ghante tak battery case ke saath.",
    specs: ["ANC + Transparency Mode", "Bluetooth 5.3", "30H Total Battery", "Touch Controls"],
  },
  {
    id: 6, name: "Gaming Earbuds — Low Latency", category: "Earbuds",
    price: 3499, oldPrice: 4999, rating: 4.5, reviews: 431,
    emoji: "🎮", gradient: "linear-gradient(145deg,#4c1d95,#a855f7)",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80",
    desc: "PUBG aur gaming ke liye 45ms low latency, RGB case aur deep bass sound.",
    specs: ["45ms Gaming Mode", "RGB Charging Case", "Deep Bass Drivers", "24H Battery"],
  },
  {
    id: 7, name: "Smart Watch Ultra — AMOLED", category: "Watches",
    price: 5999, oldPrice: 8999, rating: 4.7, reviews: 664, badge: "New",
    emoji: "⌚", gradient: "linear-gradient(145deg,#78350f,#facc15)",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    desc: "Bluetooth calling, heart-rate aur SpO2 tracking, 100+ sports modes — sab ek watch me.",
    specs: ["2.01\" AMOLED Display", "BT Calling", "Heart Rate + SpO2", "IP68 Waterproof"],
  },
  {
    id: 8, name: "Smart Watch Fit — Budget", category: "Watches",
    price: 2999, oldPrice: 4499, rating: 4.4, reviews: 289,
    emoji: "⌚", gradient: "linear-gradient(145deg,#164e63,#38bdf8)",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
    desc: "Fitness tracking aur notifications ke liye halki, stylish aur sasti smart watch.",
    specs: ["1.85\" HD Display", "Step + Sleep Tracking", "7-Day Battery", "100+ Watch Faces"],
  },
  {
    id: 9, name: "65W GaN Fast Charger — Type-C", category: "Chargers",
    price: 2799, oldPrice: 3999, rating: 4.8, reviews: 743, badge: "Best Seller",
    emoji: "⚡", gradient: "linear-gradient(145deg,#713f12,#eab308)",
    image: "https://images.unsplash.com/photo-1601524909162-ae8725290836?auto=format&fit=crop&w=800&q=80",
    desc: "Laptop aur mobile dono charge kare — chhota size, 65W super fast GaN technology.",
    specs: ["65W GaN Fast Charge", "USB-C + USB-A Ports", "Overheat Protection", "Braided Cable Free"],
  },
  {
    id: 10, name: "20000mAh Power Bank — 22.5W", category: "Chargers",
    price: 3999, oldPrice: 5499, rating: 4.6, reviews: 518,
    emoji: "🔋", gradient: "linear-gradient(145deg,#052e22,#059669)",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
    desc: "4-5 dafa phone charge, digital display aur fast charging — safar ke liye lazmi.",
    specs: ["20000mAh Capacity", "22.5W Fast Charge", "Digital Display", "2 Devices Ek Saath"],
  },
  {
    id: 11, name: "MagSafe Clear Cover — iPhone", category: "Covers",
    price: 1299, oldPrice: 1999, rating: 4.5, reviews: 356,
    emoji: "🛡️", gradient: "linear-gradient(145deg,#334155,#94a3b8)",
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80",
    desc: "Crystal clear, peela nahi padta, MagSafe magnetic ring ke saath drop protection.",
    specs: ["MagSafe Compatible", "Anti-Yellow Material", "Drop Protection", "All iPhone Models"],
  },
  {
    id: 12, name: "Leather Wallet Cover — Samsung", category: "Covers",
    price: 1599, rating: 4.4, reviews: 198,
    emoji: "👝", gradient: "linear-gradient(145deg,#451a03,#b45309)",
    image: "https://images.unsplash.com/photo-1541877944-ac82a091518a?auto=format&fit=crop&w=800&q=80",
    desc: "Premium leather feel, card slots aur stand feature — style aur protection ek saath.",
    specs: ["Premium Leather Feel", "3 Card Slots", "Kickstand Feature", "Samsung Models"],
  },
];

export const formatRs = (n: number) => "Rs " + n.toLocaleString("en-PK");
