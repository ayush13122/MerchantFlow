"use client";

import { useState } from "react";
import { answerShoppingQuery } from "@/lib/assistant";
import { ProductCard } from "@/components/ProductCard";
import { Icon } from "@/components/Icon";

const starters = ["Wireless headphones for everyday use","A useful gift under ₹2,500","Help me choose a work backpack","Compare tech essentials"];

export default function AssistantPage() {
  const [messages,setMessages] = useState([{role:"assistant",text:"Hey there! Tell me what you're shopping for. A budget, a use case, or even a half-formed idea is plenty to get started.",products:[]}]);
  const [value,setValue] = useState("");
  const [busy,setBusy] = useState(false);

  async function send(query=value) {
    const text=query.trim();
    if(!text||busy) return;
    setMessages((current)=>[...current,{role:"user",text}]);
    setValue("");
    setBusy(true);
    try {
      const response=await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:text})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Assistant unavailable");
      setMessages((current)=>[...current,{role:"assistant",text:data.message,products:data.products||[],mode:data.mode}]);
    } catch {
      const fallback=answerShoppingQuery(text);
      setMessages((current)=>[...current,{role:"assistant",text:fallback.message,products:fallback.products,mode:"local-catalog"}]);
    } finally { setBusy(false); }
  }

  return <main className="page-wrap section-wrap assistant-page"><div className="page-intro compact"><div className="eyebrow">YOUR PERSONAL SHOPPING SIDEKICK</div><h1>Let&apos;s find the <span>right thing.</span></h1><p>Think out loud. We&apos;ll help turn the idea into a shortlist.</p></div>
    <div className="assistant-workspace"><div className="assistant-chat"><div className="chat-top"><div className="assistant-avatar"><Icon name="sparkles"/></div><div><strong>MerchantFlow assistant</strong><span><i/> Ready to help</span></div><span className="chat-mode">CATALOG MODE</span></div>
      <div className="chat-messages">{messages.map((message,index)=><div className={message.role==="user"?"chat-row user-row":"chat-row"} key={index}><div className="chat-avatar">{message.role==="user"?"You":"✳"}</div><div className="chat-content"><div className="chat-bubble">{message.text}</div>{message.products?.length>0&&<div className="assistant-products">{message.products.map(product=><ProductCard key={product.id} product={product}/>)}</div>}</div></div>)}{busy&&<div className="chat-row"><div className="chat-avatar">✳</div><div className="typing-indicator"><i/><i/><i/></div></div>}</div>
      <div className="chat-composer"><form onSubmit={(event)=>{event.preventDefault();send();}}><input value={value} onChange={(event)=>setValue(event.target.value)} placeholder="I'm looking for..." aria-label="Message the shopping assistant"/><button disabled={!value.trim()||busy} aria-label="Send message"><Icon name="arrow-up-right"/></button></form><small>Helpful suggestions based on the local product catalogue. Always check product details before purchasing.</small></div>
    </div><div className="assistant-aside"><div className="aside-card"><div className="eyebrow">NOT SURE WHERE TO START?</div><h3>Try asking...</h3>{starters.map((prompt)=><button className="prompt-chip" key={prompt} onClick={()=>send(prompt)}>{prompt}<Icon name="arrow-up-right" size={14}/></button>)}</div><div className="aside-note"><Icon name="shield"/><div><strong>Grounded recommendations</strong><p>Suggestions come from the available demo catalogue. No external product claims are made.</p></div></div></div></div>
  </main>;
}
