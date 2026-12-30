"use client";

import { Icon } from "@/components/Icon";
import { formatPrice } from "@/lib/products";

export function CartItem({ item, onQuantity, onRemove }) {
  const { product, quantity } = item;
  return <div className="cart-line"><div className={`cart-thumb tone-${product.tone}`}>{product.emoji}</div><div className="cart-line-info"><span className="product-category">{product.category}</span><strong>{product.name}</strong><span>{formatPrice(product.price)}</span><div className="quantity-control"><button onClick={() => onQuantity(product.id, quantity - 1)} aria-label="Decrease quantity"><Icon name="minus" size={13}/></button><span>{quantity}</span><button onClick={() => onQuantity(product.id, quantity + 1)} aria-label="Increase quantity"><Icon name="plus" size={13}/></button></div></div><div className="cart-line-end"><strong>{formatPrice(product.price * quantity)}</strong><button onClick={() => onRemove(product.id)} className="remove-button" aria-label="Remove item"><Icon name="trash" size={15}/></button></div></div>;
}
