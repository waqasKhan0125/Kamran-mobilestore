"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, Product, formatRs } from "@/data/products";

const WHATSAPP = "923329247214";
const DELIVERY = 250;
const FREE_DELIVERY_OVER = 5000;

type Cart = Record<number, number>;

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sort, setSort] = useState("popular");
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kms-cart");
      if (saved) setCart(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("kms-cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const addToCart = (p: Product) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    showToast(`✅ ${p.name} cart me add ho gaya`);
  };

  const setQty = (id: number, qty: number) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === +id)!, qty }))
    .filter((i) => i.product);

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY;
  const total = subtotal + delivery;
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  const visible = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "popular") list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [query, category, sort]);

  const placeOrder = () => {
    if (!form.name || !form.phone || !form.city || !form.address) {
      showToast("⚠️ Pehle saari details bhar do");
      return;
    }
    const lines = cartItems.map(
      (i) => `• ${i.product.name} × ${i.qty} = ${formatRs(i.product.price * i.qty)}`
    );
    const msg = [
      "Assalam-o-Alaikum! Mujhe Kamran Mobile Store se order karna hai:",
      "",
      ...lines,
      "",
      `Subtotal: ${formatRs(subtotal)}`,
      `Delivery: ${delivery === 0 ? "FREE" : formatRs(delivery)}`,
      `Total (Cash on Delivery): ${formatRs(total)}`,
      "",
      `Naam: ${form.name}`,
      `Phone: ${form.phone}`,
      `City: ${form.city}`,
      `Address: ${form.address}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <main>
      <div className="topbar">
        🚚 Rs 5,000 se zyada order par <b>FREE delivery</b> · Cash on Delivery available
      </div>

      <header className="header">
        <a className="logo" href="#">
          <span>K</span> Kamran Mobile Store
        </a>
        <div className="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mobiles, earbuds, watches…"
            aria-label="Search products"
          />
        </div>
        <button className="cart-btn" onClick={() => setCartOpen(true)}>
          🛒 Cart {cartCount > 0 && <em>{cartCount}</em>}
        </button>
      </header>

      <section className="hero">
        <div>
          <p className="kicker">Pakistan ka apna mobile store</p>
          <h1>
            Latest mobiles,
            <br />
            <span>sab se kam price.</span>
          </h1>
          <p className="lead">
            PTA approved phones, earbuds, smart watches aur accessories — ghar baithe
            order karo, paisay delivery par do.
          </p>
          <div className="hero-actions">
            <a className="btn gold" href="#products">Shopping Shuru Karo ↓</a>
            <a
              className="btn ghost"
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Assalam-o-Alaikum! Mujhe mobile ke baray me maloomat chahiye.")}`}
              target="_blank"
              rel="noreferrer"
            >
              💬 WhatsApp Karo
            </a>
          </div>
          <div className="trust">
            <span>✅ PTA Approved</span>
            <span>🚚 Fast Delivery</span>
            <span>💵 Cash on Delivery</span>
            <span>↩️ 7-Day Replacement</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="phone">📱</div>
          <div className="float f1">🎧</div>
          <div className="float f2">⌚</div>
          <div className="float f3">⚡</div>
        </div>
      </section>

      <section className="cats">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={category === c ? "cat active" : "cat"}
            onClick={() => setCategory(c)}
          >
            {c === "All" ? "🛍️ Sab" : c}
          </button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="popular">Sab se popular</option>
          <option value="low">Price: kam → zyada</option>
          <option value="high">Price: zyada → kam</option>
          <option value="rating">Rating</option>
        </select>
      </section>

      <section id="products" className="grid">
        {visible.map((p) => (
          <article className="card" key={p.id}>
            <button className="thumb" style={{ background: p.gradient }} onClick={() => setSelected(p)}>
              <span className="emoji">{p.emoji}</span>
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
              <p className="rating">★ {p.rating} <span>({p.reviews} reviews)</span></p>
              <p className="price">
                {formatRs(p.price)}
                {p.oldPrice && <s>{formatRs(p.oldPrice)}</s>}
              </p>
              <button className="btn gold full" onClick={() => addToCart(p)}>
                🛒 Add to Cart
              </button>
            </div>
          </article>
        ))}
        {visible.length === 0 && (
          <p className="empty">Koi product nahi mila — search badal kar dekho 🔍</p>
        )}
      </section>

      <section className="why">
        <h2>Kamran Mobile Store kyun?</h2>
        <div className="why-grid">
          <div><span>✅</span><h3>PTA Approved</h3><p>Har phone official warranty aur PTA approval ke saath.</p></div>
          <div><span>💵</span><h3>Cash on Delivery</h3><p>Pehle product check karo, phir paisay do. Koi risk nahi.</p></div>
          <div><span>🚚</span><h3>Tez Delivery</h3><p>2-3 din me poore Pakistan me delivery, Rs 5,000+ par free.</p></div>
          <div><span>↩️</span><h3>7-Day Replacement</h3><p>Product me masla ho to 7 din ke andar replacement.</p></div>
        </div>
      </section>

      <footer>
        <p><b>Kamran Mobile Store</b> · Pakistan</p>
        <p>
          WhatsApp: <a href={`https://wa.me/${WHATSAPP}`}>0332 9247214</a> · Email:{" "}
          <a href="mailto:muhammadwaqasmahsood@gmail.com">muhammadwaqasmahsood@gmail.com</a>
        </p>
        <p className="muted">© {new Date().getFullYear()} Kamran Mobile Store — Made with 💚💛 in Pakistan</p>
      </footer>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>✕</button>
            <div className="modal-thumb" style={{ background: selected.gradient }}>
              <span>{selected.emoji}</span>
            </div>
            <p className="card-cat">{selected.category}</p>
            <h2>{selected.name}</h2>
            <p className="rating">★ {selected.rating} <span>({selected.reviews} reviews)</span></p>
            <p className="desc">{selected.desc}</p>
            <ul className="specs">
              {selected.specs.map((s) => (
                <li key={s}>✓ {s}</li>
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
              🛒 Add to Cart
            </button>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h2>🛒 Tumhara Cart</h2>
              <button className="close" onClick={() => setCartOpen(false)}>✕</button>
            </div>
            {cartItems.length === 0 ? (
              <p className="empty">Cart khaali hai — kuch add karo 🛍️</p>
            ) : (
              <>
                {cartItems.map(({ product: p, qty }) => (
                  <div className="cart-item" key={p.id}>
                    <div className="cart-thumb" style={{ background: p.gradient }}>{p.emoji}</div>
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
                  <p><span>Subtotal</span><b>{formatRs(subtotal)}</b></p>
                  <p><span>Delivery</span><b>{delivery === 0 ? "FREE" : formatRs(delivery)}</b></p>
                  {delivery > 0 && (
                    <p className="hint">
                      Aur {formatRs(FREE_DELIVERY_OVER - subtotal)} ka order karo, delivery FREE!
                    </p>
                  )}
                  <p className="grand"><span>Total</span><b>{formatRs(total)}</b></p>
                </div>
                {!checkout ? (
                  <button className="btn gold full" onClick={() => setCheckout(true)}>
                    Checkout Karo →
                  </button>
                ) : (
                  <div className="form">
                    <input placeholder="Tumhara naam" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input placeholder="Mobile number (03xx-xxxxxxx)" value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    <input placeholder="City" value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })} />
                    <textarea placeholder="Poora address" value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })} />
                    <button className="btn gold full" onClick={placeOrder}>
                      💬 WhatsApp Par Order Bhejo
                    </button>
                    <p className="hint">Payment delivery par hogi (Cash on Delivery) 💵</p>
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
