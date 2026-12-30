"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { formatPrice } from "@/lib/products";

const seed = [{label:"Mon",revenue:3200,orders:5},{label:"Tue",revenue:4600,orders:7},{label:"Wed",revenue:3900,orders:6},{label:"Thu",revenue:6100,orders:9},{label:"Fri",revenue:5200,orders:8},{label:"Sat",revenue:7800,orders:12},{label:"Sun",revenue:6900,orders:10}];

export default function GrowthPage() {
  const [orders,setOrders]=useState([]);
  useEffect(()=>{try{setOrders(JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]"));}catch{setOrders([]);}},[]);
  const paidDemoRevenue=orders.reduce((sum,order)=>sum+Number(order.total||0),0);
  const max=Math.max(...seed.map((item)=>item.revenue));
  const categories=[{name:"Tech & electronics",share:38,color:"var(--chart-one)"},{name:"Home & living",share:27,color:"var(--chart-two)"},{name:"Style & accessories",share:21,color:"var(--chart-three)"},{name:"Travel & outdoors",share:14,color:"var(--chart-four)"}];
  return <main className="page-wrap section-wrap"><div className="page-intro compact growth-intro"><div><div className="eyebrow">THE MERCHANT WORKSPACE</div><h1>Make every <span>move count.</span></h1><p>A sample growth view for understanding sales, orders, and what customers explore.</p></div><div className="demo-data-badge"><i/> SAMPLE ANALYTICS</div></div>
    <div className="growth-stats"><Metric label="Demo order value" value={formatPrice(paidDemoRevenue)} change={`${orders.length} browser orders`} icon="chart"/><Metric label="Demo orders" value={String(orders.length)} change="Locally recorded" icon="package"/><Metric label="Average order value" value={formatPrice(orders.length?paidDemoRevenue/orders.length:0)} change="Based on demo orders" icon="bag"/><Metric label="Catalog products" value="12" change="Across 6 categories" icon="sparkles"/></div>
    <div className="growth-grid"><section className="analytics-panel"><div className="panel-heading"><div><strong>Weekly revenue snapshot</strong><small>Illustrative sample data · not connected to payment records</small></div><span className="period-pill">LAST 7 DAYS</span></div><div className="chart-total"><strong>{formatPrice(seed.reduce((sum,item)=>sum+item.revenue,0))}</strong><span>Sample gross sales</span></div><div className="bar-chart">{seed.map((item)=><div className="bar-column" key={item.label}><div className="bar-value">{formatPrice(item.revenue)}</div><div className="bar-track"><div className="bar-fill" style={{height:`${item.revenue/max*100}%`}}/></div><span>{item.label}</span></div>)}</div></section>
      <section className="analytics-panel"><div className="panel-heading"><div><strong>Category interest</strong><small>Illustrative browsing mix</small></div><Icon name="filter"/></div><div className="category-donut"><div><strong>100%</strong><span>Sample mix</span></div></div><div className="category-legend">{categories.map((item,index)=><div key={item.name}><i className={`legend-dot legend-${index}`}/><span>{item.name}</span><strong>{item.share}%</strong></div>)}</div></section>
    </div>
    <section className="analytics-panel insight-panel"><div className="panel-heading"><div><strong>Ideas worth exploring</strong><small>Product and merchandising prompts based on the sample view</small></div><Icon name="sparkles"/></div><div className="insight-list"><div><span>01</span><div><strong>Make popular categories easier to browse</strong><p>Bring the most explored collections closer to the homepage and simplify the path to product details.</p></div><b>DISCOVERY</b></div><div><span>02</span><div><strong>Help customers compare before they commit</strong><p>Clear product attributes and useful recommendations can help shoppers make more confident decisions.</p></div><b>CONVERSION</b></div><div><span>03</span><div><strong>Use order data to learn what works</strong><p>Connect a real database and verified payment webhooks before using revenue metrics for business decisions.</p></div><b>OPERATIONS</b></div></div></section>
    <div className="growth-cta"><div><strong>Ready to explore the shopper experience?</strong><span>See how discovery, recommendations, and checkout fit together.</span></div><Link href="/discover" className="button button-dark">Open storefront <Icon name="arrow-up-right"/></Link></div>
  </main>;
}

function Metric({label,value,change,icon}){return <div className="metric-card"><div className="metric-top"><span>{label}</span><Icon name={icon}/></div><strong>{value}</strong><small>{change}</small></div>}
