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
    const formData = await req.json();
    const webhookUrl = Deno.env.get("GOOGLE_SHEETS_WEBHOOK_URL");
    
    if (!webhookUrl) {
      console.error("GOOGLE_SHEETS_WEBHOOK_URL is not configured");
      return new Response(
        JSON.stringify({ error: "Webhook URL not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log('Sending data to Google Sheets:', formData);

    // Send data to webhook (Zapier/Make.com)
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        bedrooms: formData.bedrooms,
        timeline: formData.timeline,
        whatsappOptIn: formData.whatsappOptIn,
        valuationLow: formData.valuationLow,
        valuationMid: formData.valuationMid,
        valuationHigh: formData.valuationHigh,
      }),
    });

    if (!response.ok) {
      console.error('Webhook error:', response.status, await response.text());
      throw new Error('Failed to send data to webhook');
    }

    console.log('Successfully sent data to Google Sheets');

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error('Error in save-to-sheets function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
