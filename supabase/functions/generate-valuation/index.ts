import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { address, bedrooms, timeline } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log('Generating valuation for:', { address, bedrooms, timeline });

    // Use AI to generate realistic valuations
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are a real estate valuation expert. Generate realistic property valuations based on the provided information. Return ONLY valid JSON without any markdown formatting or code blocks.

The JSON must have this exact structure:
{
  "valuation": {
    "lowEstimate": number,
    "midEstimate": number,
    "highEstimate": number,
    "confidence": number (between 75-95),
    "marketTrend": "rising" | "stable" | "falling",
    "trendPercentage": number (between -5 and 8)
  },
  "comparableProperties": [
    {
      "address": "street address",
      "price": number,
      "beds": number,
      "baths": number,
      "sqft": number,
      "soldDate": "X days ago",
      "distance": "X.X miles away"
    }
  ]
}

Generate 3 comparable properties with realistic nearby addresses. Base prices on typical market rates for the area.`
          },
          {
            role: "user",
            content: `Generate a realistic home valuation for:
Address: ${address}
Bedrooms: ${bedrooms}
Buyer Timeline: ${timeline}

Consider local market conditions and generate realistic comparable properties nearby.`
          }
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "generate_valuation",
              description: "Generate a realistic home valuation with comparable properties",
              parameters: {
                type: "object",
                properties: {
                  valuation: {
                    type: "object",
                    properties: {
                      lowEstimate: { type: "number" },
                      midEstimate: { type: "number" },
                      highEstimate: { type: "number" },
                      confidence: { type: "number" },
                      marketTrend: { type: "string", enum: ["rising", "stable", "falling"] },
                      trendPercentage: { type: "number" }
                    },
                    required: ["lowEstimate", "midEstimate", "highEstimate", "confidence", "marketTrend", "trendPercentage"]
                  },
                  comparableProperties: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        address: { type: "string" },
                        price: { type: "number" },
                        beds: { type: "number" },
                        baths: { type: "number" },
                        sqft: { type: "number" },
                        soldDate: { type: "string" },
                        distance: { type: "string" }
                      },
                      required: ["address", "price", "beds", "baths", "sqft", "soldDate", "distance"]
                    }
                  }
                },
                required: ["valuation", "comparableProperties"]
              }
            }
          }
        ],
        tool_choice: { type: "function", function: { name: "generate_valuation" } }
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits depleted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    console.log('AI Response:', JSON.stringify(data, null, 2));

    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) {
      throw new Error("No tool call in response");
    }

    const valuationData = JSON.parse(toolCall.function.arguments);
    console.log('Generated valuation:', valuationData);

    return new Response(
      JSON.stringify(valuationData),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error('Error in generate-valuation function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
