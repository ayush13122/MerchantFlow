"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export function ProductCard({ product, onClick }) {
  const { addItem } = useCart();
  const [added,setAdded]=useState(false);
  function quickAdd(event) {
    event.stopPropagation();
    addItem(product.id);
    setAdded(true);
    window.setTimeout(()=>setAdded(false),1100);
  }

  return <article className="product-card">
    <button className="product-image-wrap" onClick={()=>onClick?.(product)} aria-label={`View details for ${product.name}`}>
      <img src={product.image} alt={product.name} className="product-image" loading="lazy"/>
      {product.badge&&<span className="product-badge">{product.badge}</span>}
      {!product.inStock&&<span className="stock-overlay">Out of stock</span>}
      <span className="product-view"><Icon name="arrow-up-right" size={16}/></span>
    </button>
    <div className="product-card-body">
      <div className="product-meta"><span>{product.category.replace("home-kitchen","Home & Kitchen")}</span><span className="product-rating"><b>★</b> {product.rating} <small>({Number(product.reviews).toLocaleString("en-IN")})</small></span></div>
      <button className="product-name" onClick={()=>onClick?.(product)}>{product.name}</button>
      <p className="product-description">{product.description}</p>
      <div className="product-pricing"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del><span>{product.discount}% off</span></div>
      <button className={added?"quick-add added":"quick-add"} onClick={quickAdd} disabled={!product.inStock}><Icon name={added?"check":"plus"} size={15}/>{added?"Added to cart":"Quick add"}</button>
    </div>
  </article>;
}

export default ProductCard;
