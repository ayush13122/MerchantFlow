"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

const initialForm = { name:"", email:"", phone:"", address:"", city:"", state:"", pincode:"" };

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useCart();
  const [form,setForm] = useState(initialForm);
  const [errors,setErrors] = useState({});
  const [busy,setBusy] = useState(false);
  const total = subtotal + (subtotal >= 2500 || subtotal === 0 ? 0 : 99);

  function change(event) { setForm((current)=>({...current,[event.target.name]:event.target.value})); }
  function validate() {
    const next = {};
    if(form.name.trim().length<2) next.name="Enter your full name.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email="Enter a valid email address.";
    if(!/^[6-9]\d{9}$/.test(form.phone)) next.phone="Enter a valid 10-digit Indian mobile number.";
    if(form.address.trim().length<8) next.address="Enter a complete street address.";
    if(!form.city.trim()) next.city="Enter your city.";
    if(!form.state.trim()) next.state="Enter your state.";
    if(!/^\d{6}$/.test(form.pincode)) next.pincode="Enter a 6-digit PIN code.";
    setErrors(next);
    return Object.keys(next).length===0;
  }

  async function placeOrder(event) {
    event.preventDefault();
    if(!validate() || cart.length===0) return;
    setBusy(true);
    const order = { id:`MF-${Date.now().toString().slice(-8)}`, createdAt:new Date().toISOString(), customer:form, items:cart.map(({id,quantity,product})=>({id,quantity,name:product.name,price:product.price,emoji:product.emoji})), subtotal, total, paymentStatus:"Demo order — payment not collected", status:"Order received" };
    try {
      const existing = JSON.parse(localStorage.getItem("merchantflow-orders-v1") || "[]");
      localStorage.setItem("merchantflow-orders-v1",JSON.stringify([order,...existing].slice(0,30)));
      clearCart();
      router.push(`/order-confirmation?id=${order.id}`);
    } catch {
      setErrors({form:"We couldn't save this demo order in your browser. Check local storage and try again."});
    } finally { setBusy(false); }
  }

  if(cart.length===0) return <main className="page-wrap section-wrap"><div className="empty-cart"><h2>Your bag is empty.</h2><p>Add a few things before heading to checkout.</p><Link href="/discover" className="button button-primary">Explore products</Link></div></main>;

  return <main className="page-wrap section-wrap"><div className="page-intro compact"><div className="eyebrow">ALMOST YOURS</div><h1>Let&apos;s make it <span>official.</span></h1><p>This demo checkout stores an order locally. No payment will be collected.</p></div>
    <form className="checkout-layout" onSubmit={placeOrder} noValidate><section className="checkout-form"><div className="form-section"><div className="form-section-title"><span>01</span><div><strong>Contact details</strong><small>Where should we send your confirmation?</small></div></div><div className="form-grid"><Field label="Full name" name="name" value={form.name} onChange={change} error={errors.name} placeholder="Your name"/><Field label="Email address" name="email" value={form.email} onChange={change} error={errors.email} placeholder="you@example.com" type="email"/><Field label="Mobile number" name="phone" value={form.phone} onChange={change} error={errors.phone} placeholder="10-digit number"/></div></div>
    <div className="form-section"><div className="form-section-title"><span>02</span><div><strong>Delivery address</strong><small>Where would you like your order delivered?</small></div></div><div className="form-grid"><Field label="Street address" name="address" value={form.address} onChange={change} error={errors.address} wide placeholder="House number, street, area"/><Field label="City" name="city" value={form.city} onChange={change} error={errors.city} placeholder="City"/><Field label="State" name="state" value={form.state} onChange={change} error={errors.state} placeholder="State"/><Field label="PIN code" name="pincode" value={form.pincode} onChange={change} error={errors.pincode} placeholder="6-digit PIN"/></div></div>
    <div className="demo-payment"><Icon name="shield"/><div><strong>Demo payment mode</strong><p>Submitting this form creates a local demo order only. To accept payments, configure and verify the Razorpay server integration before enabling production checkout.</p></div></div>{errors.form&&<p className="form-error">{errors.form}</p>}<button className="button button-dark place-order" type="submit" disabled={busy}>{busy?"Placing demo order…":`Place demo order · ${formatPrice(total)}`} <Icon name="arrow-right"/></button></section>
    <aside className="order-summary"><div className="panel-heading"><strong>In your bag</strong><span>{cart.length} lines</span></div>{cart.map(item=><div className="checkout-item" key={item.id}><span>{item.product.emoji} {item.product.name} × {item.quantity}</span><strong>{formatPrice(item.product.price*item.quantity)}</strong></div>)}<div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{total===subtotal?"FREE":formatPrice(99)}</span></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><div className="checkout-assurance"><Icon name="shield" size={16}/> Your details stay in this demo session</div></aside></form>
  </main>;
}

function Field({label,name,value,onChange,error,placeholder,type="text",wide=false}) {
  return <label className={wide?"field field-wide":"field"}><span>{label}</span><input name={name} value={value} onChange={onChange} placeholder={placeholder} type={type} autoComplete="on"/>{error&&<small className="field-error">{error}</small>}</label>;
}
