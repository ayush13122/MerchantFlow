"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/CartItem";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function CartPage() {
  const { cart, count, subtotal, originalTotal, savings, updateQuantity, removeItem } = useCart();
  const shipping = subtotal >= 2500 || subtotal === 0 ? 0 : 99;
  return <main className="page-wrap section-wrap">
    <div className="page-intro compact"><div className="eyebrow">YOUR PICKS, ALL IN ONE PLACE</div><h1>Shopping <span>bag.</span></h1><p>{count} {count===1?"item":"items"} set aside for you.</p></div>
    {cart.length===0 ? <div className="empty-cart"><div className="empty-bag"><Icon name="bag" size={34}/></div><h2>Your bag is taking a little break.</h2><p>When something catches your eye, add it here and we&apos;ll keep it safe.</p><Link className="button button-primary" href="/discover">Explore the collection <Icon name="arrow-up-right"/></Link></div> :
      <div className="cart-layout"><section className="cart-items-panel"><div className="panel-heading"><strong>Your items</strong><span>{count} total</span></div>{cart.map((item)=><CartItem key={item.id} item={item} onQuantity={updateQuantity} onRemove={removeItem}/>) }<Link className="back-to-shop" href="/discover"><Icon name="arrow-left" size={15}/> Keep exploring</Link></section>
      <aside className="order-summary"><div className="panel-heading"><strong>Order summary</strong><span>INR</span></div><div className="summary-row"><span>Original price</span><span>{formatPrice(originalTotal)}</span></div><div className="summary-row discount"><span>Your savings</span><span>−{formatPrice(savings)}</span></div><div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{shipping===0?"FREE":formatPrice(shipping)}</span></div>{subtotal>0&&subtotal<2500&&<p className="shipping-note">Add {formatPrice(2500-subtotal)} more for free delivery.</p>}<div className="summary-total"><span>Estimated total</span><strong>{formatPrice(subtotal+shipping)}</strong></div><Link href="/checkout" className="button button-dark checkout-button">Continue to checkout <Icon name="arrow-right"/></Link><div className="checkout-assurance"><Icon name="shield" size={16}/> Secure checkout experience</div></aside></div>}
  </main>;
}
