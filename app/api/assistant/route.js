import { answerShoppingQuery } from "@/lib/assistant";

export async function POST(request) {
  try {
    const body = await request.json();
    const query = typeof body.query === "string" ? body.query.trim() : "";
    if (!query || query.length > 500) {
      return Response.json({ error:"Query must be between 1 and 500 characters." }, { status:400 });
    }

    // A deterministic, catalogue-grounded fallback is always available.
    // Hosted AI can be enabled later without changing the client contract.
    const result = answerShoppingQuery(query);
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      // Keep the provider secret server-side. The local result remains the safe
      // fallback if the provider request fails or its response is malformed.
      try {
        const providerResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(apiKey), {
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({
            systemInstruction:{parts:[{text:"You are a concise shopping assistant. Use only the provided catalogue context. Never invent product facts, availability, warranties, or discounts. Recommend products using their exact IDs."}]},
            contents:[{parts:[{text:"Customer request: "+query+"\nCatalogue: "+JSON.stringify(result.products.map(({id,name,price,description,features})=>({id,name,price,description,features})))}]}],
            generationConfig:{temperature:0.3,maxOutputTokens:220}
          }),
          signal:AbortSignal.timeout(8000)
        });
        if (providerResponse.ok) {
          const providerData=await providerResponse.json();
          const generated=providerData.candidates?.[0]?.content?.parts?.map(part=>part.text||"").join("").trim();
          if (generated) return Response.json({...result,message:generated,mode:"gemini-assisted"});
        }
      } catch {
        // Fall through to local catalogue answer.
      }
    }
    return Response.json(result);
  } catch {
    return Response.json({error:"We couldn't process that request. Please try again."},{status:400});
  }
}
