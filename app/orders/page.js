"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function OrdersPage() {
  const [orders,setOrders] = useState([]);
  useEffect(()=>{try{setOrders(JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]"));}catch{setOrders([]);}},[]);
  return <main className="page-wrap section-wrap"><div className="page-intro compact"><div className="eyebrow">YOUR MERCHANTFLOW ACTIVITY</div><h1>Order <span>history.</span></h1><p>A simple overview of orders created in this browser.</p></div>
    {orders.length===0?<div className="empty-cart"><div className="empty-bag"><Icon name="package" size={32}/></div><h2>No orders yet.</h2><p>Your orders will show up here after you complete a demo checkout.</p><Link href="/discover" className="button button-primary">Start exploring</Link></div>:<div className="orders-list">{orders.map(order=><article className="order-card" key={order.id}><div className="order-card-head"><div><span className="product-category">ORDER REFERENCE</span><strong>{order.id}</strong></div><span className="order-status"><i/> {order.status}</span></div><div className="order-card-items">{order.items.map(item=><span key={item.id}>{item.emoji} {item.name} × {item.quantity}</span>)}</div><div className="order-card-foot"><span><Icon name="calendar" size={14}/> {new Date(order.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</span><span>Demo total <strong>{formatPrice(order.total)}</strong></span><small>{order.paymentStatus}</small></div></article>)}</div>}
  </main>;
}
