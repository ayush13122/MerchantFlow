"use client";

import Link from "next/link";
import { useEffect,useState } from "react";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function OrdersPage(){
  const [orders,setOrders]=useState([]);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    try{setOrders(JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]"));}
    catch{setOrders([]);}
    finally{setReady(true);}
  },[]);
  return <main className="page-shell orders-page">
    <header className="page-heading">
      <div><span className="eyebrow">YOUR MERCHANTFLOW ACCOUNT</span><h1>My orders</h1><p>Track your recent purchases, payment status and delivery details.</p></div>
      <span className="page-count">{orders.length} {orders.length===1?"ORDER":"ORDERS"}</span>
    </header>
    {!ready?<div className="empty-cart"><p>Loading your orders…</p></div>:!orders.length?
      <div className="empty-cart"><span><Icon name="package" size={26}/></span><h2>No orders yet</h2><p>Your completed Razorpay payments and clearly labelled demo orders will appear here.</p><Link className="button button-primary" href="/discover">Start shopping <Icon name="arrow-up-right" size={13}/></Link></div>
      :<div className="orders-list">{orders.map(order=>{
        const verified=order.paymentStatus==="Verified";
        return <article className="account-order-card" key={order.id}>
          <div className="account-order-head">
            <div><span className="order-kicker">ORDER REFERENCE</span><strong>{order.id}</strong><small>{new Date(order.createdAt).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})}</small></div>
            <span className={verified?"order-payment-status verified":"order-payment-status pending"}><i/>{verified?"Payment verified":order.paymentStatus}</span>
          </div>
          <div className="account-order-items">
            {order.items.map((item,index)=><div className="account-order-item" key={order.id+"-"+item.id+"-"+index}>
              <img src={item.image} alt={item.name}/>
              <div><strong>{item.name}</strong><span>Quantity: {item.quantity}</span></div>
              <b>{formatPrice(item.price*item.quantity)}</b>
            </div>)}
          </div>
          <div className="account-order-foot">
            <div><span>Payment method</span><strong>{order.paymentMethod}</strong></div>
            <div><span>Ship to</span><strong>{[order.customer?.city,order.customer?.state,order.customer?.pincode].filter(Boolean).join(", ")||"Address on checkout"}</strong></div>
            <div><span>Order total</span><strong className="account-order-total">{formatPrice(order.total)}</strong></div>
          </div>
          {order.customer?.address&&<p className="account-order-address"><Icon name="map-pin" size={13}/>{order.customer.address}, {order.customer.city}, {order.customer.state} {order.customer.pincode}</p>}
          <div className="account-order-actions"><Link href={"/order-confirmation?id="+order.id} className="text-link">View order details <Icon name="arrow-up-right" size={13}/></Link></div>
        </article>;
      })}</div>}
  </main>;
}
