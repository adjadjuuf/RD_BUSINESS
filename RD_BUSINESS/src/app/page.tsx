"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

type Category = "Parfums" | "Produits corporels" | "Produits capillaires";
type Product = { id: string; name: string; description: string; price: number; category: Category };

const MAX_PRODUCTS = 3;
const categories: { name: Category; cover: string; text: string }[] = [
  { name: "Parfums", cover: "gamme-parfums", text: "Des sillages floraux, ambrés et marins qu’on n’oublie pas." },
  { name: "Produits corporels", cover: "gamme-corps", text: "Lait, crème, gommage et huile pour une peau douce." },
  { name: "Produits capillaires", cover: "gamme-capillaires", text: "Huile, crème et lavage pour des cheveux en pleine santé." },
];

// Exemples : noms et prix à ajuster
const products = [
  {"id": "nuit-royale", "name": "Nuit Royale", "category": "Parfums", "price": 25000, "description": "Oud, vanille et ambre : un sillage profond pour le soir."},
  {"id": "rose-imperiale", "name": "Rose Impériale", "category": "Parfums", "price": 22000, "description": "Rose et pivoine, pour une féminité douce et affirmée."},
  {"id": "ambre-dor", "name": "Ambre d’Or", "category": "Parfums", "price": 20000, "description": "Notes chaudes d’ambre et de miel."},
  {"id": "brise-marine", "name": "Brise Marine", "category": "Parfums", "price": 18000, "description": "Agrumes et notes marines, frais toute la journée."},
  {"id": "fleur-blanche", "name": "Fleur Blanche", "category": "Parfums", "price": 19500, "description": "Jasmin et fleur d’oranger, élégant et discret."},
  {"id": "lait-karite", "name": "Lait de corps", "category": "Produits corporels", "price": 7500, "description": "Au karité : hydrate et adoucit la peau."},
  {"id": "creme-visage", "name": "Crème visage", "category": "Produits corporels", "price": 9000, "description": "Texture légère pour un teint frais et hydraté."},
  {"id": "gommage", "name": "Gommage corps", "category": "Produits corporels", "price": 6500, "description": "Élimine les peaux mortes, laisse la peau lisse."},
  {"id": "huile-corps", "name": "Huile de corps", "category": "Produits corporels", "price": 8000, "description": "Huile satinée qui fait briller la peau sans coller."},
  {"id": "huile-cheveux", "name": "Huile capillaire", "category": "Produits capillaires", "price": 6000, "description": "Nourrit le cuir chevelu et les pointes."},
  {"id": "creme-cheveux", "name": "Crème cheveux", "category": "Produits capillaires", "price": 5500, "description": "Définit, démêle et hydrate les cheveux."},
  {"id": "shampooing", "name": "Shampooing", "category": "Produits capillaires", "price": 5000, "description": "Lave en douceur sans dessécher."},
  {"id": "apres-shampooing", "name": "Après-shampooing", "category": "Produits capillaires", "price": 5000, "description": "Facilite le démêlage et apporte de la brillance."},
] as Product[];

const picture = (id: string) => `/produits/${id}.webp`;
const formatPrice = (value: number) => `${value.toLocaleString("fr-FR")} FCFA`;

/* Atomes */
function Logo({ large = false }: { large?: boolean }) {
  const id = large ? "gold-lg" : "gold-sm";
  return (
    <div className={large ? styles.logoLarge : styles.logo}>
      <svg viewBox="0 0 120 120" role="img" aria-label="Logo RD Business">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fff1d0" />
            <stop offset=".45" stopColor="#d4a84b" />
            <stop offset=".7" stopColor="#fbe6a2" />
            <stop offset="1" stopColor="#a97822" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="#2f4f45" stroke={`url(#${id})`} strokeWidth="3" />
        <circle className={styles.ring} cx="60" cy="60" r="49" fill="none" stroke={`url(#${id})`} strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
        <text x="47" y="77" textAnchor="middle" fontFamily="Didot, Georgia, serif" fontSize="54" fill={`url(#${id})`}>R</text>
        <text x="73" y="83" textAnchor="middle" fontFamily="Didot, Georgia, serif" fontSize="54" fontStyle="italic" fill={`url(#${id})`}>D</text>
        <path d="M60 14l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill={`url(#${id})`} />
        <text x="60" y="101" textAnchor="middle" fontSize="8" letterSpacing="3" fill="#fbe6a2">BUSINESS</text>
      </svg>
      {!large && <span>RD Business</span>}
    </div>
  );
}

function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={styles.button} {...props}>
      {children}
    </button>
  );
}

function Price({ value }: { value: number }) {
  return <p className={styles.price}>{formatPrice(value)}</p>;
}

function ProductImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className={styles.frame}>
      <Image className={styles.image} src={src} alt={alt} fill sizes="(max-width: 767px) 80vw, 33vw" loading="eager" />
    </div>
  );
}

/* Molécule */
type Actions = { onAdd: (id: string) => void; onSave: (id: string) => void; onView: (p: Product) => void };

function ProductCard({ product, onAdd, onSave, onView }: { product: Product } & Actions) {
  return (
    <article className={styles.card}>
      <button type="button" className={styles.view} onClick={() => onView(product)} aria-label={`Découvrir ${product.name}`}>
        <ProductImage src={picture(product.id)} alt={product.name} />
        <span className={styles.badge}>Découvrir ✨</span>
      </button>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.description}>{product.description}</p>
      <Price value={product.price} />
      <div className={styles.actions}>
        <Button onClick={() => onAdd(product.id)} aria-label={`Ajouter ${product.name} au panier`}>Ajouter au panier</Button>
        <Button onClick={() => onSave(product.id)} aria-label={`Garder ${product.name} pour plus tard`}>♡ Plus tard</Button>
      </div>
    </article>
  );
}

/* Organisme */
function ProductList({ items, ...actions }: { items: Product[] } & Actions) {
  const ref = useRef<HTMLUListElement>(null);

  // Au survol, la molette fait défiler la liste horizontalement
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const onWheel = (e: WheelEvent) => {
      const max = list.scrollWidth - list.clientWidth;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const atEdge =
        (e.deltaY < 0 && list.scrollLeft <= 0) ||
        (e.deltaY > 0 && list.scrollLeft >= max - 1);
      if (max <= 0 || atEdge) return;
      e.preventDefault();
      list.scrollBy({ left: e.deltaY });
    };
    list.addEventListener("wheel", onWheel, { passive: false });
    return () => list.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <ul ref={ref} className={styles.list} aria-label="Produits">
      {items.slice(0, MAX_PRODUCTS).map((p) => (
        <li key={p.id} className={styles.item}>
          <ProductCard product={p} {...actions} />
        </li>
      ))}
    </ul>
  );
}

/* Page */
export default function Home() {
  const [category, setCategory] = useState<Category | null>(null);
  const [start, setStart] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [later, setLater] = useState<string[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);

  const add = (id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    setLater((l) => l.filter((x) => x !== id));
  };
  const save = (id: string) => setLater((l) => (l.includes(id) ? l : [...l, id]));
  const remove = (id: string) => setCart((c) => ({ ...c, [id]: Math.max((c[id] ?? 0) - 1, 0) }));

  const collection = products.filter((p) => p.category === category);
  const pages = Math.ceil(collection.length / MAX_PRODUCTS);
  const lines = products.filter((p) => cart[p.id] > 0);
  const count = lines.reduce((n, p) => n + cart[p.id], 0);
  const total = lines.reduce((n, p) => n + p.price * cart[p.id], 0);
  const [paying, setPaying] = useState<"form" | "done" | null>(null);
  const [method, setMethod] = useState("Wave");
  const [phone, setPhone] = useState("");
  const range = categories.find((c) => c.name === category);
  const turn = (step: number) => setStart((s) => (s + step + pages) % pages);

  return (
    <main className={styles.page}>
      <nav className={styles.nav}>
        <Logo />
        <div className={styles.links}>
          <a href="#plus-tard">♡ {later.length}</a>
          <a href="#panier">🛒 Panier ({count})</a>
        </div>
      </nav>

      <header className={styles.hero}>
        <Logo large />
        <h1 className={styles.title}>Révélez votre éclat</h1>
        <p>RD Business réunit parfums, soins du corps et soins capillaires choisis pour vous sublimer chaque jour.</p>
        <a className={styles.cta} href="#collection">Voir la collection ↓</a>
      </header>

      <section id="collection" className={styles.collection}>
        {!range ? (
          <>
            <h2 className={styles.heading}>Nos gammes</h2>
            <div className={styles.categories}>
              {categories.map((c) => (
                <div key={c.name} className={styles.category}>
                  <div className={styles.cover}>
                    <Image src={picture(c.cover)} alt={`Gamme ${c.name}`} fill sizes="(max-width: 767px) 100vw, 33vw" />
                  </div>
                  <h3 className={styles.name}>{c.name}</h3>
                  <p className={styles.description}>{c.text}</p>
                  <Button aria-label={`Découvrir la gamme ${c.name}`} onClick={() => { setCategory(c.name); setStart(0); }}>
                    Découvrir la gamme →
                  </Button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className={styles.heading}>{range.name}</h2>
            <p className={styles.sub}>{range.text} ({collection.length} produits)</p>
            <div className={styles.pager}>
              <Button onClick={() => setCategory(null)}>← Toutes les gammes</Button>
            </div>
            <ProductList key={`${range.name}-${start}`} items={collection.slice(start * MAX_PRODUCTS, (start + 1) * MAX_PRODUCTS)}
              onAdd={add} onSave={save} onView={setSelected} />
            <div className={styles.pager}>
              <Button onClick={() => turn(-1)} aria-label="Produits précédents">←</Button>
              <span>{start + 1} / {pages}</span>
              <Button onClick={() => turn(1)} aria-label="Produits suivants">→</Button>
            </div>
          </>
        )}
      </section>

      <section id="plus-tard" className={styles.panel} aria-label="Acheter plus tard">
        <h2>♡ Intéressée, à acheter plus tard</h2>
        {later.length === 0 && <p>Aucun produit gardé pour le moment.</p>}
        {products.filter((p) => later.includes(p.id)).map((p) => (
          <div key={p.id} className={styles.line}>
            <span>{p.name}</span>
            <Button onClick={() => add(p.id)}>Mettre au panier</Button>
          </div>
        ))}
      </section>

      <section id="panier" className={styles.panel} aria-label="Panier">
        <h2>🛒 Mon panier</h2>
        {count === 0 && <p>Votre panier est vide.</p>}
        {lines.map((p) => (
          <div key={p.id} className={styles.line}>
            <span>{p.name} × {cart[p.id]}</span>
            <Button onClick={() => remove(p.id)} aria-label={`Retirer ${p.name}`}>−</Button>
          </div>
        ))}
        {count > 0 && (
          <div className={styles.line}>
            <p className={styles.price}>Total : {formatPrice(total)}</p>
            <Button onClick={() => setPaying("form")}>Payer</Button>
          </div>
        )}
      </section>

      {paying && (
        <div className={styles.overlay}>
          <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Paiement">
            {paying === "done" ? (
              <>
                <h2>✅ Paiement simulé réussi</h2>
                <p>Merci pour votre commande avec {method}. Aucun argent n’a été débité.</p>
                <Button onClick={() => setPaying(null)}>Fermer</Button>
              </>
            ) : (
              <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setCart({}); setPaying("done"); }}>
                <h2>Paiement (simulation)</h2>
                <p className={styles.price}>{formatPrice(total)}</p>
                <div className={styles.actions}>
                  {["Wave", "Orange Money"].map((m) => (
                    <Button key={m} aria-pressed={m === method} onClick={() => setMethod(m)}>{m}</Button>
                  ))}
                </div>
                <label>
                  Numéro de téléphone
                  <input type="tel" required pattern="7[0-9]{8}" placeholder="77XXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </label>
                <button type="submit" className={styles.button}>Payer avec {method}</button>
                <Button onClick={() => setPaying(null)}>Annuler</Button>
              </form>
            )}
          </div>
        </div>
      )}

      {selected && (
        <div className={styles.overlay} onClick={() => setSelected(null)} onKeyDown={(e) => e.key === "Escape" && setSelected(null)}>
          <div className={styles.modal} role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <ProductImage src={picture(selected.id)} alt={`${selected.name} en grand`} />
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
            <Price value={selected.price} />
            <div className={styles.actions}>
              <Button autoFocus onClick={() => { add(selected.id); setSelected(null); }}>Ajouter au panier</Button>
              <Button onClick={() => setSelected(null)}>Fermer</Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
