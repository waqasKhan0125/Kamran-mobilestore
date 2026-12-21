"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, Product, formatRs } from "@/data/products";

const WHATSAPP = "923329247214";
const DELIVERY = 250;
const FREE_DELIVERY_OVER = 5000;

type Cart = Record<number, number>;
type Lang = "en" | "ur";

const T = {
  en: {
    topbar: "FREE delivery on orders over Rs 5,000 · Cash on Delivery available",
    search: "Search mobiles, earbuds, watches…",
    cart: "Cart",
    kicker: "Pakistan's own mobile store",
    hero1: "Latest mobiles,",
    hero2: "lowest prices.",
    lead: "PTA approved phones, earbuds, smart watches and accessories — order from home, pay on delivery.",
    shop: "Start Shopping ↓",
    whatsapp: "WhatsApp Us",
    trust: ["PTA Approved", "Fast Delivery", "Cash on Delivery", "7-Day Replacement"],
    cats: { All: "🛍️ All", Mobiles: "Mobiles", Earbuds: "Earbuds", Watches: "Watches", Chargers: "Chargers", Covers: "Covers" },
    sortPopular: "Most popular", sortLow: "Price: low → high", sortHigh: "Price: high → low", sortRating: "Rating",
    addCart: "Add to Cart",
    reviews: "reviews",
    empty: "No product found — try a different search 🔍",
    flash: "Flash Sale ends in",
    why: "Why Kamran Mobile Store?",
    whyCards: [
      ["01", "PTA Approved", "Every phone with official warranty and PTA approval."],
      ["02", "Cash on Delivery", "Check the product first, then pay. Zero risk."],
      ["03", "Fast Delivery", "2-3 days across Pakistan, free over Rs 5,000."],
      ["04", "7-Day Replacement", "Any issue? Replacement within 7 days."],
    ],
    testimonials: "What customers say",
    newsletter: "Get offers first!",
    newsletterSub: "New deals and discounts, straight to your WhatsApp.",
    subscribe: "Subscribe",
    yourCart: "Your Cart",
    cartEmpty: "Cart is empty — add something 🛍️",
    subtotal: "Subtotal", delivery: "Delivery", free: "FREE", total: "Total",
    checkout: "Checkout →",
    orderWhatsApp: "💬 Order on WhatsApp",
    cod: "Payment on delivery (Cash on Delivery)",
    added: "added to cart",
    fillDetails: "⚠️ Please fill all details first",
    name: "Your name", phone: "Mobile number (03xx-xxxxxxx)", city: "City", address: "Full address",
  },
  ur: {
    topbar: "5,000 روپے سے زیادہ آرڈر پر مفت ڈیلیوری · کیش آن ڈیلیوری دستیاب",
    search: "موبائل، ایئربڈز، واچ تلاش کریں…",
    cart: "ٹوکری",
    kicker: "پاکستان کا اپنا موبائل اسٹور",
    hero1: "جدید موبائل،",
    hero2: "سب سے کم قیمت۔",
    lead: "پی ٹی اے منظور شدہ فون، ایئربڈز، اسمارٹ واچ اور لوازمات — گھر بیٹھے آرڈر کریں، پیسے ڈیلیوری پر دیں۔",
    shop: "خریداری شروع کریں ↓",
    whatsapp: "واٹس ایپ کریں",
    trust: ["پی ٹی اے منظور شدہ", "تیز ڈیلیوری", "کیش آن ڈیلیوری", "7 دن تبدیلی"],
    cats: { All: "🛍️ سب", Mobiles: "موبائل", Earbuds: "ایئربڈز", Watches: "واچ", Chargers: "چارجر", Covers: "کور" },
    sortPopular: "سب سے مقبول", sortLow: "قیمت: کم → زیادہ", sortHigh: "قیمت: زیادہ → کم", sortRating: "ریٹنگ",
    addCart: "ٹوکری میں ڈالیں",
    reviews: "جائزے",
    empty: "کوئی پروڈکٹ نہیں ملا — تلاش بدل کر دیکھیں 🔍",
    flash: "فلیش سیل ختم ہونے میں",
    why: "کامران موبائل اسٹور کیوں؟",
    whyCards: [
      ["01", "پی ٹی اے منظور شدہ", "ہر فون آفیشل وارنٹی اور پی ٹی اے منظوری کے ساتھ۔"],
      ["02", "کیش آن ڈیلیوری", "پہلے پروڈکٹ چیک کریں، پھر پیسے دیں۔ کوئی خطرہ نہیں۔"],
      ["03", "تیز ڈیلیوری", "پورے پاکستان میں 2-3 دن، 5,000 سے زیادہ پر مفت۔"],
      ["04", "7 دن تبدیلی", "کوئی مسئلہ ہو تو 7 دن کے اندر تبدیلی۔"],
    ],
    testimonials: "گاہک کیا کہتے ہیں",
    newsletter: "آفرز سب سے پہلے پائیں!",
    newsletterSub: "نئی ڈیلز اور ڈسکاؤنٹ، سیدھا آپ کے واٹس ایپ پر۔",
    subscribe: "شامل ہوں",
    yourCart: "آپ کی ٹوکری",
    cartEmpty: "ٹوکری خالی ہے — کچھ شامل کریں 🛍️",
    subtotal: "ذیلی کل", delivery: "ڈیلیوری", free: "مفت", total: "کل",
    checkout: "چیک آؤٹ کریں ←",
    orderWhatsApp: "💬 واٹس ایپ پر آرڈر کریں",
    cod: "ادائیگی ڈیلیوری پر ہوگی (کیش آن ڈیلیوری)",
    added: "ٹوکری میں شامل ہو گیا",
    fillDetails: "⚠️ پہلے تمام تفصیلات بھریں",
    name: "آپ کا نام", phone: "موبائل نمبر", city: "شہر", address: "مکمل پتہ",
  },
} as const;

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sort, setSort] = useState("popular");
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const [checkout, setCheckout] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const t = T[lang];
  const [countdown, setCountdown] = useState("09:00:00");
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [wish, setWish] = useState<number[]>([]);
  const [slide, setSlide] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("kms-theme");
      if (savedTheme === "dark") setTheme("dark");
      const savedProducts = localStorage.getItem("kms-products");
      if (savedProducts) { const parsed = JSON.parse(savedProducts); if (Array.isArray(parsed) && parsed.length) setProducts(parsed); }
      const saved = localStorage.getItem("kms-cart");
      if (saved) setCart(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("kms-cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    const iv = setInterval(() => setSlide((v) => (v + 1) % 3), 4200);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const nextMidnightPKT = () => {
      const now = new Date();
      const pkt = new Date(now.getTime() + 5 * 3600000);
      const end = Date.UTC(pkt.getUTCFullYear(), pkt.getUTCMonth(), pkt.getUTCDate() + 1) - 5 * 3600000;
      return end;
    };
    const iv = setInterval(() => {
      const d = Math.max(0, nextMidnightPKT() - Date.now());
      const h = Math.floor(d / 3600000), m = Math.floor((d % 3600000) / 60000), sec = Math.floor((d % 60000) / 1000);
      setCountdown(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`);
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const ob = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    els.forEach((el) => ob.observe(el));
    return () => ob.disconnect();
  }, [category, query, sort]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const addToCart = (p: Product) => {
    try {
      const btn = document.activeElement as HTMLElement;
      const cartBtn = document.querySelector(".cart-btn") as HTMLElement;
      if (btn && cartBtn) {
        const a = btn.getBoundingClientRect(), b = cartBtn.getBoundingClientRect();
        const dot = document.createElement("div");
        dot.className = "fly-dot";
        dot.style.left = `${a.left + a.width / 2}px`;
        dot.style.top = `${a.top}px`;
        document.body.appendChild(dot);
        dot.animate([
          { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
          { transform: `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - a.top - 90}px) scale(1.25)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - a.top}px) scale(0.35)`, opacity: 0.9 },
        ], { duration: 820, easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => dot.remove();
      }
    } catch {}
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    showToast(`✅ ${p.name} ${t.added}`);
  };

  const setQty = (id: number, qty: number) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((p) => p.id === +id)!, qty }))
    .filter((i) => i.product);

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY;
  const total = subtotal + delivery;
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  const visible = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "popular") list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [query, category, sort, products]);

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".card");
    const cleanups: (() => void)[] = [];
    cards.forEach((card) => {
      const move = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
        card.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      };
      const leave = () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); };
      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
      cleanups.push(() => { card.removeEventListener("mousemove", move); card.removeEventListener("mouseleave", leave); });
    });
    return () => cleanups.forEach((f) => f());
  }, [visible]);

  const placeOrder = () => {
    if (!form.name || !form.phone || !form.city || !form.address) {
      showToast(t.fillDetails);
      return;
    }
    const lines = cartItems.map(
      (i) => `• ${i.product.name} × ${i.qty} = ${formatRs(i.product.price * i.qty)}`
    );
    const msg = [
      "Hello! I would like to order from Kamran Mobile Store:",
      "",
      ...lines,
      "",
      `Subtotal: ${formatRs(subtotal)}`,
      `Delivery: ${delivery === 0 ? "FREE" : formatRs(delivery)}`,
      `Total (Cash on Delivery): ${formatRs(total)}`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `City: ${form.city}`,
      `Address: ${form.address}`,
    ].join("\n");
    try {
      const orders = JSON.parse(localStorage.getItem("kms-orders") || "[]");
      orders.unshift({ date: new Date().toISOString(), name: form.name, phone: form.phone, city: form.city, address: form.address, total, items: lines });
      localStorage.setItem("kms-orders", JSON.stringify(orders));
    } catch {}
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <main dir={lang === "ur" ? "rtl" : "ltr"} data-theme={theme} className={lang === "ur" ? "urdu" : ""}>
      <div className="topbar">
        {t.topbar}
      </div>

      <header className="header">
        <a className="logo" href="#">
          <span>K</span> Kamran Mobile Store
        </a>
        <div className="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            aria-label="Search products"
          />
        </div>
        <button className="theme-toggle" aria-label="Toggle dark mode" onClick={() => { const next = theme === "light" ? "dark" : "light"; setTheme(next); try { localStorage.setItem("kms-theme", next); } catch {} }}>{theme === "light" ? "🌙" : "☀️"}</button>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
          <button className={lang === "ur" ? "on" : ""} onClick={() => setLang("ur")}>اردو</button>
        </div>
        <button className="cart-btn" onClick={() => setCartOpen(true)}>
          {t.cart} {cartCount > 0 && <em>{cartCount}</em>}
        </button>
      </header>

      <section className="hero">
        <div>
          <p className="kicker">{t.kicker}</p>
          <h1>
            {t.hero1}
            <br />
            <span>{t.hero2}</span>
          </h1>
          <p className="lead">
            {t.lead}
          </p>
          <div className="hero-actions">
            <a className="btn gold" href="#products">{t.shop}</a>
            <a
              className="btn ghost"
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello! I need information about a mobile.")}`}
              target="_blank"
              rel="noreferrer"
            >
              💬 {t.whatsapp}
            </a>
          </div>
          <div className="trust">
            {t.trust.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img
            className="hero-img"
            src={["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80"][slide]} key={slide}
            alt=""
          />
          <div className="float f1">🎧</div>
          <div className="float f2">⌚</div>
          <div className="float f3">⚡</div>
          <div className="hero-price">{["Rs 32,999","Rs 4,499","Rs 5,999"][slide]} <s>{["Rs 37,999","Rs 6,999","Rs 8,999"][slide]}</s></div>
        </div>
      </section>

      <div className="flash">
        <span>{t.flash}</span>
        <b>{countdown || "--:--:--"}</b>
        <span className="flash-off">UP TO -36%</span>
      </div>

      
      <div className="brand-marquee" aria-hidden="true"><div className="brand-track">
        {["SAMSUNG","APPLE","REDMI","INFINIX","OPPO","VIVO","REALME","TECNO","SAMSUNG","APPLE","REDMI","INFINIX","OPPO","VIVO","REALME","TECNO"].map((b,i)=>(<span key={i}>{b}</span>))}
      </div></div>

      <section className="bento reveal">
        <h2>{lang === "ur" ? "نمایاں خصوصیات" : "Highlights"}</h2>
        <div className="bento-grid">
          <a className="bento-card large" href="#products">
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1100&q=80" alt="" />
            <span>{lang === "ur" ? "جدید اسمارٹ فونز" : "Latest Smartphones"}</span><i>↓</i>
          </a>
          <a className="bento-card large" href="#products">
            <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1100&q=80" alt="" />
            <span>{lang === "ur" ? "ایئربڈز اور آڈیو" : "Earbuds & Audio"}</span><i>↓</i>
          </a>
          <a className="bento-card" href="#products">
            <img src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80" alt="" />
            <span>{lang === "ur" ? "اسمارٹ واچ" : "Smart Watches"}</span><i>↓</i>
          </a>
          <a className="bento-card" href="#products">
            <img src="https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80" alt="" />
            <span>{lang === "ur" ? "فاسٹ چارجنگ" : "Fast Charging"}</span><i>↓</i>
          </a>
          <a className="bento-card" href="#products">
            <img src="https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80" alt="" />
            <span>{lang === "ur" ? "کور اور لوازمات" : "Covers & More"}</span><i>↓</i>
          </a>
        </div>
        <div className="stats-row">
          <div><b>120Hz</b><span>{lang === "ur" ? "ڈسپلے" : "Display"}</span></div>
          <div><b>5000mAh</b><span>{lang === "ur" ? "بیٹری" : "Battery"}</span></div>
          <div><b>200MP</b><span>{lang === "ur" ? "کیمرہ" : "Camera"}</span></div>
          <div><b>65W</b><span>{lang === "ur" ? "فاسٹ چارج" : "Fast Charge"}</span></div>
        </div>
      </section>

      <div className="chapter" aria-hidden="true">{lang === "ur" ? "اسٹور" : "Store"}</div>

      <section className="cats">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={category === c ? "cat active" : "cat"}
            onClick={() => setCategory(c)}
          >
            {t.cats[c]}
          </button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="popular">{t.sortPopular}</option>
          <option value="low">{t.sortLow}</option>
          <option value="high">{t.sortHigh}</option>
          <option value="rating">{t.sortRating}</option>
        </select>
      </section>

      <section id="products" className="grid">
        {visible.map((p) => (
          <article className="card reveal" key={p.id}>
            <button className="thumb" style={{ background: p.gradient }} onClick={() => setSelected(p)}>
              <img src={p.image} alt={p.name} loading="lazy" />
              <span className="emoji">{p.emoji}</span>
              <span className={wish.includes(p.id) ? "heart on" : "heart"} role="button" aria-label="Wishlist"
                onClick={(e) => { e.stopPropagation(); setWish((w) => w.includes(p.id) ? w.filter((x) => x !== p.id) : [...w, p.id]); showToast(wish.includes(p.id) ? "💔 Removed from wishlist" : "❤️ Added to wishlist"); }}>
                {wish.includes(p.id) ? "♥" : "♡"}
              </span>
              {p.badge && <span className="badge">{p.badge}</span>}
              {p.oldPrice && (
                <span className="off">
                  -{Math.round((1 - p.price / p.oldPrice) * 100)}%
                </span>
              )}
            </button>
            <div className="card-body">
              <p className="card-cat">{p.category}</p>
              <h3 onClick={() => setSelected(p)}>{p.name}</h3>
              <p className="rating">★ {p.rating} <span>({p.reviews} {t.reviews})</span></p>
              <p className="price">
                {formatRs(p.price)}
                {p.oldPrice && <s>{formatRs(p.oldPrice)}</s>}
              </p>
              <div className="stock"><i style={{ width: `${35 + ((p.id * 13) % 55)}%` }} /></div>
              <p className="stock-txt">{lang === "ur" ? "جلدی کریں — اسٹاک محدود ہے" : "Hurry — limited stock"}</p>
              <button className="btn gold full" onClick={() => addToCart(p)}>
                {t.addCart}
              </button>
            </div>
          </article>
        ))}
        {visible.length === 0 && (
          <p className="empty">{t.empty}</p>
        )}
      </section>

      <section className="promo-grid reveal">
        <a className="promo promo-blue" href="#products">
          <img src="https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=1000&q=80" alt="" />
          <div><small>{lang === "ur" ? "محدود وقت آفر" : "Limited Time Offer"}</small><h3>{lang === "ur" ? "موبائلز پر 36% تک رعایت" : "Up to 36% OFF Mobiles"}</h3><span>{lang === "ur" ? "ابھی خریدیں ←" : "Shop Now →"}</span></div>
        </a>
        <a className="promo promo-dark" href="#products">
          <img src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1000&q=80" alt="" />
          <div><small>{lang === "ur" ? "گیمنگ زون" : "Gaming Zone"}</small><h3>{lang === "ur" ? "ایئربڈز صرف 3,499 روپے سے" : "Earbuds from Rs 3,499"}</h3><span>{lang === "ur" ? "ابھی خریدیں ←" : "Shop Now →"}</span></div>
        </a>
      </section>

      <section className="why">
        <h2>{t.why}</h2>
        <div className="why-grid">
          {t.whyCards.map(([icon, title, text]) => (
            <div className="reveal" key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section className="testimonials reveal">
        <h2>{t.testimonials}</h2>
        <div className="why-grid">
          <div><span>★★★★★</span><p>{lang === "ur" ? "\"فون بالکل اصل ملا، ڈیلیوری دو دن میں ہو گئی۔ قیمت بھی مارکیٹ سے کم تھی۔\"" : "\"The phone was 100% original and delivered in 2 days. Price was lower than the market.\""}</p><h3>— Ahmed, Lahore</h3></div>
          <div><span>★★★★★</span><p>{lang === "ur" ? "\"ایئربڈز کی کوالٹی شاندار ہے، واٹس ایپ پر آرڈر کرنا بہت آسان تھا۔\"" : "\"Excellent earbuds quality, and ordering on WhatsApp was very easy.\""}</p><h3>— Fatima, Karachi</h3></div>
          <div><span>★★★★★</span><p>{lang === "ur" ? "\"کیش آن ڈیلیوری سے بھروسہ ہوا۔ اب تمام لوازمات یہیں سے لیتا ہوں۔\"" : "\"Cash on delivery built my trust. Now I buy all accessories from here.\""}</p><h3>— Bilal, Islamabad</h3></div>
        </div>
      </section>

      <section className="newsletter reveal">
        <h2>{t.newsletter}</h2>
        <p>{t.newsletterSub}</p>
        <a className="btn gold" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello! Please send me Kamran Mobile Store offers.")}`} target="_blank" rel="noreferrer">
          💬 {t.subscribe}
        </a>
      </section>

      <a className="wa-float" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>
      <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
      <footer>
        <div className="footer-cols">
          <div><h4>{lang === "ur" ? "موبائل" : "Mobiles"}</h4><a href="#products">Samsung</a><a href="#products">Redmi</a><a href="#products">iPhone</a><a href="#products">Infinix</a></div>
          <div><h4>{lang === "ur" ? "لوازمات" : "Accessories"}</h4><a href="#products">Earbuds</a><a href="#products">Smart Watches</a><a href="#products">Chargers</a><a href="#products">Covers</a></div>
          <div><h4>{lang === "ur" ? "مدد" : "Support"}</h4><a href={`https://wa.me/${WHATSAPP}`}>WhatsApp</a><a href="mailto:muhammadwaqasmahsood@gmail.com">Email</a><a href="#products">{lang === "ur" ? "ڈیلیوری" : "Delivery"}</a><a href="#products">{lang === "ur" ? "تبدیلی" : "Replacement"}</a></div>
          <div><h4>Kamran Mobile Store</h4><a href="#products">{lang === "ur" ? "ہمارے بارے میں" : "About"}</a><a href="#products">{lang === "ur" ? "آفرز" : "Offers"}</a><a href={`https://wa.me/${WHATSAPP}`}>{lang === "ur" ? "رابطہ" : "Contact"}</a></div>
        </div>
        <p><b>Kamran Mobile Store</b> · Pakistan</p>
        <p>
          WhatsApp: <a href={`https://wa.me/${WHATSAPP}`}>0332 9247214</a> · Email:{" "}
          <a href="mailto:muhammadwaqasmahsood@gmail.com">muhammadwaqasmahsood@gmail.com</a>
        </p>
        <p className="muted">© {new Date().getFullYear()} Kamran Mobile Store — Made in Pakistan</p>
      </footer>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>✕</button>
            <div className="modal-thumb" style={{ background: selected.gradient }}>
              <img src={selected.image} alt={selected.name} />
              <span>{selected.emoji}</span>
            </div>
            <p className="card-cat">{selected.category}</p>
            <h2>{selected.name}</h2>
            <p className="rating">★ {selected.rating} <span>({selected.reviews} {t.reviews})</span></p>
            <p className="desc">{selected.desc}</p>
            <ul className="specs">
              {selected.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="price big">
              {formatRs(selected.price)}
              {selected.oldPrice && <s>{formatRs(selected.oldPrice)}</s>}
            </p>
            <button
              className="btn gold full"
              onClick={() => {
                addToCart(selected);
                setSelected(null);
                setCartOpen(true);
              }}
            >
              {t.addCart}
            </button>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h2>{t.yourCart}</h2>
              <button className="close" onClick={() => setCartOpen(false)}>✕</button>
            </div>
            {cartItems.length === 0 ? (
              <p className="empty">{t.cartEmpty}</p>
            ) : (
              <>
                {cartItems.map(({ product: p, qty }) => (
                  <div className="cart-item" key={p.id}>
                    <div className="cart-thumb" style={{ background: p.gradient }}><img src={p.image} alt={p.name} /></div>
                    <div className="cart-info">
                      <b>{p.name}</b>
                      <span>{formatRs(p.price)}</span>
                      <div className="qty">
                        <button onClick={() => setQty(p.id, qty - 1)}>−</button>
                        <span>{qty}</span>
                        <button onClick={() => setQty(p.id, qty + 1)}>+</button>
                      </div>
                    </div>
                    <b>{formatRs(p.price * qty)}</b>
                  </div>
                ))}
                <div className="totals">
                  <p><span>{t.subtotal}</span><b>{formatRs(subtotal)}</b></p>
                  <p><span>{t.delivery}</span><b>{delivery === 0 ? t.free : formatRs(delivery)}</b></p>
                  {delivery > 0 && (
                    <p className="hint">
                      Add {formatRs(FREE_DELIVERY_OVER - subtotal)} more for FREE delivery!
                    </p>
                  )}
                  <p className="grand"><span>{t.total}</span><b>{formatRs(total)}</b></p>
                </div>
                {!checkout ? (
                  <button className="btn gold full" onClick={() => setCheckout(true)}>
                    {t.checkout}
                  </button>
                ) : (
                  <div className="form">
                    <input placeholder={t.name} value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input placeholder={t.phone} value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    <input placeholder={t.city} value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })} />
                    <textarea placeholder={t.address} value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })} />
                    <button className="btn gold full" onClick={placeOrder}>
                      {t.orderWhatsApp}
                    </button>
                    <p className="hint">{t.cod}</p>
                  </div>
                )}
              </>
            )}
          </aside>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}
