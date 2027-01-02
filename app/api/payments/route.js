import crypto from "node:crypto";

function razorpayConfigured(){
  return Boolean(process.env.RAZORPAY_KEY_ID&&process.env.RAZORPAY_KEY_SECRET);
}

export async function GET(){
  const available=razorpayConfigured();
  const keyId=available?process.env.RAZORPAY_KEY_ID:null;
  const mode=available?(String(keyId).startsWith("rzp_test_")?"test":"live"):"demo";
  return Response.json({available,mode,keyId});
}

export async function POST(request){
  try{
    const body=await request.json();
    if(!razorpayConfigured())return Response.json({error:"Razorpay is not configured. No payment can be collected."},{status:503});

    if(body.action==="create-order"){
      const amount=Number(body.amount);
      if(!Number.isInteger(amount)||amount<100||amount>10000000)return Response.json({error:"Invalid payment amount."},{status:400});
      const auth=Buffer.from(process.env.RAZORPAY_KEY_ID+":"+process.env.RAZORPAY_KEY_SECRET).toString("base64");
      const response=await fetch("https://api.razorpay.com/v1/orders",{
        method:"POST",
        headers:{"Authorization":"Basic "+auth,"Content-Type":"application/json"},
        body:JSON.stringify({amount,currency:"INR",receipt:"mf_"+Date.now(),notes:{source:"merchantflow"}}),
        signal:AbortSignal.timeout(10000)
      });
      const data=await response.json();
      if(!response.ok)return Response.json({error:data.error?.description||"Payment provider could not create an order."},{status:502});
      return Response.json({id:data.id,amount:data.amount,currency:data.currency,keyId:process.env.RAZORPAY_KEY_ID});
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
  }catch{
    return Response.json({error:"Payment request failed."},{status:400});
  }
}
