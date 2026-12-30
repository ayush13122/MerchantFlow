"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORIES, searchProducts, formatPrice } from "@/lib/products";
import { ProductGrid } from "@/components/ProductGrid";
import { Icon } from "@/components/Icon";

export default function DiscoverPage() {
  return (
    <Suspense fallback={<main className="page-wrap section-wrap"><p>Loading collection…</p></main>}>
      <DiscoverContent />
    </Suspense>
  );
}

function DiscoverContent() {
  const params = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(params.get("category") || "");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState("");
  const selectedProduct = params.get("product");
  const product = PRODUCTS.find((item) => item.id === selectedProduct);

  const results = useMemo(() => {
    const found = searchProducts(query, { category, maxPrice });
    return found.sort((a,b) => sort === "price-low" ? a.price-b.price : sort === "price-high" ? b.price-a.price : sort === "rating" ? b.rating-a.rating : Number(b.featured)-Number(a.featured));
  }, [query, category, sort, maxPrice]);

  return <main className="page-wrap section-wrap">
    <div className="page-intro"><div className="eyebrow">THE MERCHANTFLOW EDIT</div><h1>Find your <span>next favourite.</span></h1><p>Good things, thoughtfully picked. Search a need, browse a category, or simply follow your curiosity.</p></div>
    {product && <div className="selected-product"><div className={`selected-art tone-${product.tone}`}>{product.emoji}</div><div><span className="product-category">QUICK VIEW</span><h2>{product.name}</h2><p>{product.description}</p><strong>{formatPrice(product.price)}</strong></div><button onClick={() => { history.replaceState(null,"","/discover"); }} className="close-quick" aria-label="Close"><Icon name="close"/></button></div>}
    <div className="discover-toolbar"><div className="search-field"><Icon name="search"/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search products, needs, or features..." aria-label="Search products"/>{query && <button onClick={()=>setQuery("")} aria-label="Clear search"><Icon name="close" size={15}/></button>}</div><label className="sort-select"><span>Sort by</span><select value={sort} onChange={(event)=>setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label></div>
    <div className="filter-row"><button className={category===""?"filter-chip selected":"filter-chip"} onClick={()=>setCategory("")}>Everything <span>{PRODUCTS.length}</span></button>{CATEGORIES.map((item)=><button key={item.slug} className={category===item.slug?"filter-chip selected":"filter-chip"} onClick={()=>setCategory(category===item.slug?"":item.slug)}>{item.name}</button>)}</div>
    <div className="results-meta"><span>{results.length} thoughtfully picked {results.length===1?"item":"items"}</span><label>Budget <select value={maxPrice} onChange={(event)=>setMaxPrice(event.target.value)}><option value="">Any price</option><option value="1000">Under ₹1,000</option><option value="2500">Under ₹2,500</option><option value="5000">Under ₹5,000</option><option value="7500">Under ₹7,500</option></select></label></div>
    <ProductGrid products={results}/>
  </main>;
}
