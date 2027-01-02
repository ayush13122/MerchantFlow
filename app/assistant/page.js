"use client";

import { useEffect, useRef, useState } from "react";
import { answerShoppingQuery } from "@/lib/assistant";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { Icon } from "@/components/Icon";

const prompts=["Find wireless headphones under ₹7,000","Help me choose a laptop for college","Show me running shoes for daily workouts","Find a travel backpack with a laptop sleeve"];

export default function AssistantPage(){
  const [messages,setMessages]=useState([{id:"welcome",role:"assistant",text:"Hi! I'm MerchantFlow AI. Tell me what you're looking for, what matters most, or how much you'd like to spend. I'll help you build a shortlist from the MerchantFlow catalogue.",products:[]}]);
  const [input,setInput]=useState("");
  const [busy,setBusy]=useState(false);
  const [selected,setSelected]=useState(null);
  const endRef=useRef(null);

  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"});},[messages,busy]);

  async function send(value=input){
    const query=value.trim();
    if(!query||busy)return;
    setMessages(current=>[...current,{id:`u-${Date.now()}`,role:"user",text:query,products:[]}]);
    setInput("");
    setBusy(true);
    try{
      const response=await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Assistant request failed");
      setMessages(current=>[...current,{id:`a-${Date.now()}`,role:"assistant",text:data.message||"Here are some catalogue picks to explore.",products:data.products||[],mode:data.mode||"local-catalog"}]);
    }catch{
      const fallback=answerShoppingQuery(query);
      setMessages(current=>[...current,{id:`a-${Date.now()}`,role:"assistant",text:fallback.message,products:fallback.products,mode:"local-catalog"}]);
    }finally{setBusy(false);}
  }

  return <main className="page-shell">
    <header className="page-heading"><div><span className="eyebrow">PERSONAL SHOPPING ASSISTANT</span><h1>Commerce starts with a conversation.</h1><p>Describe the product, your budget or the job it needs to do. MerchantFlow turns your intent into catalogue matches.</p></div><span className="page-count">AI · CATALOGUE MODE</span></header>
    <div className="assistant-layout">
      <section className="assistant-panel">
        <div className="assistant-panel-head"><span className="assistant-logo"><Icon name="sparkles" size={17}/></span><div><strong>MerchantFlow AI Assistant</strong><small>Intent understanding · Product discovery · Recommendations</small></div><span className="online-pill"><i/> Ready</span></div>
        <div className="assistant-messages">
          {messages.map(message=><div key={message.id} className={message.role==="user"?"message-row user":"message-row"}><span className="message-avatar">{message.role==="user"?"YOU":<Icon name="sparkles" size={14}/>}</span><div className="message-body"><div className="message-bubble">{message.text}</div>{message.products?.length>0&&<div className="assistant-recommendations">{message.products.slice(0,4).map(product=><ProductCard key={product.id} product={product} onClick={setSelected}/>)}</div>}<div className="message-time">{message.mode==="gemini-assisted"?"Gemini-assisted response":"Catalogue-grounded response"}</div></div></div>)}
          {busy&&<div className="typing">MerchantFlow is matching products…</div>}
          <div ref={endRef}/>
        </div>
        <div className="assistant-composer">
          {messages.length===1&&<div className="suggested-prompts">{prompts.map(prompt=><button key={prompt} onClick={()=>send(prompt)}>{prompt}</button>)}</div>}
          <form className="assistant-input-row" onSubmit={event=>{event.preventDefault();send();}}><textarea rows={1} value={input} onChange={event=>setInput(event.target.value)} onKeyDown={event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();send();}}} placeholder="Ask me to find products, compare options, or stay within a budget…" aria-label="Message MerchantFlow AI"/><button type="submit" disabled={!input.trim()||busy} aria-label="Send message"><Icon name="arrow-up-right"/></button></form>
        </div>
      </section>
      <aside className="assistant-aside">
        <div className="aside-card"><span className="eyebrow">TRY A PROMPT</span><h3>What are you shopping for?</h3>{prompts.map(prompt=><button className="prompt-suggestion" key={prompt} onClick={()=>send(prompt)}>{prompt}<Icon name="arrow-up-right" size={13}/></button>)}</div>
        <div className="aside-card"><span className="eyebrow">HOW IT WORKS</span><h3>Recommendations with context.</h3><p>MerchantFlow uses your budget and product requirements to find relevant products in the MerchantFlow catalogue. Confirm product details before purchasing.</p></div>
      </aside>
    </div>
    {selected&&<ProductModal product={selected} onClose={()=>setSelected(null)}/>}
  </main>;
}
