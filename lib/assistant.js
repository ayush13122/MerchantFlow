import { PRODUCTS, searchProducts, formatPrice } from "@/lib/products";

export function answerShoppingQuery(query) {
  const text = query.trim();
  const lower = text.toLowerCase();
  const priceMatch = lower.match(/(?:under|below|less than|max(?:imum)?)\s*(?:₹|rs\.?\s*)?([\d,]+)/);
  const budget = priceMatch ? Number(priceMatch[1].replace(/,/g,"")) : 0;
  const category = ["electronics","fashion","home","beauty","sports","travel"].find((word)=>lower.includes(word)) || "";
  const wantsCompare = /compare|difference|versus|vs\.?/.test(lower);
  const wantsGift = /gift|present/.test(lower);
  const keywords = lower.replace(/under|below|less than|maximum|max|₹|rs\.?|\d[\d,]*/g," ").replace(/[^a-z\s-]/g," ").split(/\s+/).filter((word)=>word.length>2 && !["find","show","need","want","looking","for","with","best","good","help","me","some","please","suggest","recommend","buy","product","products"].includes(word));
  let products = searchProducts(keywords.join(" "),{category,maxPrice:budget});
  if (!products.length && category) products = searchProducts("",{category,maxPrice:budget});
  if (!products.length && budget) products = searchProducts("",{maxPrice:budget});
  if (!products.length && (wantsGift || text.length < 12)) products = PRODUCTS.filter((item)=>item.featured);
  if (!products.length) products = PRODUCTS.filter((item)=>item.featured).slice(0,4);
  products = products.slice(0,4);

  const intro = budget ? `I kept your budget of ${formatPrice(budget)} in mind. ` : "";
  const context = wantsCompare ? "Here are a few options you can compare side by side." : wantsGift ? "For a thoughtful gift, these versatile picks are a good place to start." : "Here are a few options that look relevant to what you described.";
  return {
    message: intro + context + " Take a look at the picks below, and tell me what matters most — price, features, design, or everyday use.",
    products,
    mode:"local-catalog"
  };
}
