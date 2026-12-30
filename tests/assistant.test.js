import test from "node:test";
import assert from "node:assert/strict";
import { answerShoppingQuery } from "../lib/assistant.js";
import { PRODUCTS, searchProducts } from "../lib/products.js";

test("catalog has unique product IDs", () => {
  const ids=PRODUCTS.map((product)=>product.id);
  assert.equal(new Set(ids).size,ids.length);
});

test("search filters by category and max price", () => {
  const results=searchProducts("",{category:"electronics",maxPrice:6000});
  assert.ok(results.length>0);
  assert.ok(results.every((product)=>product.category==="electronics"&&product.price<=6000));
});

test("assistant produces catalogue-grounded product suggestions", () => {
  const result=answerShoppingQuery("wireless headphones under 7000");
  assert.ok(result.message.length>20);
  assert.ok(result.products.length>0);
  assert.ok(result.products.every((product)=>PRODUCTS.some((item)=>item.id===product.id)));
});

test("assistant always responds to an unfamiliar request with safe catalogue picks", () => {
  const result=answerShoppingQuery("something nice");
  assert.ok(result.message);
  assert.ok(result.products.length>0);
});
