"use client";

import Script from "next/script";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState,useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

const initial={name:"",email:"",phone:"",address:"",city:"",state:"",pincode:""};
const paymentMethods=[
  {id:"UPI",label:"UPI",description:"Pay using any UPI app",icon:"smartphone"},
  {id:"Cards",label:"Cards",description:"Credit / Debit / ATM Cards",icon:"credit-card"},
  {id:"NetBanking",label:"Net Banking",description:"All major banks supported",icon:"landmark"},
  {id:"Wallets",label:"Wallets",description:"Pay using popular wallets",icon:"wallet"},
  {id:"QR",label:"QR Code",description:"Scan & pay securely",icon:"qr-code"}
];

export default function CheckoutPage(){
  return <Suspense fallback={<main className="page-shell"><p>Loading checkout…</p></main>}><CheckoutContent/></Suspense>;
}

function CheckoutContent(){
  const router=useRouter();
  const params=useSearchParams();
  const {cart,subtotal,originalTotal,savings,clearCart}=useCart();
  const [form,setForm]=useState(initial);
  const [errors,setErrors]=useState({});
  const [busy,setBusy]=useState(false);
  const [paymentConfig,setPaymentConfig]=useState({available:false,keyId:null,mode:"demo"});
  const [scriptReady,setScriptReady]=useState(false);
  const [activePaymentTab,setActivePaymentTab]=useState("UPI");
  const [qrCode,setQrCode]=useState(null);
  const [qrBusy,setQrBusy]=useState(false);
  const [qrMessage,setQrMessage]=useState("");
  const [upiAddress,setUpiAddress]=useState("");
  const [upiAddressBusy,setUpiAddressBusy]=useState(false);
  const [paymentError,setPaymentError]=useState("");
  const total=subtotal;
  useEffect(()=>{const reason=params.get("payment_error");if(reason)setPaymentError(reason);},[params]);

  useEffect(()=>{fetch("/api/payments").then(r=>r.json()).then(setPaymentConfig).catch(()=>setPaymentConfig({available:false,keyId:null,mode:"demo"}));},[]);
  function handleChange(event){setForm(current=>({...current,[event.target.name]:event.target.value}));}
  function validate(){
    const next={};
    if(form.name.trim().length<2)next.name="Enter your full name.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))next.email="Enter a valid email.";
    if(!/^[6-9]\d{9}$/.test(form.phone))next.phone="Enter a valid 10-digit Indian mobile number.";
    if(form.address.trim().length<8)next.address="Enter a complete street address.";
    if(!form.city.trim())next.city="Enter your city.";
    if(!form.state.trim())next.state="Enter your state.";
    if(!/^\d{6}$/.test(form.pincode))next.pincode="Enter a 6-digit PIN code.";
    setErrors(next);
    return Object.keys(next).length===0;
  }
  function saveOrder(paymentMethod,paymentStatus){
    const order={id:"MF-"+Date.now().toString().slice(-8),createdAt:new Date().toISOString(),customer:form,items:cart.map(item=>({id:item.id,quantity:item.quantity,name:item.product.name,price:item.product.price,image:item.product.image})),subtotal,originalTotal,savings,total,paymentMethod,paymentStatus,status:paymentStatus==="Verified"?"Payment verified":"Payment pending"};
    const existing=JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]");
    localStorage.setItem("merchantflow-orders-v1",JSON.stringify([order,...existing].slice(0,50)));
    clearCart();
    router.push("/order-confirmation?id="+order.id);
  }
  async function payWithRazorpay(){
    if(!validate()||!cart.length)return;
    if(!paymentConfig.available){setErrors({form:"Razorpay is not configured. No payment can be collected."});return;}
    if(paymentConfig.mode==="live"&&!paymentConfig.livePaymentsEnabled){setErrors({form:"Live payments are disabled until production order and fulfilment checks are complete. Use Razorpay Test Mode."});return;}
    if(!window.Razorpay){setErrors({form:"Razorpay Checkout has not loaded. Refresh and try again."});return;}
    setBusy(true);setErrors({});
    try{
      const created=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"create-order",items:cart.map(item=>({id:item.id,quantity:item.quantity}))})});
      const orderData=await created.json();
      if(!created.ok)throw new Error(orderData.error||"Could not create payment order.");
      const checkout=new window.Razorpay({
        key:orderData.keyId||paymentConfig.keyId,amount:orderData.amount,currency:orderData.currency||"INR",
        name:"MerchantFlow",description:"Secure Checkout",order_id:orderData.id,
        prefill:{name:form.name,email:form.email,contact:form.phone},
        notes:{delivery_city:form.city,delivery_state:form.state},
        theme:{color:"#3b82f6"},
        handler:async response=>{
          try{
            const verified=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"verify-signature",orderId:response.razorpay_order_id,paymentId:response.razorpay_payment_id,signature:response.razorpay_signature})});
            const result=await verified.json();
            if(!verified.ok||!result.valid)throw new Error("Payment verification failed. Please check the Razorpay payment status.");
            saveOrder("Razorpay","Verified");
          }catch(error){setErrors({form:error.message||"Payment verification failed."});setBusy(false);}
        },
        modal:{ondismiss:()=>setBusy(false)}
      });
      checkout.on("payment.failed",response=>{setErrors({form:response.error?.description||"Payment failed. Please try again."});setBusy(false);});
      checkout.open();
    }catch(error){setErrors({form:error.message||"Unable to start Razorpay Checkout."});setBusy(false);}
  }

  async function loadMerchantUpiAddress(){
    setUpiAddressBusy(true);
    try{
      const response=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"get-upi-address"})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"UPI address could not be loaded.");
      setUpiAddress(data.upiAddress||"");
    }catch(error){setQrMessage(error.message||"Unable to read Razorpay merchant UPI address.");}
    finally{setUpiAddressBusy(false);}
  }
  async function generateUpiQr(){
    if(!validate()||!cart.length)return;
    if(!paymentConfig.available){setQrMessage("Configure your own Razorpay account keys first.");return;}
    if(paymentConfig.mode!=="live"){setQrMessage("A merchant UPI QR requires Razorpay Live Mode. Use Standard Checkout with Test Mode keys during testing.");return;}
    if(!paymentConfig.livePaymentsEnabled){setQrMessage("Live QR payments remain disabled until production order and fulfilment checks are complete.");return;}
    setQrBusy(true);setQrMessage("");setQrCode(null);
    try{
      const response=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"create-qr",items:cart.map(item=>({id:item.id,quantity:item.quantity}))})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Razorpay could not create the QR.");
      setQrCode({id:data.id,imageUrl:data.imageUrl,status:"pending"});
      setQrMessage("Scan this QR using a UPI app. It is generated by your Razorpay merchant account for this order.");
    }catch(error){setQrMessage(error.message||"QR generation failed.");}
    finally{setQrBusy(false);}
  }
  async function checkQrStatus(){
    if(!qrCode?.id||qrBusy)return;
    setQrBusy(true);setQrMessage("Checking payment status with Razorpay…");
    try{
      const response=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"check-qr",qrId:qrCode.id})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Unable to check QR payment.");
      if(data.status==="paid"){setQrCode(value=>({...value,status:"paid"}));setQrMessage("Razorpay has confirmed your payment.");saveOrder("Razorpay UPI QR","Verified");}
      else if(data.status==="expired"){setQrCode(value=>({...value,status:"expired"}));setQrMessage("This QR has expired. Generate a new QR.");}
      else setQrMessage("Payment is not confirmed yet. Complete your UPI payment and check again.");
    }catch(error){setQrMessage(error.message||"Payment check failed.");}
    finally{setQrBusy(false);}
  }

  if(!cart.length)return <main className="page-shell"><div className="empty-cart"><span><Icon name="bag"/></span><h2>Your bag is empty</h2><p>Add products before continuing to checkout.</p><Link href="/discover" className="button button-primary">Explore products</Link></div></main>;

  return <main className="page-shell checkout-page">
    {paymentConfig.available&&<Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onLoad={()=>setScriptReady(true)} onError={()=>setErrors({form:"Could not load Razorpay Checkout."})}/>}
    <div className="checkout-heading">
      <div><span className="eyebrow">MERCHANTFLOW SECURE CHECKOUT</span><h1>Checkout</h1></div>
      <Link href="/cart" className="checkout-back"><Icon name="arrow-left" size={14}/> Return to Cart</Link>
    </div>
    {errors.form&&<div className="checkout-error"><Icon name="alert-circle" size={17}/>{errors.form}</div>}
    <form className="checkout-reference-layout" onSubmit={event=>{event.preventDefault();payWithRazorpay();}}>
      <div className="checkout-reference-main">
        <section className="checkout-section">
          <div className="checkout-section-title"><span>1</span><div><h2>Customer Details</h2><p>Enter your details to complete your purchase</p></div></div>
          <div className="checkout-fields">
            <Field label="Full Name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Enter your full name" wide required/>
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="Enter your email" required/>
            <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="Enter your phone number" required/>
          </div>
        </section>
        <section className="checkout-section">
          <div className="checkout-section-title"><span>2</span><div><h2>Shipping Address</h2><p>Where should we deliver your order?</p></div></div>
          <div className="checkout-fields">
            <Field label="Address" name="address" value={form.address} onChange={handleChange} error={errors.address} placeholder="House no., Street name, Area, Landmark" wide required/>
            <Field label="City" name="city" value={form.city} onChange={handleChange} error={errors.city} placeholder="Enter city" required/>
            <Field label="State" name="state" value={form.state} onChange={handleChange} error={errors.state} placeholder="Enter state" required/>
            <Field label="Pincode" name="pincode" value={form.pincode} onChange={handleChange} error={errors.pincode} placeholder="Enter pincode" required/>
          </div>
        </section>
        <section className="checkout-section payment-section">
          <div className="checkout-section-title"><span>3</span><div><h2>Payment Method</h2><p>Choose your preferred payment option</p></div></div>
          <div className="reference-payment-selector">
            <div className="reference-payment-tabs" role="tablist" aria-label="Payment options">
              {paymentMethods.map(method=><button type="button" role="tab" aria-selected={activePaymentTab===method.id} className={activePaymentTab===method.id?"reference-payment-tab active":"reference-payment-tab"} key={method.id} onClick={()=>setActivePaymentTab(method.id)}>
                <Icon name={method.icon} size={19}/><span><strong>{method.label}</strong><small>{method.description}</small></span>
              </button>)}
            </div>
            <div className="reference-payment-content" role="tabpanel">
              {activePaymentTab==="UPI"&&<div className="reference-upi-view">
                <h3>Pay using UPI</h3><p>Pay instantly using any UPI app</p>
                <div className="reference-upi-apps">{[["G","Google Pay"],["P","PhonePe"],["P","Paytm"],["B","BHIM"],["A","Amazon Pay"]].map(([letter,label],i)=><div className="reference-upi-app" key={label}><span>{letter}</span><small>{label}</small></div>)}</div>
                <div className="reference-upi-divider"><span>Or scan any UPI QR</span></div>
                <div className="reference-qr-area">
                  {qrCode?.status==="pending"?<img className="reference-qr-image" src={qrCode.imageUrl} alt="Your Razorpay merchant UPI QR"/>:<div className="reference-qr-placeholder"><Icon name="qr-code" size={54}/><span>Your Razorpay QR will appear here</span></div>}
                  <div className="reference-qr-copy">{qrCode?.status==="pending"?"Scan using any supported UPI app":"Generate an order-specific QR using your Razorpay account"}</div>
                  {qrCode?.status!=="pending"&&paymentConfig.mode==="live"&&paymentConfig.available&&paymentConfig.livePaymentsEnabled&&!upiAddress?<button type="button" className="button button-secondary" disabled={upiAddressBusy} onClick={loadMerchantUpiAddress}>{upiAddressBusy?"Loading UPI ID…":"Show my Razorpay UPI ID"}</button>:null}
                  {upiAddress&&<p className="reference-upi-id">UPI ID: <strong>{upiAddress}</strong> <button type="button" onClick={()=>navigator.clipboard?.writeText(upiAddress)}>Copy</button></p>}
                  {qrMessage&&<p className="reference-qr-message">{qrMessage}</p>}
                  {paymentConfig.mode==="live"&&paymentConfig.available&&paymentConfig.livePaymentsEnabled&&!qrCode?<button type="button" className="button button-secondary" disabled={qrBusy} onClick={generateUpiQr}>{qrBusy?"Generating QR…":"Generate UPI QR"}</button>:null}
                  {qrCode?.status==="pending"?<button type="button" className="button button-secondary" disabled={qrBusy} onClick={checkQrStatus}>{qrBusy?"Checking…":"I have paid — verify payment"}</button>:null}
                  {qrCode?.status==="expired"?<button type="button" className="button button-secondary" onClick={generateUpiQr}>Generate a new QR</button>:null}
                  {paymentConfig.mode!=="live"&&<small className="reference-qr-note">Use the Razorpay Test Checkout below while using Test Mode credentials. A real scannable QR requires your Live Mode merchant account and QR Codes activation.</small>}
                </div>
              </div>}
              {activePaymentTab==="Cards"&&<div className="reference-payment-placeholder"><Icon name="credit-card" size={43}/><p>Enter your credit or debit card details in the secure Razorpay checkout window.</p><span>Card numbers and CVV are not collected by MerchantFlow.</span></div>}
              {activePaymentTab==="NetBanking"&&<div className="reference-payment-placeholder"><Icon name="landmark" size={43}/><p>Select your bank in the secure Razorpay window.</p></div>}
              {activePaymentTab==="Wallets"&&<div className="reference-payment-placeholder"><Icon name="wallet" size={43}/><p>Choose an available wallet in the secure Razorpay window.</p></div>}
              {activePaymentTab==="QR"&&<div className="reference-payment-placeholder reference-qr-tab"><Icon name="qr-code" size={43}/><p>Generate a UPI QR for this order using your Razorpay merchant account.</p>{qrCode?.status==="pending"?<img className="reference-qr-image" src={qrCode.imageUrl} alt="Your Razorpay merchant UPI QR"/>:<p className="reference-qr-note">The QR is created dynamically for your order. No other merchant's QR or UPI ID is used.</p>}{qrMessage&&<small>{qrMessage}</small>}{paymentConfig.mode==="live"&&paymentConfig.available&&paymentConfig.livePaymentsEnabled&&!qrCode?<button type="button" className="button button-secondary" disabled={qrBusy} onClick={generateUpiQr}>Generate UPI QR</button>:null}{qrCode?.status==="pending"?<button type="button" className="button button-secondary" disabled={qrBusy} onClick={checkQrStatus}>Verify payment</button>:null}</div>}
            </div>
          </div>
          <div className="reference-payment-security"><Icon name="lock" size={19}/><div><strong>Secure Checkout</strong><span>Your payment information is encrypted and protected by Razorpay.</span></div></div>
          {!paymentConfig.available&&<p className="reference-setup-note">Add your Razorpay Test Mode credentials in Vercel to enable payment checkout.</p>}
          {paymentConfig.mode==="live"&&!paymentConfig.livePaymentsEnabled&&<p className="reference-setup-note">Live payments are currently locked until production order, pricing and fulfilment checks are complete.</p>}
        </section>
      </div>
      <aside className="checkout-reference-side">
        <section className="checkout-reference-summary">
          <h2>Order Summary</h2>
          <p>{cart.reduce((sum,item)=>sum+item.quantity,0)} items in your bag</p>
          <div className="reference-summary-items">{cart.map(item=><div className="reference-summary-item" key={item.id}><img src={item.product.image} alt={item.product.name}/><div><strong>{item.product.name}</strong><small>Qty: {item.quantity}</small></div><b>{formatPrice(item.product.price*item.quantity)}</b></div>)}</div>
          <div className="reference-summary-lines"><div><span>Subtotal</span><b>{formatPrice(originalTotal)}</b></div><div className="discount"><span>Discount</span><b>−{formatPrice(savings)}</b></div><div><span>Delivery</span><b>Free</b></div></div>
          <div className="reference-total"><div><strong>Total Payable</strong><small>(Inclusive of all taxes)</small></div><b>{formatPrice(total)}</b></div>
          <div className="reference-saved"><Icon name="check-circle" size={16}/>You saved {formatPrice(savings)} on this order</div>
        </section>
        <section className="reference-pay-card">
          {paymentError&&<p className="form-error">{paymentError}</p>}
          <button type="submit" className="reference-pay-button" disabled={busy||!paymentConfig.available||!scriptReady||(paymentConfig.mode==="live"&&!paymentConfig.livePaymentsEnabled)}>
            <Icon name="lock" size={17}/>{busy?"Opening Razorpay…":"Pay "+formatPrice(total)+" Securely"}
          </button>
          <div className="reference-secure-copy"><Icon name="lock" size={18}/><div><strong>Secure Checkout</strong><span>Your payment information is encrypted and protected by Razorpay.</span></div></div>
        </section>
        <div className="reference-trust-strip"><div><Icon name="zap" size={21}/><span><b>Razorpay</b><small>Secured Payments</small></span></div><div><Icon name="shield-check" size={21}/><span><b>100% Safe</b><small>Secure & Encrypted</small></span></div><div><Icon name="home" size={21}/><span><b>7 Days</b><small>Easy Returns</small></span></div></div>
      </aside>
    </form>
  </main>;
}

function Field({label,name,value,onChange,error,type="text",wide=false,placeholder="",required=false}){
  return <label className={wide?"field wide":"field"}>{label}{required&&<em className="reference-required">*</em>}<span className="reference-input-wrap"><input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} autoComplete="on" required={required}/></span>{error&&<small className="field-error">{error}</small>}</label>;
}
