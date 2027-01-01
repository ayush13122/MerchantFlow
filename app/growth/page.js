"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PRODUCTS, formatPrice } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { Icon } from "@/components/Icon";

const kpis=[
  {label:"Total revenue",value:"₹12,45,000",change:"+14%",highlight:false},
  {label:"Total orders",value:"842",change:"+8%",highlight:false},
  {label:"Conversion rate",value:"3.2%",change:"+0.5%",highlight:false},
  {label:"Average order value",value:"₹1,478",change:"+2%",highlight:false},
  {label:"AI-assisted purchases",value:"412",change:"+42%",highlight:true},
  {label:"AI-influenced revenue",value:"₹5,80,000",change:"+56%",highlight:true}
];
const revenue=[{day:"MON",value:42,amount:"₹1.8L"},{day:"TUE",value:57,amount:"₹2.3L"},{day:"WED",value:48,amount:"₹2.0L"},{day:"THU",value:72,amount:"₹3.1L"},{day:"FRI",value:61,amount:"₹2.6L"},{day:"SAT",value:86,amount:"₹3.8L"},{day:"SUN",value:100,amount:"₹4.4L"}];
const intents=[
  {query:"Wireless headphones under ₹7,000",category:"Electronics",demand:"High",opportunity:"Cross-sell travel cases",action:"Enable recommendations"},
  {query:"Laptop for college",category:"Electronics",demand:"Very high",opportunity:"Bundle with backpacks",action:"Create college bundle"},
  {query:"Running shoes for daily workouts",category:"Sports",demand:"High",opportunity:"Recommend training socks",action:"Enable cross-sell"},
  {query:"Beauty products for daily use",category:"Beauty",demand:"Medium",opportunity:"Promote skincare kits",action:"Highlight daily sets"}
];
const insights=[
  {title:"Cross-category correlation",insight:"Customers interested in audio products also explore travel accessories.",opportunity:"Recommend complementary organisers and carry cases during checkout.",action:"Enable contextual cross-sell."},
  {title:"High-intent browsing",insight:"Laptop shoppers compare bags, keyboards and desk accessories.",opportunity:"Improve basket value through relevant bundles.",action:"Create a work-from-anywhere bundle."}
];
const opportunities=[
  {title:"Increase accessory attach rate",why:"Complementary products can make a purchase more useful.",action:"Deploy relevant bundles"},
  {title:"Improve high-intent search conversion",why:"Customers with clear requirements need fewer, better options.",action:"Refine AI intent matching"},
  {title:"Reduce decision friction",why:"A focused shortlist can make product comparison easier.",action:"Enable guided curation"}
];

export default function GrowthPage(){
  const [orders,setOrders]=useState([]);
  const [selected,setSelected]=useState(null);
  useEffect(()=>{try{setOrders(JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]"));}catch{setOrders([]);}},[]);
  const localRevenue=orders.reduce((sum,order)=>sum+Number(order.total||0),0);
  const recommended=PRODUCTS.filter(product=>["travel","electronics"].includes(product.category)).slice(0,4);

  return <main className="page-shell">
    <header className="growth-header"><div><span className="eyebrow"><i className="eyebrow-dot"/> GROWTH COMMAND CENTER</span><h1>Merchant Growth Intelligence</h1><p>Understand what customers want, identify opportunities, and make more informed merchandising decisions.</p></div><div className="growth-header-meta"><span className="demo-badge">SIMULATED ANALYTICS MODE</span><span className="growth-period">Last 7 days · Sample reporting period</span></div></header>

    <section className="growth-section"><div className="section-head"><div><h2 className="section-title">Performance overview</h2><p className="section-subtitle">Illustrative merchant KPIs — not connected to live payment records.</p></div><span className="page-count">DEMO DATA</span></div><div className="kpi-grid">{kpis.map(item=><article className={item.highlight?"kpi-card highlight":"kpi-card"} key={item.label}><span className="kpi-label">{item.label}</span><div className="kpi-value-row"><strong className="kpi-value">{item.value}</strong><span className="kpi-change">↗ {item.change}</span></div></article>)}</div></section>

    <section className="growth-section"><h2 className="section-title">Revenue & AI impact</h2><div className="chart-grid">
      <article className="chart-card"><h3>Revenue trend · Last 7 days</h3><div className="bar-chart">{revenue.map(item=><div className="bar-column" key={item.day}><span className="bar-value">{item.amount}</span><div className="bar-fill" style={{height:item.value+"%"}}/><span className="bar-label">{item.day}</span></div>)}</div></article>
      <article className="chart-card"><h3>Discovery channel mix</h3><div className="horizontal-bars">{[{label:"AI-assisted",value:46},{label:"Direct search",value:34},{label:"Category browsing",value:20}].map(item=><div className="horizontal-bar-row" key={item.label}><span>{item.label}</span><div className="horizontal-track"><div className="horizontal-fill" style={{width:item.value+"%"}}/></div><strong>{item.value}%</strong></div>)}</div><p style={{fontSize:8,color:"var(--subtle)",marginTop:13}}>Illustrative distribution for dashboard demonstration.</p></article>
    </div></section>

    <section className="growth-section"><div className="section-head"><div><h2 className="section-title">Customer intent mapping</h2><p className="section-subtitle">Example requests translated into possible merchandising opportunities.</p></div></div><div className="intent-table-wrap"><table className="intent-table"><thead><tr><th>Captured intent</th><th>Category</th><th>Demand</th><th>Opportunity</th><th>Suggested action</th></tr></thead><tbody>{intents.map(row=><tr key={row.query}><td>{row.query}</td><td><span className="table-badge">{row.category}</span></td><td className={row.demand==="Medium"?"demand-medium":"demand-high"}>{row.demand}</td><td>{row.opportunity}</td><td>{row.action}</td></tr>)}</tbody></table></div></section>

    <section className="growth-section growth-two-col"><div><h2 className="section-title">AI growth insights</h2><div className="insight-list">{insights.map(item=><article className="insight-card" key={item.title}><span className="insight-icon"><Icon name="sparkles" size={15}/></span><div><strong>{item.title}</strong><p><b>Insight:</b> {item.insight}</p><p><b>Opportunity:</b> {item.opportunity}</p><p className="insight-action">Action: {item.action}</p></div></article>)}</div></div><div><h2 className="section-title">Growth opportunities</h2><div className="opportunity-list">{opportunities.map((item,index)=><article className="opportunity-card" key={item.title}><span className="signal-index">0{index+1}</span><div><strong>{item.title}</strong><p>{item.why}</p><span className="insight-action">↗ {item.action}</span></div></article>)}</div></div></section>

    <section className="growth-section"><div className="section-head"><div><h2 className="section-title">AI cross-sell preview</h2><p className="section-subtitle">Sample complementary products a shopper might consider after exploring electronics and travel.</p></div><Link className="text-link" href="/discover">Browse catalogue <Icon name="arrow-up-right" size={13}/></Link></div><div className="cross-sell-grid">{recommended.map(product=><ProductCard key={product.id} product={product} onClick={setSelected}/>)}</div></section>

    <section className="growth-section"><article className="chart-card" style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:18,flexWrap:"wrap"}}><div><span className="eyebrow">YOUR LOCAL DEMO ORDERS</span><h3 style={{font:"800 23px Manrope",margin:"8px 0"}}>{formatPrice(localRevenue)}</h3><p style={{fontSize:9,color:"var(--muted)",margin:0}}>Value of {orders.length} demo order(s) saved in this browser. These are not verified payments.</p></div><Link className="button button-secondary" href="/orders">View order history <Icon name="arrow-up-right" size={13}/></Link></article></section>
    {selected&&<ProductModal product={selected} onClose={()=>setSelected(null)}/>}
  </main>;
}
