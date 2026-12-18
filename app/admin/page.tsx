"use client";

import { useEffect, useState } from "react";
import { PRODUCTS, Product, Category, formatRs } from "@/data/products";

const CATS: Category[] = ["Mobiles", "Earbuds", "Watches", "Chargers", "Covers"];
const PASS = "kamran123";

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState("");
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<any[]>([]);
  const [tab, setTab] = useState<"products" | "orders">("products");
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ name: "", category: "Mobiles" as Category, price: "", oldPrice: "", image: "", desc: "", badge: "" });

  useEffect(() => {
    try {
      if (sessionStorage.getItem("kms-admin") === "1") setAuthed(true);
      const saved = localStorage.getItem("kms-products");
      if (saved) setProducts(JSON.parse(saved));
      setOrders(JSON.parse(localStorage.getItem("kms-orders") || "[]"));
    } catch {}
  }, []);

  const save = (list: Product[]) => {
    setProducts(list);
    try { localStorage.setItem("kms-products", JSON.stringify(list)); } catch {}
    setMsg("Saved. Store par refresh karke dekho — changes is browser me live hain.");
  };

  const addProduct = () => {
    if (!form.name || !form.price) { setMsg("Name aur price lazmi hai."); return; }
    const p: Product = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : undefined,
      rating: 4.8, reviews: 0,
      badge: form.badge || undefined,
      emoji: "📱",
      image: form.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      gradient: "linear-gradient(135deg,#e0f2fe,#bae6fd)",
      desc: form.desc || "Original product with official warranty.",
      specs: ["PTA Approved", "Official Warranty", "Cash on Delivery"],
    };
    save([p, ...products]);
    setForm({ name: "", category: "Mobiles", price: "", oldPrice: "", image: "", desc: "", badge: "" });
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "products.json";
    a.click();
    setMsg("products.json download ho gaya. Ye file mujhe bhej do, main sab customers ke liye live kar doon ga.");
  };

  if (!authed) {
    return (
      <main className="admin-wrap">
        <div className="admin-login">
          <h1>Kamran Mobile Store</h1>
          <p>Admin Panel — password likho</p>
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (pass === PASS ? (sessionStorage.setItem("kms-admin", "1"), setAuthed(true)) : setMsg("Galat password"))}
            placeholder="Password" />
          <button onClick={() => pass === PASS ? (sessionStorage.setItem("kms-admin", "1"), setAuthed(true)) : setMsg("Galat password")}>Login</button>
          {msg && <p className="admin-msg">{msg}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="admin-wrap">
      <header className="admin-head">
        <h1>Admin Panel</h1>
        <div>
          <a href="../">← Store dekho</a>
          <button onClick={exportJson}>Export products.json</button>
          <button onClick={() => { localStorage.removeItem("kms-products"); setProducts(PRODUCTS); setMsg("Sample products wapas aa gaye."); }}>Reset</button>
        </div>
      </header>
      {msg && <p className="admin-msg">{msg}</p>}
      <div className="admin-stats">
        <div><b>{products.length}</b><span>Total Products</span></div>
        <div><b>{orders.length}</b><span>Orders</span></div>
        <div><b>{products.filter((x) => x.oldPrice).length}</b><span>On Sale</span></div>
        <div><b>{new Set(products.map((x) => x.category)).size}</b><span>Categories</span></div>
      </div>
      <div className="admin-tabs">
        <button className={tab === "products" ? "on" : ""} onClick={() => setTab("products")}>Products ({products.length})</button>
        <button className={tab === "orders" ? "on" : ""} onClick={() => setTab("orders")}>Orders ({orders.length})</button>
      </div>

      {tab === "products" && (
        <>
          <section className="admin-card">
            <h2>Naya product add karo</h2>
            <div className="admin-form">
              <input placeholder="Product name (e.g. Galaxy A55 8GB/256GB)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })}>
                {CATS.map((c) => <option key={c}>{c}</option>)}
              </select>
              <input placeholder="Price (Rs)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <input placeholder="Old price (optional)" type="number" value={form.oldPrice} onChange={(e) => setForm({ ...form, oldPrice: e.target.value })} />
              <input placeholder="Badge (optional, e.g. NEW)" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
              <input placeholder="Image URL (optional)" value={form.image.startsWith("data:") ? "" : form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
              <label className="admin-upload">
                {form.image.startsWith("data:") ? "✓ Photo upload ho gayi — badalne ke liye click karo" : "📸 Product ki photo upload karo"}
                <input type="file" accept="image/*" hidden onChange={(e) => {
                  const f = e.target.files?.[0]; if (!f) return;
                  const img = new Image();
                  img.onload = () => {
                    const c = document.createElement("canvas");
                    const scale = Math.min(1, 900 / img.width);
                    c.width = img.width * scale; c.height = img.height * scale;
                    c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
                    setForm((v) => ({ ...v, image: c.toDataURL("image/jpeg", 0.82) }));
                  };
                  img.src = URL.createObjectURL(f);
                }} />
              </label>
              {form.image && <img className="admin-preview" src={form.image} alt="Preview" />}
              <input placeholder="Description" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
            </div>
            <button className="admin-primary" onClick={addProduct}>+ Product Add Karo</button>
          </section>

          <section className="admin-card">
            <h2>Products list</h2>
            {products.map((p) => (
              <div className="admin-row" key={p.id}>
<label className="admin-thumb-change" title="Photo badlo">
                  <img src={p.image} alt="" />
                  <input type="file" accept="image/*" hidden onChange={(e) => {
                    const f = e.target.files?.[0]; if (!f) return;
                    const img = new Image();
                    img.onload = () => {
                      const c = document.createElement("canvas");
                      const scale = Math.min(1, 900 / img.width);
                      c.width = img.width * scale; c.height = img.height * scale;
                      c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
                      save(products.map((x) => x.id === p.id ? { ...x, image: c.toDataURL("image/jpeg", 0.82) } : x));
                    };
                    img.src = URL.createObjectURL(f);
                  }} />
                </label>
                <div className="admin-row-info">
                  <b>{p.name}</b>
                  <span>{p.category}</span>
                </div>
                <input type="number" value={p.price} aria-label="Price"
                  onChange={(e) => save(products.map((x) => x.id === p.id ? { ...x, price: Number(e.target.value) } : x))} />
                <span className="admin-price">{formatRs(p.price)}</span>
                <button className="admin-del" onClick={() => save(products.filter((x) => x.id !== p.id))}>Delete</button>
              </div>
            ))}
          </section>
        </>
      )}

      {tab === "orders" && (
        <section className="admin-card">
          <h2>Orders (is browser se hue)</h2>
          {orders.length === 0 && <p>Abhi koi order nahi. Orders WhatsApp par aate hain, yahan sirf is device ke orders dikhte hain.</p>}
          {orders.map((o, i) => (
            <div className="admin-order" key={i}>
              <b>{o.name}</b> · {o.phone} · {o.city}
              <p>{(o.items || []).join(" | ")}</p>
              <p>Total: {formatRs(o.total)} · {new Date(o.date).toLocaleString()}</p>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
