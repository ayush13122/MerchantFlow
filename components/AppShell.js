"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Icon } from "@/components/Icon";

const links = [
  { href:"/", label:"Home", icon:"home" },
  { href:"/discover", label:"Discover", icon:"search" },
  { href:"/assistant", label:"AI Assistant", icon:"sparkles" },
  { href:"/orders", label:"Orders", icon:"package" },
  { href:"/growth", label:"Growth", icon:"chart" }
];

export function AppShell({ children }) {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return <>
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="MerchantFlow home" onClick={()=>setOpen(false)}>
          <span className="brand-mark"><Icon name="arrow-right" size={17}/></span>
          <span className="brand-name">Merchant<span>Flow</span></span>
        </Link>
        <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {links.map(link=><Link key={link.href} href={link.href} onClick={()=>setOpen(false)} className={(pathname===link.href || (link.href!=="/" && pathname.startsWith(link.href)))?"nav-link active":"nav-link"}><Icon name={link.icon} size={15}/>{link.label}</Link>)}
          <Link href="/cart" onClick={()=>setOpen(false)} className={pathname==="/cart"?"nav-link active":"nav-link"}><span className="nav-cart-icon"><Icon name="bag" size={15}/>{count>0&&<b>{count>99?"99+":count}</b>}</span>Cart</Link>
        </nav>
        <div className="header-actions">
          <Link href="/assistant" className="header-cta"><Icon name="sparkles" size={14}/> Try AI Assistant</Link>
          <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open}><Icon name={open?"close":"menu"}/></button>
        </div>
      </div>
    </header>
    {children}
    <footer className="site-footer">
      <div className="footer-main section-wrap">
        <div className="footer-brand-col"><Link href="/" className="brand footer-brand"><span className="brand-mark"><Icon name="arrow-right" size={17}/></span><span className="brand-name">Merchant<span>Flow</span></span></Link><p>Connect intent. Drive growth.<br/>A more intelligent commerce experience.</p><div className="footer-status"><i/> AI-assisted commerce platform</div></div>
        <div><strong>Explore</strong><Link href="/discover">Product discovery</Link><Link href="/assistant">AI shopping assistant</Link><Link href="/cart">Shopping cart</Link></div>
        <div><strong>Your account</strong><Link href="/orders">Order history</Link><Link href="/checkout">Checkout</Link><Link href="/growth">Merchant insights</Link></div>
        <div><strong>Project</strong><a href="https://github.com/ayush13122/MerchantFlow" target="_blank" rel="noreferrer">GitHub repository</a><a href="mailto:hello@merchantflow.example">Contact</a><span>Built with Next.js</span></div>
      </div>
      <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} MerchantFlow. Connect intent. Drive growth.</span><span>Designed around customer intent <b>✳</b></span></div>
    </footer>
  </>;
}
