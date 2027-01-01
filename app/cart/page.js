"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function CartPage(){
  const {cart,count,subtotal,originalTotal,savings,updateQuantity,removeItem}=useCart();
  if(!cart.length)return <main className="page-shell"><header className="page-heading"><div><span className="eyebrow">YOUR SHOPPING BAG</span><h1>Your cart.</h1><p>Your saved products will appear here.</p></div></header><div className="empty-cart"><span><Icon name="bag" size={26}/></span><h2>Your cart is empty</h2><p>Discover the catalogue and add a few things that fit your needs.</p><Link href="/discover" className="button button-primary">Explore products <Icon name="arrow-up-right" size={14}/></Link></div></main>;
  return <main className="page-shell">
    <header className="page-heading"><div><span className="eyebrow">READY WHEN YOU ARE</span><h1>Your shopping cart.</h1><p>{count} {count===1?"item":"items"} in your bag. Review your picks before continuing to checkout.</p></div><span className="page-count">{count} ITEMS</span></header>
    <div className="cart-layout">
      <section className="panel"><div className="panel-title"><strong>Cart items</strong><span>{cart.length} product lines</span></div>
        {cart.map(item=><div className="cart-line" key={item.id}><img className="cart-line-image" src={item.product.image} alt={item.product.name}/><div className="cart-line-info"><span className="cart-line-category">{item.product.category.replace("home-kitchen","Home & Kitchen")}</span><strong>{item.product.name}</strong><span>{formatPrice(item.product.price)} each</span><div className="quantity-control"><button onClick={()=>updateQuantity(item.id,item.quantity-1)} aria-label="Decrease quantity"><Icon name="minus" size={12}/></button><span>{item.quantity}</span><button onClick={()=>updateQuantity(item.id,item.quantity+1)} aria-label="Increase quantity"><Icon name="plus" size={12}/></button></div></div><div className="cart-line-end"><strong>{formatPrice(item.product.price*item.quantity)}</strong><button className="remove-item" onClick={()=>removeItem(item.id)}><Icon name="trash" size={13}/> Remove</button></div></div>)}
        <Link href="/discover" className="text-link" style={{marginTop:18}}><Icon name="arrow-left" size={13}/> Continue shopping</Link>
      </section>
      <aside className="panel"><div className="panel-title"><strong>Order summary</strong><span>INR</span></div><div className="summary-row"><span>Original price</span><strong>{formatPrice(originalTotal)}</strong></div><div className="summary-row summary-discount"><span>Discount savings</span><strong>−{formatPrice(savings)}</strong></div><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div className="summary-row"><span>Delivery</span><strong>Free</strong></div><div className="summary-total"><span>Estimated total</span><strong>{formatPrice(subtotal)}</strong></div><Link href="/checkout" className="button button-primary summary-cta">Proceed to checkout <Icon name="arrow-right" size={14}/></Link><p className="summary-note"><Icon name="shield" size={12}/> Payment options shown at checkout</p></aside>
    </div>
  </main>;
}
