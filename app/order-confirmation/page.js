"use client";

import Link from "next/link";
import { Suspense,useEffect,useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

export default function OrderConfirmationPage(){return <Suspense fallback={<main className="page-shell"><p>Loading order confirmation…</p></main>}><ConfirmationContent/></Suspense>;}

function ConfirmationContent(){
  const params=useSearchParams();
  const id=params.get("id");
  const [order,setOrder]=useState(null);
  useEffect(()=>{try{const orders=JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]");setOrder(orders.find(item=>item.id===id)||null);}catch{setOrder(null);}},[id]);
  return <main className="page-shell"><div className="confirmation-card"><span className="confirmation-icon"><Icon name="check" size={27}/></span><span className="eyebrow">ORDER STATUS</span><h1>{order?.paymentStatus==="Verified"?"Payment verified.":"Demo order created."}</h1><p>{order?.paymentStatus==="Verified"?"Your Razorpay test payment signature was verified successfully. This is still a test transaction, not a live customer payment.":"Your order has been saved in this browser. No payment was collected."}</p><div className="confirmation-ref"><span>ORDER REFERENCE</span><strong>{order?.id||id||"Not available"}</strong></div>{order&&<><div className="order-product-list">{order.items.map((item,index)=><div className="order-product-row" key={index}><span>{item.name} × {item.quantity}</span><strong>{formatPrice(item.price*item.quantity)}</strong></div>)}</div><div className="summary-total"><span>Order total</span><strong>{formatPrice(order.total)}</strong></div></>}<div className="confirmation-actions"><Link href="/orders" className="button button-primary">View orders <Icon name="arrow-right" size={14}/></Link><Link href="/discover" className="button button-secondary">Continue shopping</Link></div></div></main>;
}
