"use client";

import Link from "next/link";
import { useEffect,useState } from "react";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function OrdersPage(){
  const [orders,setOrders]=useState([]);
  useEffect(()=>{try{setOrders(JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]"));}catch{setOrders([]);}},[]);
  return <main className="page-shell"><header className="page-heading"><div><span className="eyebrow">YOUR MERCHANTFLOW ACTIVITY</span><h1>Your orders.</h1><p>Review demo orders and Razorpay test transactions recorded in this browser.</p></div><span className="page-count">{orders.length} ORDERS</span></header>
    {!orders.length?<div className="empty-cart"><span><Icon name="package" size={26}/></span><h2>No orders yet</h2><p>When you create a demo order or complete a test checkout, it will appear here.</p><Link className="button button-primary" href="/discover">Start shopping <Icon name="arrow-up-right" size={13}/></Link></div>:<div className="order-list">{orders.map(order=><article className="order-card" key={order.id}><div className="order-card-top"><div><strong>{order.id}</strong><small>{new Date(order.createdAt).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})} · {order.paymentMethod}</small></div><span className="status-pill">{order.paymentStatus}</span></div><div className="order-product-list">{order.items.map((item,index)=><div className="order-product-row" key={`${order.id}-${item.id}-${index}`}><span>{item.name} × {item.quantity}</span><strong>{formatPrice(item.price*item.quantity)}</strong></div>)}</div><div className="order-card-bottom"><span>Delivery to {order.customer.city}, {order.customer.state}</span><span>Total <strong>{formatPrice(order.total)}</strong></span></div></article>)}</div>}
  </main>;
}
