"use client";

import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function ProductModal({product,onClose}) {
  const {addItem}=useCart();
  useEffect(()=>{
    const handle=(event)=>{if(event.key==="Escape")onClose();};
    document.addEventListener("keydown",handle);
    document.body.style.overflow="hidden";
    return ()=>{document.removeEventListener("keydown",handle);document.body.style.overflow="";};
  },[onClose]);

  if(!product)return null;
  return <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-product-title" onMouseDown={(event)=>{if(event.target===event.currentTarget)onClose();}}>
    <div className="product-modal">
      <button className="modal-close" onClick={onClose} aria-label="Close product details"><Icon name="close"/></button>
      <div className="modal-image"><img src={product.image} alt={product.name}/>{product.badge&&<span className="product-badge">{product.badge}</span>}</div>
      <div className="modal-content">
        <span className="eyebrow">{product.category.replace("home-kitchen","HOME & KITCHEN")}</span>
        <h2 id="modal-product-title">{product.name}</h2>
        <div className="modal-rating"><span>★★★★★</span><b>{product.rating}/5</b><small>{Number(product.reviews).toLocaleString("en-IN")} demo reviews</small></div>
        <p className="modal-description">{product.description}</p>
        <div className="modal-price"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del><span>{product.discount}% off</span></div>
        <div className="modal-stock"><i className={product.inStock?"in-stock":"out-stock"}/>{product.inStock?(product.stockCount<=10?`Only ${product.stockCount} left in this demo catalogue`:"Available in demo catalogue"):"Currently unavailable"}</div>
        <div className="modal-divider"/>
        <strong className="features-title">Product highlights</strong>
        <ul className="feature-list">{product.features.map(feature=><li key={feature}><Icon name="check" size={15}/>{feature}</li>)}</ul>
        <button className="button button-primary modal-add" disabled={!product.inStock} onClick={()=>{addItem(product.id);onClose();}}><Icon name="bag" size={16}/> Add to cart · {formatPrice(product.price)}</button>
        <small className="demo-disclaimer">Catalogue details and prices are illustrative demo data.</small>
      </div>
    </div>
  </div>;
}
