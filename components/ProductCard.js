"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  function handleAdd() {
    addItem(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }
  return <article className="product-card">
    <Link href={`/discover?product=${product.id}`} className={`product-visual tone-${product.tone}`}><span className="product-badge">{product.badge}</span><span className="product-art">{product.emoji}</span><span className="product-quick"><Icon name="arrow-up-right" /></span></Link>
    <div className="product-info"><div className="product-category">{product.category.replace("-", " ")}</div><Link href={`/discover?product=${product.id}`}><h3>{product.name}</h3></Link><div className="product-rating"><span>★</span> {product.rating} <small>({product.reviews})</small></div><div className="product-bottom"><div><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del></div><button onClick={handleAdd} aria-label={`Add ${product.name} to bag`} className={added ? "add-button added" : "add-button"}><Icon name={added ? "check" : "plus"} size={16} /></button></div></div>
  </article>;
}
