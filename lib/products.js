export const CATEGORIES = [
  { slug: "electronics", name: "Tech & electronics", emoji: "🎧", description: "Tools for a smarter everyday" },
  { slug: "fashion", name: "Style & accessories", emoji: "👜", description: "The details that make it yours" },
  { slug: "home", name: "Home & living", emoji: "🏡", description: "Make room for good living" },
  { slug: "beauty", name: "Beauty & wellness", emoji: "🌿", description: "Little rituals, big difference" },
  { slug: "sports", name: "Fitness & outdoors", emoji: "🏃", description: "Move at your own pace" },
  { slug: "travel", name: "Travel essentials", emoji: "🧳", description: "Ready for the next chapter" }
];

export const PRODUCTS = [
  { id:"p-101",name:"Studio Wireless Headphones",category:"electronics",price:6499,originalPrice:7999,rating:4.8,reviews:284,emoji:"🎧",tone:"lavender",badge:"Bestseller",featured:true,inStock:true,description:"Immersive sound, soft-touch comfort, and a battery that keeps up with your day.",features:["Active noise cancellation","Up to 32-hour battery","Bluetooth multipoint","Fold-flat travel design"] },
  { id:"p-102",name:"Everyday Smartwatch",category:"electronics",price:5299,originalPrice:6999,rating:4.6,reviews:192,emoji:"⌚",tone:"mint",badge:"Popular",featured:true,inStock:true,description:"A clean, helpful companion for movement, sleep, and staying connected.",features:["AMOLED display","7-day battery life","Health and activity tracking","Water resistant design"] },
  { id:"p-103",name:"Minimal Desk Lamp",category:"home",price:2199,originalPrice:2799,rating:4.7,reviews:118,emoji:"💡",tone:"peach",badge:"New",featured:true,inStock:true,description:"Warm, adjustable lighting that makes your desk feel like a place to focus.",features:["Three colour temperatures","Touch dimmer","USB-C powered","Compact aluminium body"] },
  { id:"p-104",name:"Daily Carry Backpack",category:"travel",price:2899,originalPrice:3499,rating:4.8,reviews:337,emoji:"🎒",tone:"sand",badge:"Bestseller",featured:true,inStock:true,description:"A thoughtfully organised everyday bag with room for the things that matter.",features:["15-inch laptop sleeve","Water-resistant fabric","Hidden valuables pocket","Ergonomic shoulder straps"] },
  { id:"p-105",name:"Cloud Knit Sneakers",category:"fashion",price:3499,originalPrice:4299,rating:4.5,reviews:156,emoji:"👟",tone:"blue",badge:"Popular",featured:false,inStock:true,description:"Lightweight sneakers built for long days and spontaneous detours.",features:["Breathable knit upper","Cushioned sole","Flexible everyday fit","Recycled insole"] },
  { id:"p-106",name:"Ceramic Pour-over Set",category:"home",price:1599,originalPrice:1999,rating:4.9,reviews:93,emoji:"☕",tone:"cream",badge:"New",featured:false,inStock:true,description:"Turn your morning coffee into a small, satisfying ritual.",features:["Hand-finished ceramic","Reusable filter","Two-cup capacity","Easy-clean design"] },
  { id:"p-107",name:"Botanical Skin Set",category:"beauty",price:1899,originalPrice:2399,rating:4.6,reviews:204,emoji:"🧴",tone:"rose",badge:"Bestseller",featured:false,inStock:true,description:"A simple three-step routine designed to leave skin feeling refreshed.",features:["Gentle daily cleanser","Hydrating serum","Lightweight moisturiser","Suitable for daily use"] },
  { id:"p-108",name:"Trail Ready Bottle",category:"sports",price:899,originalPrice:1199,rating:4.7,reviews:412,emoji:"🥤",tone:"mint",badge:"Popular",featured:false,inStock:true,description:"A durable insulated bottle for commutes, training, and weekend trails.",features:["750 ml capacity","Double-wall insulation","Leak-resistant lid","Powder-coated finish"] },
  { id:"p-109",name:"Compact Bluetooth Speaker",category:"electronics",price:2499,originalPrice:2999,rating:4.4,reviews:89,emoji:"🔊",tone:"blue",badge:"New",featured:false,inStock:true,description:"Room-filling sound in a compact speaker made to move with you.",features:["12-hour playback","Stereo pairing","USB-C charging","Splash resistant"] },
  { id:"p-110",name:"Weekend Travel Organiser",category:"travel",price:1299,originalPrice:1699,rating:4.8,reviews:141,emoji:"🧳",tone:"sand",badge:"Bestseller",featured:false,inStock:true,description:"Keep cables, toiletries, and small essentials neatly in their place.",features:["Water-resistant lining","Multiple compartments","Compact zip design","Easy-clean interior"] },
  { id:"p-111",name:"Soft Everyday Tote",category:"fashion",price:1799,originalPrice:2199,rating:4.5,reviews:102,emoji:"👜",tone:"rose",badge:"Popular",featured:false,inStock:true,description:"A versatile tote with a clean silhouette and practical inner pockets.",features:["Structured base","Interior zip pocket","Durable woven fabric","Comfort shoulder straps"] },
  { id:"p-112",name:"Focus Journal Kit",category:"home",price:699,originalPrice:899,rating:4.9,reviews:76,emoji:"📓",tone:"cream",badge:"New",featured:false,inStock:true,description:"A paper-first kit for planning, reflection, and getting ideas out of your head.",features:["Undated daily pages","Habit tracker","Two bookmark ribbons","Recycled paper"] }
];

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", { style:"currency", currency:"INR", maximumFractionDigits:0 }).format(amount);
}

export function findProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

export function searchProducts(query, filters = {}) {
  const normalized = query.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const matchesText = !normalized || [product.name, product.description, product.category, ...product.features].join(" ").toLowerCase().includes(normalized);
    const matchesCategory = !filters.category || product.category === filters.category;
    const matchesBudget = !filters.maxPrice || product.price <= Number(filters.maxPrice);
    return matchesText && matchesCategory && matchesBudget;
  });
}
