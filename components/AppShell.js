"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Icon } from "@/components/Icon";

const links = [
  { href:"/", label:"Home" },
  { href:"/discover", label:"Discover" },
  { href:"/assistant", label:"Assistant" },
  { href:"/orders", label:"Orders" },
  { href:"/growth", label:"For business" }
];

export function AppShell({ children }) {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return <>
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">m.</span><span>merchant<span>flow</span></span></Link>
        <nav className={open ? "main-nav nav-open" : "main-nav"}>
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={(pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))) ? "nav-link active" : "nav-link"}>{link.label}</Link>)}
        </nav>
        <div className="header-actions"><Link href="/discover" className="icon-action" aria-label="Search products"><Icon name="search" /></Link><Link href="/cart" className="cart-action" aria-label={`Shopping bag, ${count} items`}><Icon name="bag" /><span>Bag</span><b>{count}</b></Link><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation"><Icon name={open ? "close" : "menu"} /></button></div>
      </div>
    </header>
    {children}
    <footer className="site-footer"><div className="footer-main section-wrap"><div><Link href="/" className="brand footer-brand"><span className="brand-mark">m.</span><span>merchant<span>flow</span></span></Link><p>Good finds, better decisions.<br/>A more considered commerce experience.</p></div><div><strong>Explore</strong><Link href="/discover">All products</Link><Link href="/assistant">Shopping assistant</Link><Link href="/orders">Your orders</Link></div><div><strong>Merchant</strong><Link href="/growth">Growth overview</Link><Link href="/growth">Business insights</Link><Link href="/growth">Getting started</Link></div><div><strong>Need a hand?</strong><a href="mailto:hello@merchantflow.example">Contact us</a><Link href="/cart">Shipping & checkout</Link><Link href="/assistant">Product guidance</Link></div></div><div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} MerchantFlow. Demo storefront.</span><span>Built for thoughtful shopping <b>✳</b></span></div></footer>
  </>;
}
