"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORIES, PRICE_RANGES, SORT_OPTIONS, filterProducts, sortProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { Icon } from "@/components/Icon";

export default function DiscoverPage(){
  return <Suspense fallback={<main className="page-shell"><p>Loading catalogue…</p></main>}><DiscoverContent/></Suspense>;
}

function DiscoverContent(){
  const params=useSearchParams();
  const initialCategory=params.get("category")||"all";
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState(initialCategory);
  const [priceRange,setPriceRange]=useState("all");
  const [sortBy,setSortBy]=useState("featured");
  const [selected,setSelected]=useState(null);

  const results=useMemo(()=>{
    return sortProducts(filterProducts(PRODUCTS,{query,category,priceRange}),sortBy);
  },[query,category,priceRange,sortBy]);
  const hasFilters=query||category!=="all"||priceRange!=="all"||sortBy!=="featured";
  const counts=useMemo(()=>{
    const values={all:PRODUCTS.length};
    PRODUCTS.forEach(product=>{values[product.category]=(values[product.category]||0)+1;});
    return values;
  },[]);
  function reset(){setQuery("");setCategory("all");setPriceRange("all");setSortBy("featured");}

  return <main className="page-shell">
    <header className="page-heading"><div><span className="eyebrow">THE MERCHANTFLOW CATALOGUE</span><h1>Discover products.</h1><p>Search by what you need, narrow the list by budget, and compare thoughtful picks across six categories.</p></div><span className="page-count">{results.length} of {PRODUCTS.length} products</span></header>
    <div className="discover-top">
      <div className="discover-toolbar">
        <div className="search-field"><Icon name="search" size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, features or categories…" aria-label="Search products"/>{query&&<button onClick={()=>setQuery("")} aria-label="Clear search"><Icon name="close" size={14}/></button>}</div>
        <select className="sort-select" value={sortBy} onChange={e=>setSortBy(e.target.value)} aria-label="Sort products">{SORT_OPTIONS.map(option=><option key={option.id} value={option.id}>{option.label}</option>)}</select>
      </div>
      <div className="filter-bar"><span className="filter-label">Category</span>{CATEGORIES.map(cat=><button key={cat.id} className={category===cat.id?"filter-chip active":"filter-chip"} onClick={()=>setCategory(cat.id)} aria-pressed={category===cat.id}>{cat.label}</button>)}</div>
    </div>

    <div className="discover-layout">
      <aside className="discover-sidebar">
        <div className="sidebar-group"><h3>Price range</h3>{PRICE_RANGES.map(range=><button key={range.id} className={priceRange===range.id?"sidebar-option active":"sidebar-option"} onClick={()=>setPriceRange(range.id)} aria-pressed={priceRange===range.id}>{range.label}</button>)}</div>
        <div className="sidebar-group"><h3>Browse categories</h3>{CATEGORIES.map(cat=><button key={cat.id} className={category===cat.id?"sidebar-option active":"sidebar-option"} onClick={()=>setCategory(cat.id)}><span>{cat.label}</span><span>{counts[cat.id]??0}</span></button>)}</div>
        <button className="button button-quiet" onClick={reset} style={{width:"100%",marginTop:15}}>Reset all filters</button>
      </aside>
      <section>
        <div className="results-meta"><span>{results.length} thoughtfully selected products</span><label>Sort <select value={sortBy} onChange={e=>setSortBy(e.target.value)}>{SORT_OPTIONS.map(option=><option key={option.id} value={option.id}>{option.label}</option>)}</select></label></div>
        {results.length?<div className="discover-grid">{results.map(product=><ProductCard key={product.id} product={product} onClick={setSelected}/>)}</div>:<div className="empty-state"><Icon name="search" size={32}/><h3>No matching products</h3><p>Try another search term or widen your filters.</p>{hasFilters&&<button className="button button-secondary" onClick={reset}>Reset filters</button>}</div>}
      </section>
    </div>
    {selected&&<ProductModal product={selected} onClose={()=>setSelected(null)}/>}
  </main>;
}
