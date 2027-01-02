// MerchantFlow checkout with hosted Razorpay payment and optional dynamic UPI QR
"use client";

import Script from "next/script";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState,useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { Icon } from "@/components/Icon";

const initial={name:"",email:"",phone:"",address:"",city:"",state:"",pincode:""};
const paymentMethods=[
  {id:"upi",label:"UPI",description:"Pay using UPI apps",icon:"smartphone",popular:true},
  {id:"card",label:"Cards",description:"Credit and debit cards",icon:"credit-card"},
  {id:"netbanking",label:"Netbanking",description:"Pay through your bank",icon:"landmark"},
  {id:"wallet",label:"Wallet",description:"Supported digital wallets",icon:"wallet"},
  {id:"qr",label:"QR Code",description:"Scan and pay",icon:"qr-code"}
];

export default function CheckoutPage(){
  const router=useRouter();
  const {cart,subtotal,originalTotal,savings,clearCart}=useCart();
  const [form,setForm]=useState(initial);
  const [errors,setErrors]=useState({});
  const [busy,setBusy]=useState(false);
  const [paymentConfig,setPaymentConfig]=useState({available:false,keyId:null,mode:"demo"});
  const [scriptReady,setScriptReady]=useState(false);
  const [activeMethod,setActiveMethod]=useState("upi");
  const [qrCode,setQrCode]=useState(null);
  const [qrBusy,setQrBusy]=useState(false);
  const [qrMessage,setQrMessage]=useState("");
  const total=subtotal;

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
    const order={id:"MF-"+Date.now().toString().slice(-8),createdAt:new Date().toISOString(),customer:form,items:cart.map(item=>({id:item.id,quantity:item.quantity,name:item.product.name,price:item.product.price,image:item.product.image})),subtotal,originalTotal,savings,total,paymentMethod,paymentStatus,status:paymentStatus==="Verified"?"Payment verified":"Demo order"};
    const existing=JSON.parse(localStorage.getItem("merchantflow-orders-v1")||"[]");
    localStorage.setItem("merchantflow-orders-v1",JSON.stringify([order,...existing].slice(0,50)));
    clearCart();
    router.push("/order-confirmation?id="+order.id);
  }
  function placeDemoOrder(){
    if(!validate()||!cart.length)return;
    setBusy(true);
    try{saveOrder("Demo checkout","Not paid — demo only");}
    catch{setErrors({form:"Unable to save your demo order in this browser."});setBusy(false);}
  }
  async function payWithRazorpay(){
    if(!validate()||!cart.length)return;
    if(!paymentConfig.available){setErrors({form:"Razorpay is not configured. No payment can be collected from this deployment."});return;}
    if(paymentConfig.mode==="live"&&!paymentConfig.livePaymentsEnabled){setErrors({form:"Live payments are disabled until verified product prices, inventory and persistent order fulfilment are ready. Use Razorpay Test Mode for now."});return;}
    if(!window.Razorpay){setErrors({form:"Razorpay checkout has not loaded. Refresh the page and try again."});return;}
    setBusy(true);setErrors({});
    try{
      const created=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"create-order",items:cart.map(item=>({id:item.id,quantity:item.quantity}))})});
      const orderData=await created.json();
      if(!created.ok)throw new Error(orderData.error||"Could not create payment order.");
      const checkout=new window.Razorpay({
        key:orderData.keyId||paymentConfig.keyId,
        amount:orderData.amount,
        currency:orderData.currency||"INR",
        name:"MerchantFlow",
        description:"MerchantFlow secure checkout",
        order_id:orderData.id,
        prefill:{name:form.name,email:form.email,contact:form.phone},
        notes:{delivery_city:form.city},
        theme:{color:"#3478e5"},
        handler:async response=>{
          try{
            const verified=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"verify-signature",orderId:response.razorpay_order_id,paymentId:response.razorpay_payment_id,signature:response.razorpay_signature})});
            const verification=await verified.json();
            if(!verified.ok||!verification.valid)throw new Error("Payment verification failed. Do not retry until you check payment status.");
            saveOrder("Razorpay Checkout","Verified");
          }catch(error){setErrors({form:error.message||"Payment verification failed."});setBusy(false);}
        },
        modal:{ondismiss:()=>setBusy(false)}
      });
      checkout.on("payment.failed",response=>{setErrors({form:response.error?.description||"Payment failed. Try again."});setBusy(false);});
      checkout.open();
    }catch(error){setErrors({form:error.message||"Unable to start Razorpay checkout."});setBusy(false);}
  }
  async function generateUpiQr(){
    if(!validate()||!cart.length)return;
    if(!paymentConfig.available){setQrMessage("Configure your Razorpay account keys before generating a payment QR.");return;}
    if(paymentConfig.mode!=="live"){setQrMessage("A real scannable merchant QR requires Razorpay Live Mode. Use the Razorpay Test Checkout while testing.");return;}
    if(!paymentConfig.livePaymentsEnabled){setQrMessage("Live QR payments are disabled until verified product prices, inventory and persistent fulfilment are ready.");return;}
    setQrBusy(true);setQrMessage("");setQrCode(null);
    try{
      const response=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"create-qr",items:cart.map(item=>({id:item.id,quantity:item.quantity}))})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Could not create a Razorpay QR code.");
      setQrCode({id:data.id,imageUrl:data.imageUrl,status:"pending",amount:data.amount,closeBy:data.closeBy});
      setQrMessage("Scan this order-specific QR using any supported UPI app. This QR is linked to your Razorpay merchant account.");
    }catch(error){setQrMessage(error.message||"QR generation failed. Use the secure Razorpay Checkout option below.");}
    finally{setQrBusy(false);}
  }
  async function checkQrStatus(){
    if(!qrCode?.id||qrBusy)return;
    setQrBusy(true);setQrMessage("Checking payment status directly with Razorpay…");
    try{
      const response=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"check-qr",qrId:qrCode.id})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Unable to check payment status.");
      if(data.status==="paid"){
        setQrCode(current=>({...current,status:"paid"}));
        setQrMessage("Payment received and confirmed by Razorpay.");
        saveOrder("Razorpay UPI QR","Verified");
      }else if(data.status==="expired"){
        setQrCode(current=>({...current,status:"expired"}));
        setQrMessage("This QR has expired. Generate a new QR or use Razorpay Checkout.");
      }else{
        setQrMessage("Payment is not confirmed yet. Complete the UPI payment and check again.");
      }
    }catch(error){setQrMessage(error.message||"Payment status check failed.");}
    finally{setQrBusy(false);}
  }

  if(!cart.length)return <main className="page-shell"><div className="empty-cart"><span><Icon name="bag"/></span><h2>Your bag is empty</h2><p>Add products before continuing to checkout.</p><Link href="/discover" className="button button-primary">Explore products</Link></div></main>;

  return <main className="page-shell checkout-page">
    {paymentConfig.available&&<Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onLoad={()=>setScriptReady(true)} onError={()=>setErrors({form:"Could not load Razorpay checkout script."})}/>}
    <div className="checkout-heading"><div><span className="eyebrow">MERCHANTFLOW SECURE CHECKOUT</span><h1>Complete your order.</h1><p>Review your details, choose a payment method and place your order securely.</p></div><Link href="/cart" className="checkout-back"><Icon name="arrow-left" size={14}/> Return to cart</Link></div>
    <div className="checkout-progress"><span className="complete">01 <b>Customer details</b></span><i/><span className="complete">02 <b>Shipping address</b></span><i/><span className="active">03 <b>Payment</b></span></div>

    <form className="checkout-pro-layout" onSubmit={event=>event.preventDefault()}>
      <div className="checkout-left">
        <section className="checkout-section">
          <div className="checkout-section-title"><span>1</span><div><h2>Customer Details</h2><p>Enter your details to complete your purchase.</p></div></div>
          <div className="checkout-fields">
            <Field label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Enter your full name" wide/>
            <Field label="Email address" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="Enter your email"/>
            <Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="10-digit mobile number"/>
          </div>
        </section>
        <section className="checkout-section">
          <div className="checkout-section-title"><span>2</span><div><h2>Shipping Address</h2><p>Where should we deliver your order?</p></div></div>
          <div className="checkout-fields">
            <Field label="Address" name="address" value={form.address} onChange={handleChange} error={errors.address} placeholder="House no., street, area and landmark" wide/>
            <Field label="City" name="city" value={form.city} onChange={handleChange} error={errors.city} placeholder="Enter city"/>
            <Field label="State" name="state" value={form.state} onChange={handleChange} error={errors.state} placeholder="Enter state"/>
            <Field label="Pincode" name="pincode" value={form.pincode} onChange={handleChange} error={errors.pincode} placeholder="6-digit PIN code"/>
          </div>
        </section>
        <section className="checkout-section payment-section">
          <div className="checkout-section-title"><span>3</span><div><h2>Payment Method</h2><p>Choose a payment experience. Final payment options are provided by Razorpay.</p></div></div>
          <div className="payment-status-row"><span className={paymentConfig.available?"status-indicator ready":"status-indicator demo"}><i/>{paymentConfig.available?(paymentConfig.mode==="live"?(paymentConfig.livePaymentsEnabled?"Razorpay Live Mode enabled":"Live Mode configured · payments disabled"):"Razorpay Test Mode"):"Demo mode — payments disabled"}</span><span className="payment-powered">Secured checkout by Razorpay</span></div>
          <div className="payment-method-tabs" role="tablist" aria-label="Payment methods">
            {paymentMethods.map(method=><button type="button" role="tab" aria-selected={activeMethod===method.id} className={activeMethod===method.id?"payment-method-tab active":"payment-method-tab"} key={method.id} onClick={()=>setActiveMethod(method.id)}><Icon name={method.icon} size={18}/><span>{method.label}</span>{method.popular&&<small>Popular</small>}</button>)}
          </div>
          <div className="payment-method-panel">
            {activeMethod==="upi"&&<><div className="payment-panel-heading"><div><strong>Pay using UPI</strong><p>Use your preferred UPI app. Razorpay can show a scan-to-pay QR on supported desktop checkout flows.</p></div><span className="payment-method-symbol">UPI</span></div><div className="payment-apps"><span>Google Pay</span><span>PhonePe</span><span>Paytm</span><span>BHIM</span><span>Other UPI apps</span></div><p className="payment-helper">Continue to the hosted Razorpay window to choose an available UPI app or scan the QR shown there.</p></>}
            {activeMethod==="card"&&<><div className="payment-panel-heading"><div><strong>Credit & debit cards</strong><p>Visa, Mastercard, RuPay and other supported cards.</p></div><Icon name="credit-card" size={24}/></div><p className="payment-helper">Card details are entered only in Razorpay-hosted checkout. MerchantFlow does not collect or store card numbers or CVV.</p></>}
            {activeMethod==="netbanking"&&<><div className="payment-panel-heading"><div><strong>Netbanking</strong><p>Choose a participating bank in the secure Razorpay window.</p></div><Icon name="landmark" size={24}/></div><p className="payment-helper">Bank availability depends on Razorpay and your account configuration.</p></>}
            {activeMethod==="wallet"&&<><div className="payment-panel-heading"><div><strong>Wallets</strong><p>Supported wallets may appear in Razorpay Checkout.</p></div><Icon name="wallet" size={24}/></div><p className="payment-helper">Wallet availability varies by provider, merchant account and transaction.</p></>}
            {activeMethod==="qr"&&<div className="upi-qr-panel">
              <div className="payment-panel-heading"><div><strong>Scan your MerchantFlow Razorpay QR</strong><p>A unique, fixed-amount QR is generated for this order and goes to your own Razorpay merchant account.</p></div><Icon name="qr-code" size={26}/></div>
              {qrCode?.status==="pending"&&<div className="merchant-qr-view"><img src={qrCode.imageUrl} alt="MerchantFlow Razorpay payment QR"/><div><strong>{formatPrice(total)}</strong><span>Single-use UPI QR · Order-specific</span><small>Scan using a UPI app, then check payment status here.</small></div></div>}
              {qrCode?.status==="paid"&&<p className="qr-success"><Icon name="check-circle" size={16}/> Razorpay has confirmed this payment.</p>}
              {qrCode?.status==="expired"&&<p className="qr-expired">This QR has expired. Generate a new one.</p>}
              {qrMessage&&<p className="qr-message">{qrMessage}</p>}
              {paymentConfig.mode==="live"&&paymentConfig.available&&paymentConfig.livePaymentsEnabled?<div className="qr-actions">{!qrCode||qrCode.status!=="pending"?<button type="button" className="button button-primary" disabled={qrBusy} onClick={generateUpiQr}>{qrBusy?"Generating QR…":"Generate my Razorpay QR"}</button>:<button type="button" className="button button-primary" disabled={qrBusy} onClick={checkQrStatus}>{qrBusy?"Checking…":"I have paid — check status"}</button>}</div>:<p className="payment-helper">{paymentConfig.mode==="live"&&!paymentConfig.livePaymentsEnabled?"Live QR payments are disabled until MerchantFlow production checks are complete.":"A scannable QR needs Razorpay Live Mode and QR Codes activation. In Test Mode, use the Razorpay test checkout below instead."}</p>}
            </div>}
          </div>
          <div className="payment-security"><Icon name="lock" size={17}/><div><strong>Secure payment processing</strong><p>Payment details are handled by Razorpay. MerchantFlow verifies checkout signatures or checks QR payment status directly with Razorpay before recording a verified order.</p></div></div>
          {errors.form&&<p className="form-error">{errors.form}</p>}
          {paymentConfig.available?<button type="button" disabled={busy||!scriptReady||(paymentConfig.mode==="live"&&!paymentConfig.livePaymentsEnabled)} onClick={payWithRazorpay} className="button button-primary checkout-pay-button">{busy?"Opening secure checkout…":scriptReady?"Continue to Razorpay · "+formatPrice(total):"Loading payment gateway…"} <Icon name="arrow-right" size={15}/></button>:<button type="button" disabled={busy} onClick={placeDemoOrder} className="button button-secondary checkout-pay-button">{busy?"Creating demo order…":"Create demo order · "+formatPrice(total)} <Icon name="arrow-right" size={15}/></button>}
          {!paymentConfig.available&&<p className="demo-warning">No money will be collected in demo mode. Configure your Razorpay credentials in Vercel and redeploy to enable payment checkout.</p>}
        </section>
      </div>

      <aside className="checkout-right">
        <section className="checkout-order-card">
          <div className="checkout-order-title"><div><h2>Order Summary</h2><p>{cart.length} product lines · {cart.reduce((sum,item)=>sum+item.quantity,0)} items</p></div><Icon name="shopping-bag" size={20}/></div>
          <div className="checkout-order-items">{cart.map(item=><div className="checkout-order-item" key={item.id}><img src={item.product.image} alt={item.product.name}/><div className="checkout-item-main"><strong>{item.product.name}</strong><span>Qty: {item.quantity}</span><small>{formatPrice(item.product.price)} each</small></div><b>{formatPrice(item.product.price*item.quantity)}</b></div>)}</div>
          <div className="checkout-price-lines"><div><span>Original price</span><b>{formatPrice(originalTotal)}</b></div><div className="savings"><span>Catalogue savings</span><b>−{formatPrice(savings)}</b></div><div><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div><div><span>Delivery</span><b className="free-delivery">Free</b></div></div>
          <div className="checkout-total"><div><span>Total payable</span><small>Demo catalogue pricing · INR</small></div><strong>{formatPrice(total)}</strong></div>
          <div className="checkout-saved"><Icon name="check-circle" size={16}/> You save {formatPrice(savings)} on this order</div>
          <p className="checkout-tax-note">Prices, discounts, taxes and shipping are illustrative catalogue values. Verify actual pricing before accepting orders.</p>
          <Link href="/cart" className="checkout-edit-cart"><Icon name="arrow-left" size={13}/> Edit cart</Link>
        </section>
        <div className="checkout-trust-row"><div><Icon name="shield-check" size={18}/><span><b>Secure checkout</b><small>Hosted payment window</small></span></div><div><Icon name="lock" size={18}/><span><b>Protected details</b><small>No card data stored here</small></span></div></div>
      </aside>
    </form>
  </main>;
}

function Field({label,name,value,onChange,error,type="text",wide=false,placeholder=""}){return <label className={wide?"field wide":"field"}>{label}<input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} autoComplete="on"/>{error&&<small className="field-error">{error}</small>}</label>;}
