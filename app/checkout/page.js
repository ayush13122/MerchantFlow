"use client";

import Script from "next/script";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState,useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

const initial={name:"",email:"",phone:"",address:"",city:"",state:"",pincode:""};

export default function CheckoutPage(){
  const router=useRouter();
  const {cart,subtotal,clearCart}=useCart();
  const [form,setForm]=useState(initial);
  const [errors,setErrors]=useState({});
  const [busy,setBusy]=useState(false);
  const [paymentConfig,setPaymentConfig]=useState({available:false,keyId:null});
  const [scriptReady,setScriptReady]=useState(false);
  const shipping=0;
  const total=subtotal+shipping;

  useEffect(()=>{fetch("/api/payments").then(r=>r.json()).then(setPaymentConfig).catch(()=>setPaymentConfig({available:false,keyId:null}));},[]);
  function handleChange(event){setForm(current=>({...current,[event.target.name]:event.target.value}));}
  function validate(){
    const next={};
    if(form.name.trim().length<2)next.name="Enter your full name.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))next.email="Enter a valid email.";
    if(!/^[6-9]\d{9}$/.test(form.phone))next.phone="Enter a valid 10-digit mobile number.";
    if(form.address.trim().length<8)next.address="Enter a complete street address.";
    if(!form.city.trim())next.city="Enter your city.";
    if(!form.state.trim())next.state="Enter your state.";
    if(!/^\d{6}$/.test(form.pincode))next.pincode="Enter a 6-digit PIN code.";
    setErrors(next);
    return Object.keys(next).length===0;
  }
  function saveOrder(paymentMethod,paymentStatus){
    const order={id:`MF-${Date.now().toString().slice(-8)}`,createdAt:new Date().toISOString(),customer:form,items:cart.map(item=>({id:item.id,quantity:item.quantity,name:item.product.name,price:item.product.price,image:item.product.image})),subtotal,total,paymentMethod,paymentStatus,status:paymentStatus==="Verified"?"Payment verified":"Demo order"};
    const existing=JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]");
    localStorage.setItem("merchantflow-orders-v1",JSON.stringify([order,...existing].slice(0,50)));
    clearCart();
    router.push(`/order-confirmation?id=${order.id}`);
  }
  function placeDemoOrder(){
    if(!validate()||!cart.length)return;
    setBusy(true);
    try{saveOrder("Demo checkout","Not paid — demo only");}
    catch{setErrors({form:"Unable to save your demo order in this browser."});setBusy(false);}
  }
  async function payWithRazorpay(){
    if(!validate()||!cart.length)return;
    if(!window.Razorpay){setErrors({form:"Razorpay checkout has not loaded. Refresh the page and try again."});return;}
    setBusy(true);setErrors({});
    try{
      const created=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"create-order",amount:Math.round(total*100)})});
      const orderData=await created.json();
      if(!created.ok)throw new Error(orderData.error||"Could not create payment order.");
      const options={
        key:orderData.keyId||paymentConfig.keyId,
        amount:orderData.amount,
        currency:orderData.currency||"INR",
        name:"MerchantFlow",
        description:"Secure demo storefront checkout",
        order_id:orderData.id,
        prefill:{name:form.name,email:form.email,contact:form.phone},
        notes:{delivery_city:form.city},
        theme:{color:"#3478f6"},
        handler:async response=>{
          try{
            const verified=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"verify-signature",orderId:response.razorpay_order_id,paymentId:response.razorpay_payment_id,signature:response.razorpay_signature})});
            const verification=await verified.json();
            if(!verified.ok||!verification.valid)throw new Error("Payment verification failed. Do not retry until you check the payment status.");
            saveOrder("Razorpay Test Mode","Verified");
          }catch(error){setErrors({form:error.message||"Payment verification failed."});setBusy(false);}
        },
        modal:{ondismiss:()=>setBusy(false)}
      };
      const checkout=new window.Razorpay(options);
      checkout.on("payment.failed",response=>{setErrors({form:response.error?.description||"Payment failed. Try again."});setBusy(false);});
      checkout.open();
    }catch(error){setErrors({form:error.message||"Unable to start Razorpay checkout."});setBusy(false);}
  }

  if(!cart.length)return <main className="page-shell"><div className="empty-cart"><span><Icon name="bag"/></span><h2>Your bag is empty</h2><p>Add products before continuing to checkout.</p><Link href="/discover" className="button button-primary">Explore products</Link></div></main>;

  return <main className="page-shell">
    {paymentConfig.available&&<Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onLoad={()=>setScriptReady(true)} onError={()=>setErrors({form:"Could not load Razorpay checkout script."})}/>}
    <header className="page-heading"><div><span className="eyebrow">SECURE CHECKOUT</span><h1>Complete your order.</h1><p>Enter your delivery details and choose a payment option.</p></div><span className="page-count"><Icon name="shield" size={12}/> SECURE FLOW</span></header>
    <form className="checkout-layout" onSubmit={event=>event.preventDefault()}>
      <section className="checkout-form">
        <div className="form-section"><div className="form-section-head"><span className="form-step">01</span><div><strong>Contact details</strong><small>Where should we send the order confirmation?</small></div></div><div className="form-grid">
          <Field label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} wide/>
          <Field label="Email address" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email}/>
          <Field label="Mobile number" name="phone" value={form.phone} onChange={handleChange} error={errors.phone}/>
        </div></div>
        <div className="form-section"><div className="form-section-head"><span className="form-step">02</span><div><strong>Delivery address</strong><small>Where would you like your order delivered?</small></div></div><div className="form-grid">
          <Field label="Street address" name="address" value={form.address} onChange={handleChange} error={errors.address} wide/>
          <Field label="City" name="city" value={form.city} onChange={handleChange} error={errors.city}/>
          <Field label="State" name="state" value={form.state} onChange={handleChange} error={errors.state}/>
          <Field label="PIN code" name="pincode" value={form.pincode} onChange={handleChange} error={errors.pincode}/>
        </div></div>
        <div className="payment-box"><Icon name="shield" size={18}/><div><strong>{paymentConfig.available?"Razorpay Test Mode is configured":"Demo checkout is available"}</strong><p>{paymentConfig.available?"Use the Razorpay test checkout to simulate UPI, card or netbanking payments. No live payment should be accepted with test credentials.":"No Razorpay credentials are available to this deployment. You can still create a clearly labelled demo order; no money will be collected."}</p></div></div>
        {errors.form&&<p className="form-error">{errors.form}</p>}
        {paymentConfig.available?<button type="button" disabled={busy||!scriptReady} onClick={payWithRazorpay} className="button button-primary" style={{width:"100%"}}>{busy?"Opening payment…":scriptReady?"Pay with Razorpay Test Mode":"Loading Razorpay…"} <Icon name="arrow-right" size={14}/></button>:<button type="button" disabled={busy} onClick={placeDemoOrder} className="button button-secondary" style={{width:"100%"}}>{busy?"Creating demo order…":`Create demo order · ${formatPrice(total)}`} <Icon name="arrow-right" size={14}/></button>}
        {!paymentConfig.available&&<p className="demo-warning">Demo orders are not paid orders. Configure Razorpay Test Mode credentials and redeploy to enable the test payment window.</p>}
      </section>
      <aside className="panel"><div className="panel-title"><strong>Order summary</strong><span>{cart.length} lines</span></div><div className="checkout-items">{cart.map(item=><div className="checkout-item" key={item.id}><span>{item.product.name} × {item.quantity}</span><strong>{formatPrice(item.product.price*item.quantity)}</strong></div>)}</div><div className="summary-row" style={{marginTop:14}}><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div className="summary-row"><span>Delivery</span><strong>Free</strong></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><p className="summary-note"><Icon name="lock" size={11}/> Payment credentials are processed server-side.</p><Link href="/cart" className="text-link" style={{marginTop:16}}><Icon name="arrow-left" size={13}/> Back to cart</Link></aside>
    </form>
  </main>;
}

function Field({label,name,value,onChange,error,type="text",wide=false}){return <label className={wide?"field wide":"field"}>{label}<input name={name} type={type} value={value} onChange={onChange} autoComplete="on"/>{error&&<small className="field-error">{error}</small>}</label>;}
