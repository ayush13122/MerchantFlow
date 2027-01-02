"use client";

import Link from "next/link";
import { Suspense,useEffect,useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function OrderConfirmationPage(){
  return <Suspense fallback={<main className="page-shell"><p>Loading order confirmation…</p></main>}><ConfirmationContent/></Suspense>;
}

function ConfirmationContent(){
  const params=useSearchParams();
  const id=params.get("id");
  const [order,setOrder]=useState(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    try{
      const orders=JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]");
      setOrder(orders.find(item=>item.id===id)||null);
    }catch{setOrder(null);}
    finally{setReady(true);}
  },[id]);
  if(!ready)return <main className="page-shell"><div className="confirmation-card"><p>Loading your order details…</p></div></main>;
  if(!order)return <main className="page-shell"><div className="confirmation-card"><span className="confirmation-icon"><Icon name="package" size={27}/></span><h1>Order details unavailable</h1><p>This order was not found in this browser. Orders are currently stored locally on this device.</p><Link href="/orders" className="button button-primary">View my orders</Link></div></main>;

  const verified=order.paymentStatus==="Verified";
  return <main className="page-shell confirmation-page">
    <div className="confirmation-card">
      <span className={verified?"confirmation-icon":"confirmation-icon demo-confirmation-icon"}><Icon name={verified?"check":"clipboard-check"} size={27}/></span>
      <span className="eyebrow">{verified?"PAYMENT CONFIRMATION":"ORDER CONFIRMATION"}</span>
      <h1>{verified?"Payment successful":"Order received"}</h1>
      <p>{verified?"Razorpay has confirmed the payment for this order. Keep the order reference below for your records.":"Your order details have been saved in this browser. Payment is not confirmed, so no payment success is being reported."}</p>
      <div className="confirmation-ref"><span>ORDER REFERENCE</span><strong>{order.id}</strong></div>
      <div className="confirmation-meta-grid">
        <div><span>Order date</span><strong>{new Date(order.createdAt).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})}</strong></div>
        <div><span>Payment method</span><strong>{order.paymentMethod}</strong></div>
        <div><span>Payment status</span><strong className={verified?"paid-text":"pending-text"}>{order.paymentStatus}</strong></div>
      </div>
      <div className="confirmation-detail-block">
        <div className="confirmation-detail-title"><strong>Order items</strong><span>{order.items.length} product lines</span></div>
        {order.items.map((item,index)=><div className="order-product-row" key={order.id+"-"+index}><span>{item.name} × {item.quantity}</span><strong>{formatPrice(item.price*item.quantity)}</strong></div>)}
        <div className="summary-total"><span>Total payable</span><strong>{formatPrice(order.total)}</strong></div>
      </div>
      <div className="confirmation-shipping"><Icon name="map-pin" size={16}/><div><strong>Shipping address</strong><p>{order.customer.address}, {order.customer.city}, {order.customer.state} {order.customer.pincode}</p><small>{order.customer.name} · {order.customer.phone}</small></div></div>
      <div className="confirmation-actions"><Link href="/orders" className="button button-primary">View my orders <Icon name="arrow-right" size={14}/></Link><Link href="/discover" className="button button-secondary">Continue shopping</Link></div>
    </div>
  </main>;
}
