export const CATEGORIES = [
  { id:"all", label:"All Products", emoji:"✦" },
  { id:"electronics", label:"Electronics", emoji:"⌁" },
  { id:"fashion", label:"Fashion", emoji:"◈" },
  { id:"home-kitchen", label:"Home & Kitchen", emoji:"⌂" },
  { id:"beauty", label:"Beauty", emoji:"✿" },
  { id:"sports", label:"Sports", emoji:"↗" },
  { id:"travel", label:"Travel", emoji:"▱" }
];

export const PRICE_RANGES = [
  { id:"all", label:"All prices", min:0, max:Infinity },
  { id:"under-2500", label:"Under ₹2,500", min:0, max:2500 },
  { id:"2500-10000", label:"₹2,500 – ₹10,000", min:2500, max:10000 },
  { id:"10000-30000", label:"₹10,000 – ₹30,000", min:10000, max:30000 },
  { id:"above-30000", label:"Above ₹30,000", min:30000, max:Infinity }
];

export const SORT_OPTIONS = [
  { id:"featured", label:"Featured first" },
  { id:"price-low", label:"Price: low to high" },
  { id:"price-high", label:"Price: high to low" },
  { id:"rating", label:"Top rated" },
  { id:"discount", label:"Biggest discount" }
];

// Sample catalogue for the MerchantFlow demo. Prices, ratings and stock levels
// are illustrative and must be replaced with verified merchant data before launch.
export const PRODUCTS = [
  {id:"e001",name:"Studio Wireless Headphones",category:"electronics",price:6499,originalPrice:8999,discount:28,rating:4.8,reviews:2841,description:"Immersive sound, adaptive noise cancellation and all-day comfort for focused work or travel.",features:["Adaptive active noise cancellation","Up to 32-hour battery","Bluetooth multipoint","Fold-flat travel design"],image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85",badge:"Best Seller",inStock:true,stockCount:42,isNew:false,featured:true},
  {id:"e002",name:"AeroBook 14 Laptop",category:"electronics",price:62990,originalPrice:69990,discount:10,rating:4.7,reviews:1214,description:"A light productivity laptop with a vivid display, fast storage and enough power for everyday creation.",features:["14-inch high-resolution display","16 GB memory","512 GB SSD","All-day battery design"],image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85",badge:"Premium",inStock:true,stockCount:14,isNew:false,featured:true},
  {id:"e003",name:"Everyday Smartwatch",category:"electronics",price:5299,originalPrice:6999,discount:24,rating:4.6,reviews:1920,description:"A clean, helpful companion for movement, sleep and staying connected throughout the day.",features:["Bright AMOLED display","7-day battery target","Activity and sleep tracking","Water-resistant design"],image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",badge:"Popular",inStock:true,stockCount:27,isNew:true,featured:true},
  {id:"e004",name:"Pocket Bluetooth Speaker",category:"electronics",price:2499,originalPrice:3299,discount:24,rating:4.5,reviews:892,description:"Room-filling sound in a compact speaker designed to move from desk to weekend plans.",features:["12-hour playback target","USB-C charging","Stereo pairing","Splash-resistant shell"],image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=85",badge:"New",inStock:true,stockCount:56,isNew:true,featured:false},
  {id:"e005",name:"Creator Mirrorless Camera",category:"electronics",price:48990,originalPrice:56990,discount:14,rating:4.7,reviews:618,description:"A compact camera concept for creators who want detailed stills and flexible video capture.",features:["24 MP image sensor","4K video capture","Vari-angle display","Wireless transfer"],image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85",badge:"Top Pick",inStock:true,stockCount:9,isNew:false,featured:false},
  {id:"e006",name:"Mechanical Keyboard",category:"electronics",price:4599,originalPrice:5999,discount:23,rating:4.8,reviews:734,description:"A tactile, compact keyboard with a considered layout for long creative and coding sessions.",features:["Hot-swappable switches","Compact 75% layout","White backlight","Detachable USB-C cable"],image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=85",badge:"Staff Pick",inStock:true,stockCount:31,isNew:false,featured:false},

  {id:"f001",name:"Cloud Knit Sneakers",category:"fashion",price:3499,originalPrice:4299,discount:19,rating:4.6,reviews:1560,description:"Lightweight everyday sneakers with a breathable knit upper and cushioned step.",features:["Breathable knit upper","Cushioned sole","Flexible everyday fit","Recycled insole"],image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85",badge:"Bestseller",inStock:true,stockCount:63,isNew:false,featured:true},
  {id:"f002",name:"Structured Everyday Tote",category:"fashion",price:2199,originalPrice:2899,discount:24,rating:4.5,reviews:734,description:"A versatile carry-all with a clean silhouette, useful pockets and a structured base.",features:["Structured base","Interior zip pocket","Durable woven fabric","Comfort shoulder straps"],image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",badge:"Popular",inStock:true,stockCount:48,isNew:false,featured:false},
  {id:"f003",name:"Minimal Leather Watch",category:"fashion",price:3999,originalPrice:4999,discount:20,rating:4.7,reviews:518,description:"A timeless everyday accessory with a minimal dial and a soft interchangeable strap.",features:["Minimal dial design","Comfort strap","Daily-wear finish","Gift-ready packaging"],image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85",badge:"New",inStock:true,stockCount:22,isNew:true,featured:false},
  {id:"f004",name:"Weekend Crossbody Bag",category:"fashion",price:1799,originalPrice:2399,discount:25,rating:4.4,reviews:391,description:"A compact crossbody for daily essentials, weekend plans and hands-free movement.",features:["Adjustable strap","Multiple compartments","Lightweight lining","Secure zip closure"],image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85",badge:"Value Pick",inStock:true,stockCount:37,isNew:false,featured:false},

  {id:"h001",name:"Minimal Desk Lamp",category:"home-kitchen",price:2199,originalPrice:2799,discount:21,rating:4.7,reviews:1180,description:"Warm, adjustable lighting that makes a desk or bedside table feel calm and focused.",features:["Three colour temperatures","Touch dimmer","Adjustable neck","Compact metal body"],image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85",badge:"New",inStock:true,stockCount:29,isNew:true,featured:true},
  {id:"h002",name:"Ceramic Pour-over Set",category:"home-kitchen",price:1599,originalPrice:1999,discount:20,rating:4.9,reviews:936,description:"Turn your morning coffee into a small, satisfying ritual with this ceramic brew set.",features:["Hand-finished ceramic","Reusable filter","Two-cup capacity","Easy-clean design"],image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85",badge:"Top Rated",inStock:true,stockCount:44,isNew:false,featured:true},
  {id:"h003",name:"Soft Modular Sofa",category:"home-kitchen",price:28990,originalPrice:34990,discount:17,rating:4.6,reviews:284,description:"A modern, inviting seating piece with generous cushions and a versatile silhouette.",features:["Modular-inspired form","Textured upholstery","Supportive cushioning","Neutral colourway"],image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85",badge:"Premium",inStock:true,stockCount:8,isNew:false,featured:false},
  {id:"h004",name:"Nordic Tableware Set",category:"home-kitchen",price:2899,originalPrice:3599,discount:19,rating:4.8,reviews:612,description:"A coordinated tableware set with understated shapes for relaxed everyday hosting.",features:["Four place settings","Durable ceramic","Dishwasher friendly","Neutral matte glaze"],image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1000&q=85",badge:"Popular",inStock:true,stockCount:36,isNew:false,featured:false},
  {id:"h005",name:"Glass Water Carafe",category:"home-kitchen",price:899,originalPrice:1199,discount:25,rating:4.5,reviews:448,description:"A simple glass carafe that looks at home on a bedside table or dinner setting.",features:["Clear glass body","Easy-pour neck","750 ml capacity","Minimal profile"],image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=85",badge:"Value",inStock:true,stockCount:71,isNew:false,featured:false},

  {id:"b001",name:"Botanical Skin Set",category:"beauty",price:1899,originalPrice:2399,discount:21,rating:4.6,reviews:2040,description:"A considered three-step daily routine designed to leave skin feeling refreshed and hydrated.",features:["Gentle daily cleanser","Hydrating serum","Lightweight moisturiser","Daily-use routine"],image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",badge:"Bestseller",inStock:true,stockCount:54,isNew:false,featured:true},
  {id:"b002",name:"Everyday Fragrance",category:"beauty",price:2499,originalPrice:3199,discount:22,rating:4.5,reviews:783,description:"A balanced everyday fragrance with a fresh opening and a warm, subtle finish.",features:["Fresh opening notes","Warm base","Travel-friendly bottle","Gift-ready box"],image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=85",badge:"Popular",inStock:true,stockCount:33,isNew:false,featured:false},
  {id:"b003",name:"Soft Matte Lip Colour Set",category:"beauty",price:1299,originalPrice:1699,discount:24,rating:4.4,reviews:510,description:"A versatile trio of wearable shades with a comfortable matte finish.",features:["Three curated shades","Comfort matte finish","Compact format","Layerable colour"],image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1000&q=85",badge:"New",inStock:true,stockCount:62,isNew:true,featured:false},

  {id:"s001",name:"Trail Ready Bottle",category:"sports",price:899,originalPrice:1199,discount:25,rating:4.7,reviews:4120,description:"A durable insulated bottle for commutes, training sessions and weekend trails.",features:["750 ml capacity","Double-wall insulation","Leak-resistant lid","Powder-coated finish"],image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=85",badge:"Bestseller",inStock:true,stockCount:120,isNew:false,featured:true},
  {id:"s002",name:"Studio Yoga Mat",category:"sports",price:1499,originalPrice:1899,discount:21,rating:4.7,reviews:1850,description:"A supportive non-slip mat for mobility, stretching and everyday practice.",features:["5 mm cushioning","Non-slip surface","Carry strap included","Easy-clean material"],image:"https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1000&q=85",badge:"Popular",inStock:true,stockCount:77,isNew:false,featured:false},
  {id:"s003",name:"Training Dumbbell Pair",category:"sports",price:2499,originalPrice:3299,discount:24,rating:4.5,reviews:936,description:"A compact pair for strength sessions at home or in a small workout space.",features:["Textured grip","Compact storage","Durable coating","Balanced pair"],image:"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",badge:"Value Pick",inStock:true,stockCount:41,isNew:false,featured:false},

  {id:"t001",name:"Daily Carry Backpack",category:"travel",price:2899,originalPrice:3499,discount:17,rating:4.8,reviews:3370,description:"A thoughtfully organised everyday bag with room for the things that matter.",features:["15-inch laptop sleeve","Water-resistant fabric","Hidden valuables pocket","Ergonomic shoulder straps"],image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85",badge:"Bestseller",inStock:true,stockCount:38,isNew:false,featured:true},
  {id:"t002",name:"Cabin Weekender",category:"travel",price:3999,originalPrice:4999,discount:20,rating:4.7,reviews:816,description:"A flexible weekend bag with considered organisation for short trips and quick escapes.",features:["Cabin-friendly profile","Separate shoe pocket","Water-resistant shell","Adjustable shoulder strap"],image:"https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=1000&q=85",badge:"Top Pick",inStock:true,stockCount:19,isNew:false,featured:false},
  {id:"t003",name:"Travel Tech Organiser",category:"travel",price:1299,originalPrice:1699,discount:24,rating:4.8,reviews:1420,description:"Keep cables, chargers and small essentials neatly in their place while travelling.",features:["Water-resistant lining","Elastic cable loops","Multiple compartments","Compact zip design"],image:"https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1000&q=85",badge:"Popular",inStock:true,stockCount:68,isNew:false,featured:false}
];

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", { style:"currency", currency:"INR", maximumFractionDigits:0 }).format(amount);
}

export function findProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

export function filterProducts(products, { query="", category="all", priceRange="all", maxPrice=null } = {}) {
  const normalized = query.trim().toLowerCase();
  const range = PRICE_RANGES.find((item) => item.id === priceRange) || PRICE_RANGES[0];
  return products.filter((product) => {
    const searchable = [product.name, product.description, product.category, ...(product.features || [])].join(" ").toLowerCase();
    const textMatch = !normalized || searchable.includes(normalized);
    const categoryMatch = !category || category === "all" || product.category === category;
    const priceMatch = priceRange === "all" ? (!maxPrice || product.price <= Number(maxPrice)) : product.price >= range.min && product.price < range.max;
    return textMatch && categoryMatch && priceMatch;
  });
}

export function sortProducts(products, sortBy="featured") {
  const copy=[...products];
  if(sortBy==="price-low") return copy.sort((a,b)=>a.price-b.price);
  if(sortBy==="price-high") return copy.sort((a,b)=>b.price-a.price);
  if(sortBy==="rating") return copy.sort((a,b)=>b.rating-a.rating || b.reviews-a.reviews);
  if(sortBy==="discount") return copy.sort((a,b)=>b.discount-a.discount);
  return copy.sort((a,b)=>Number(b.featured)-Number(a.featured));
}

export function searchProducts(query, filters={}) {
  return sortProducts(filterProducts(PRODUCTS,{query,category:filters.category || "all",maxPrice:filters.maxPrice}),"featured");
}
