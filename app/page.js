"use client";

import Link from "next/link";
import { useState } from "react";
import { PRODUCTS, CATEGORIES, formatPrice } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { Icon } from "@/components/Icon";

const journey=[
  ["01","Understand intent","Translate natural language into structured shopping intent."],
  ["02","Discover","Find products that match the customer's actual needs."],
  ["03","Recommend","Help customers compare and make confident decisions."],
  ["04","Checkout","Move from product selection to a secure payment flow."],
  ["05","Grow","Turn customer intent into merchant growth signals."]
];
const prompts=[
  ["Customer request","I need wireless headphones under ₹7,000 with long battery life."],
  ["AI understanding","Budget, use case and battery preference identified."],
  ["Product matching","Relevant catalogue options ranked for the shopper."]
];

export default function HomePage(){
  const [selected,setSelected]=useState(null);
  const heroProducts=PRODUCTS.filter(p=>["e001","e003","t001"].includes(p.id));
  const featured=PRODUCTS.filter(p=>p.featured).slice(0,4);
  return <main className="home-page">
    <div className="home-ambient"/><div className="home-grid-bg"/>
    <div className="home-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow"><i className="eyebrow-dot"/> AI-ASSISTED COMMERCE PLATFORM</span>
          <h1>Commerce begins<br/>with <span>intent.</span></h1>
          <h2 className="hero-tagline">Connect Intent. Drive Growth.</h2>
          <p className="hero-description">MerchantFlow understands what customers want, discovers relevant products, guides decisions, and turns every interaction into a growth opportunity.</p>
          <div className="hero-actions">
            <Link href="/assistant" className="button button-primary"><Icon name="sparkles" size={15}/> Explore with AI <Icon name="arrow-up-right" size={14}/></Link>
            <Link href="/discover" className="button button-secondary">Explore products <Icon name="arrow-up-right" size={14}/></Link>
          </div>
          <div className="hero-capabilities">
            <div><strong>AI powered</strong><span>Natural language understanding</span></div>
            <div><strong>Smarter discovery</strong><span>Relevant products, in seconds</span></div>
            <div><strong>Growth focused</strong><span>Insights that guide better decisions</span></div>
          </div>
        </div>

        <div className="hero-demo-card">
          <div className="demo-card-head"><div className="demo-agent"><span className="agent-avatar"><Icon name="sparkles" size={16}/></span><div><strong>MerchantFlow AI</strong><small>Shopping assistant · Catalogue mode</small></div></div><span className="online-pill"><i/> Online</span></div>
          <div className="demo-chat">
            <div className="chat-preview-user">“I need wireless headphones under ₹7,000 with long battery life.”</div>
            <div className="chat-preview-ai"><span><Icon name="sparkles" size={13}/></span><div>Based on your budget and battery preference, here are three catalogue matches to compare.</div></div>
            <div className="demo-products">{heroProducts.map(p=><button className="demo-product" key={p.id} onClick={()=>setSelected(p)}><img src={p.image} alt={p.name}/><div><strong>{p.name}</strong><small>{formatPrice(p.price)}</small></div></button>)}</div>
            <div className="demo-flow"><span>✓ Intent understood</span><span>→</span><span>✓ Products matched</span><span>→</span><span>✓ Ready to explore</span></div>
          </div>
        </div>
      </section>

      <section className="capability-strip">
        <div className="capability-card">
          <div className="capability-item"><span className="capability-icon"><Icon name="message" size={16}/></span><div><h4>Natural language intent</h4><p>Understand what customers actually want.</p></div></div>
          <div className="capability-item"><span className="capability-icon"><Icon name="search" size={16}/></span><div><h4>AI product discovery</h4><p>Match intent with relevant products.</p></div></div>
          <div className="capability-item"><span className="capability-icon"><Icon name="shield" size={16}/></span><div><h4>Intelligent checkout</h4><p>Move from decision to payment securely.</p></div></div>
          <div className="capability-item"><span className="capability-icon"><Icon name="chart" size={16}/></span><div><h4>Merchant growth</h4><p>Turn intent into actionable opportunities.</p></div></div>
        </div>
      </section>

      <section className="journey-section">
        <div className="center-heading"><span className="eyebrow">THE MERCHANTFLOW JOURNEY</span><h2 className="section-title">From intent to growth.</h2><p className="section-subtitle">One intelligent journey from the customer&apos;s first request to the merchant&apos;s next opportunity.</p></div>
        <div className="journey-steps">{journey.map(([number,title,desc])=><article className="journey-card" key={number}><span className="journey-number">{number}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="split-section">
        <div className="split-copy"><span className="eyebrow">AI COMMERCE EXPERIENCE</span><h2 className="section-title">Commerce starts<br/>with a conversation.</h2><p className="section-subtitle">Instead of forcing customers through endless filters, MerchantFlow lets them describe what they need and turns that intent into a useful shortlist.</p><Link href="/assistant" className="button button-primary">Try AI assistant <Icon name="arrow-up-right" size={14}/></Link></div>
        <div className="preview-panel"><div className="preview-panel-top"><strong>Conversation preview</strong><span className="online-pill"><i/> Local catalogue</span></div><div className="conversation-stack"><div className="chat-preview-user">“Help me choose a useful college backpack.”</div><div className="chat-preview-ai"><span><Icon name="sparkles" size={13}/></span><div>I’ll compare capacity, laptop protection and everyday comfort, then narrow it to a few options.</div></div><div className="preview-product-row">{PRODUCTS.filter(p=>p.category==="travel").slice(0,3).map(p=><button className="demo-product" key={p.id} onClick={()=>setSelected(p)}><img src={p.image} alt={p.name}/><div><strong>{p.name}</strong><small>{formatPrice(p.price)}</small></div></button>)}</div></div></div>
      </section>

      <section className="split-section growth-section">
        <div className="split-copy"><span className="eyebrow">MERCHANT GROWTH INTELLIGENCE</span><h2 className="section-title">Every customer intent<br/>is a growth signal.</h2><p className="section-subtitle">Connect customer conversations with merchant intelligence — revealing what customers want, where they hesitate, and which opportunities could improve conversion and basket size.</p><Link href="/growth" className="button button-primary">Explore growth intelligence <Icon name="arrow-up-right" size={14}/></Link></div>
        <div className="growth-signal-list">
          <div className="growth-signal-card"><span className="signal-index">01</span><div><strong>Customer signal</strong><p>“Laptop shoppers frequently explore accessories.”</p></div><span className="signal-trend">+18% interest</span></div>
          <div className="growth-signal-card"><span className="signal-index">02</span><div><strong>AI opportunity</strong><p>Recommend relevant accessories before checkout.</p></div><span className="signal-trend">Cross-sell</span></div>
          <div className="growth-signal-card"><span className="signal-index">03</span><div><strong>Growth impact</strong><p>Create contextual product bundles and recommendations.</p></div><span className="signal-trend">AOV opportunity</span></div>
        </div>
      </section>

      <section className="homepage-section">
        <div className="section-head"><div><span className="eyebrow">CURATED COLLECTIONS</span><h2 className="section-title">Explore by category.</h2><p className="section-subtitle">A diverse demo catalogue across everyday technology, style, home and travel.</p></div><Link href="/discover" className="text-link">All products <Icon name="arrow-up-right" size={14}/></Link></div>
        <div className="category-showcase">{CATEGORIES.filter(c=>c.id!=="all").map(cat=><Link key={cat.id} className="category-showcase-card" href={`/discover?category=${cat.id}`}><span>{cat.emoji}</span><div><strong>{cat.label}</strong><small>Explore curated picks <Icon name="arrow-up-right" size={10}/></small></div></Link>)}</div>
      </section>

      <section className="homepage-section">
        <div className="section-head"><div><span className="eyebrow">THE SHORTLIST</span><h2 className="section-title">Products worth a closer look.</h2><p className="section-subtitle">A few standouts from the MerchantFlow demo catalogue.</p></div><Link href="/discover" className="text-link">Discover everything <Icon name="arrow-up-right" size={14}/></Link></div>
        <div className="featured-grid">{featured.map(p=><ProductCard key={p.id} product={p} onClick={setSelected}/>)}</div>
      </section>

      <section className="homepage-cta"><span className="eyebrow">YOUR NEXT COMMERCE EXPERIENCE</span><h2>Ready to turn intent into growth?</h2><p>Explore products, talk to MerchantFlow AI, and experience a more connected commerce journey from discovery to checkout.</p><div className="homepage-cta-actions"><Link href="/assistant" className="button button-primary">Try MerchantFlow AI <Icon name="arrow-up-right" size={14}/></Link><Link href="/discover" className="button button-secondary">Explore products</Link></div></section>
    </div>
    {selected&&<ProductModal product={selected} onClose={()=>setSelected(null)}/>}
  </main>;
}
