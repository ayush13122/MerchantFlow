"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<main className="page-wrap section-wrap"><p>Loading order details…</p></main>}>
      <ConfirmationContent />
    </Suspense>
  );
}

function ConfirmationContent() {
  const params = useSearchParams();
  const orderId = params.get("id");
  const [order,setOrder] = useState(null);
  useEffect(()=>{
    try {
      const orders=JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]");
      setOrder(orders.find((item)=>item.id===orderId)||null);
    } catch { setOrder(null); }
  },[orderId]);
  return <main className="page-wrap section-wrap"><div className="confirmation-card"><div className="confirmation-icon"><Icon name="check" size={34}/></div><div className="eyebrow">DEMO ORDER CREATED</div><h1>That&apos;s a good <span>choice.</span></h1><p>Your order has been saved in this browser. No payment was collected and nothing has been dispatched.</p><div className="confirmation-number"><span>ORDER REFERENCE</span><strong>{orderId || "Your order"}</strong></div>{order&&<div className="confirmation-order-detail"><span>{order.items.length} product line(s)</span><strong>₹{Number(order.total).toLocaleString("en-IN")}</strong></div>}<div className="confirmation-steps"><div><span>1</span><strong>Order received</strong><small>Your demo order is recorded locally.</small></div><div><span>2</span><strong>Payment not collected</strong><small>Live payment integration is not enabled.</small></div><div><span>3</span><strong>Ready for your next step</strong><small>Review it in the orders page.</small></div></div><div className="confirmation-actions"><Link className="button button-dark" href="/orders">View my orders <Icon name="arrow-right"/></Link><Link className="button button-quiet" href="/discover">Continue exploring</Link></div></div></main>;
}
