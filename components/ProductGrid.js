import { ProductCard } from "@/components/ProductCard";

export function ProductGrid({ products }) {
  if (!products.length) return <div className="empty-state"><span>🪴</span><h3>Nothing here just yet.</h3><p>Try a different search or explore another category.</p></div>;
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
