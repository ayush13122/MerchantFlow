import crypto from "node:crypto";
import { findProduct } from "@/lib/products";

function calculateCartAmount(items){
  if(!Array.isArray(items)||items.length===0||items.length>30)return null;
  let subtotal=0;
  for(const item of items){
    const product=findProduct(item?.id);
    const quantity=Number(item?.quantity);
    if(!product||!product.inStock||!Number.isInteger(quantity)||quantity<1||quantity>10)return null;
    subtotal+=product.price*quantity;
  }
  const amount=Math.round(subtotal*100);
  return Number.isInteger(amount)&&amount>=100&&amount<=10000000?amount:null;
}

function razorpayConfigured(){
  return Boolean(process.env.RAZORPAY_KEY_ID&&process.env.RAZORPAY_KEY_SECRET);
}

function livePaymentsEnabled(){
  return process.env.MERCHANTFLOW_ENABLE_LIVE_PAYMENTS==="true";
}

function livePaymentsBlocked(){
  return String(process.env.RAZORPAY_KEY_ID||"").startsWith("rzp_live_")&&!livePaymentsEnabled();
}

function razorpayAuth(){
  return "Basic "+Buffer.from(process.env.RAZORPAY_KEY_ID+":"+process.env.RAZORPAY_KEY_SECRET).toString("base64");
}

async function razorpayRequest(path,options={}){
  return fetch("https://api.razorpay.com/v1"+path,{
    ...options,
    headers:{
      "Authorization":razorpayAuth(),
      "Content-Type":"application/json",
      ...(options.headers||{})
    },
    signal:AbortSignal.timeout(12000)
  });
}

export async function GET(){
  const available=razorpayConfigured();
  const keyId=available?process.env.RAZORPAY_KEY_ID:null;
  const mode=available?(String(keyId).startsWith("rzp_test_")?"test":"live"):"demo";
  return Response.json({available,mode,keyId,livePaymentsEnabled:livePaymentsEnabled()});
}

export async function POST(request){
  try{
    const body=await request.json();
    if(!razorpayConfigured())return Response.json({error:"Razorpay is not configured. No payment can be collected."},{status:503});

    if(body.action==="create-order"){
      if(livePaymentsBlocked())return Response.json({error:"Live payments are disabled until MerchantFlow has verified prices, inventory and persistent order fulfilment. Use Test Mode or complete the production checklist first."},{status:403});
      const amount=calculateCartAmount(body.items);
      if(!amount)return Response.json({error:"Invalid cart. Refresh your cart and try again."},{status:400});
      const response=await razorpayRequest("/orders",{
        method:"POST",
        body:JSON.stringify({amount,currency:"INR",receipt:"mf_"+Date.now(),notes:{source:"merchantflow"}})
      });
      const data=await response.json();
      if(!response.ok)return Response.json({error:data.error?.description||"Payment provider could not create an order."},{status:502});
      return Response.json({id:data.id,amount:data.amount,currency:data.currency,keyId:process.env.RAZORPAY_KEY_ID});
    }


    if(body.action==="get-upi-address"){
      if(String(process.env.RAZORPAY_KEY_ID).startsWith("rzp_test_"))return Response.json({error:"A Live Mode merchant UPI address is not available from Test Mode credentials."},{status:409});
      const response=await razorpayRequest("/payments/upi_addresses",{method:"GET"});
      const data=await response.json();
      if(!response.ok)return Response.json({error:data.error?.description||"Razorpay could not return an activated UPI address."},{status:502});
      const list=Array.isArray(data.items)?data.items:[];
      const active=list.find(item=>item.status==="active")||list[0];
      const upiAddress=active?.address||active?.vpa||"";
      if(!upiAddress)return Response.json({error:"No active merchant UPI address was returned by Razorpay."},{status:404});
      return Response.json({upiAddress});
    }

    if(body.action==="create-qr"){
      if(livePaymentsBlocked())return Response.json({error:"Live QR payments are disabled until MerchantFlow has verified prices, inventory and persistent order fulfilment."},{status:403});
      const amount=calculateCartAmount(body.items);
      if(!amount)return Response.json({error:"Invalid cart. Refresh your cart and try again."},{status:400});
      if(String(process.env.RAZORPAY_KEY_ID).startsWith("rzp_test_")){
        return Response.json({error:"A scannable merchant QR requires your Razorpay Live Mode account. Use the Razorpay test checkout while testing."},{status:409});
      }
      const closeBy=Math.floor(Date.now()/1000)+60*60;
      const response=await razorpayRequest("/payments/qr_codes",{
        method:"POST",
        body:JSON.stringify({
          type:"upi_qr",
          name:"MerchantFlow checkout",
          usage:"single_use",
          fixed_amount:true,
          payment_amount:amount,
          description:"MerchantFlow order payment",
          close_by:closeBy,
          notes:{source:"merchantflow"}
        })
      });
      const data=await response.json();
      if(!response.ok){
        const message=data.error?.description||"Razorpay could not create a UPI QR. QR Codes may need to be enabled for your account.";
        return Response.json({error:message,code:data.error?.code||null},{status:response.status===401?401:502});
      }
      if(!data.id||!data.image_url)return Response.json({error:"Razorpay did not return a usable QR image."},{status:502});
      return Response.json({id:data.id,imageUrl:data.image_url,amount:data.payment_amount,status:data.status,closeBy:data.close_by});
    }

    if(body.action==="check-qr"){
      const qrId=body.qrId;
      if(typeof qrId!=="string"||!/^qr_[A-Za-z0-9]+$/.test(qrId))return Response.json({error:"Invalid QR code reference."},{status:400});
      const response=await razorpayRequest("/payments/qr_codes/"+encodeURIComponent(qrId),{method:"GET"});
      const data=await response.json();
      if(!response.ok)return Response.json({error:data.error?.description||"Unable to check QR payment status."},{status:502});
      const amountReceived=Number(data.payments_amount_received||0);
      const paymentAmount=Number(data.payment_amount||0);
      const captured=Number(data.payments_count_received||0)>0&&amountReceived>=paymentAmount&&paymentAmount>0;
      return Response.json({
        id:data.id,
        status:captured?"paid":data.status==="closed"?"expired":"pending",
        amountReceived,
        paymentAmount,
        paymentCount:Number(data.payments_count_received||0)
      });
    }


    if(body.action==="fetch-payment"){
      const paymentId=body.paymentId;
      if(typeof paymentId!=="string"||!/^pay_[A-Za-z0-9]+$/.test(paymentId))return Response.json({error:"Invalid payment reference."},{status:400});
      const response=await razorpayRequest("/payments/"+encodeURIComponent(paymentId),{method:"GET"});
      const data=await response.json();
      if(!response.ok)return Response.json({error:data.error?.description||"Unable to verify payment with Razorpay."},{status:502});
      return Response.json({
        id:data.id,
        orderId:data.order_id,
        status:data.status,
        captured:Boolean(data.captured),
        amount:Number(data.amount||0),
        currency:data.currency||"INR",
        method:data.method||null
      });
    }

    if(body.action==="verify-signature"){
      const {orderId,paymentId,signature}=body;
      if(typeof orderId!=="string"||typeof paymentId!=="string"||typeof signature!=="string")return Response.json({error:"Missing payment signature fields."},{status:400});
      const expected=crypto.createHmac("sha256",process.env.RAZORPAY_KEY_SECRET).update(orderId+"|"+paymentId).digest("hex");
      const a=Buffer.from(expected,"utf8"),b=Buffer.from(signature,"utf8");
      const valid=a.length===b.length&&crypto.timingSafeEqual(a,b);
      return Response.json({valid},{status:valid?200:400});
    }

    return Response.json({error:"Unsupported payment action."},{status:400});
  }catch(error){
    return Response.json({error:error?.name==="TimeoutError"?"Razorpay request timed out. Please try again.":"Payment request failed."},{status:400});
  }
}
