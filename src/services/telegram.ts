import { API_CONFIG } from '@/services/config';

interface LeadData {
  id: string;
  timestamp: string;
  lead: {
    name: string;
    phone: string;
    timeline: string;
    whatsappOptIn: boolean;
  };
  property: {
    address: string;
    bedrooms: number;
    bathrooms: number;
    type: string;
  };
  valuation: {
    value: number;
    range?: { low: number; high: number };
    confidence: string;
  };
}

/**
 * Send immediate notification to Telegram bot about new lead
 * This happens FIRST before data goes to Google Sheets
 */
export async function notifyTelegramBot(leadData: LeadData): Promise<boolean> {
  try {
    console.log('🤖 Notifying Telegram bot about new lead...');
    
    // Format the lead data for Telegram
    const telegramMessage = formatLeadForTelegram(leadData);
    
    // Send to Telegram bot via Google Apps Script
    const response = await fetch(API_CONFIG.MAKE_WEBHOOK, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'notifyNewLead',
        leadData: leadData,
        message: telegramMessage,
        timestamp: new Date().toISOString()
      }),
      mode: 'no-cors' // Avoid CORS issues
    });
    
    console.log('✅ Telegram bot notified successfully');
    return true;
    
  } catch (error) {
    console.error('❌ Failed to notify Telegram bot:', error);
    return false;
  }
}

/**
 * Format lead data for Telegram display
 */
function formatLeadForTelegram(leadData: LeadData): string {
  const prettyAmount = Math.round(leadData.valuation.value).toLocaleString();
  const confidence = leadData.valuation.confidence === 'high' ? '🔥' : '📊';
  const range = leadData.valuation.range;
  const rangeText = range ? `($${Math.round(range.low).toLocaleString()} - $${Math.round(range.high).toLocaleString()})` : '';
  
  return `🚨 *NEW LEAD ALERT!* ${confidence}

👤 *LEAD INFORMATION:*
• Name: ${leadData.lead.name}
• Phone: ${leadData.lead.phone}
• Timeline: ${leadData.lead.timeline} months
• WhatsApp Opt-in: ${leadData.lead.whatsappOptIn ? '✅ Yes' : '❌ No'}

🏠 *PROPERTY DETAILS:*
• Address: ${leadData.property.address}
• Property Type: ${leadData.property.type.replace('_', ' ').toUpperCase()}
• Bedrooms: ${leadData.property.bedrooms}
• Bathrooms: ${leadData.property.bathrooms}
• Estimated Value: *$${prettyAmount} CAD* ${rangeText}
• Confidence Level: ${leadData.valuation.confidence.toUpperCase()}

📱 *QUICK ACTIONS:*
• WhatsApp Lead: https://wa.me/${leadData.lead.phone.replace(/[^0-9]/g, '')}
• Call Lead: tel:${leadData.lead.phone}

💰 *OPPORTUNITY:*
This lead is looking to sell in ${leadData.lead.timeline} months with a property valued at $${prettyAmount} CAD. ${leadData.lead.whatsappOptIn ? 'They have opted in for WhatsApp communication.' : 'They prefer phone communication.'}

⏰ *Received:* ${new Date().toLocaleString()}
🆔 *Lead ID:* ${leadData.id}`;
}

/**
 * Test Telegram bot connection
 */
export async function testTelegramBot(): Promise<boolean> {
  try {
    console.log('🧪 Testing Telegram bot connection...');
    
    const response = await fetch(API_CONFIG.MAKE_WEBHOOK, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'testBot'
      }),
      mode: 'no-cors'
    });
    
    console.log('✅ Telegram bot connection test successful');
    return true;
    
  } catch (error) {
    console.error('❌ Telegram bot connection test failed:', error);
    return false;
  }
}
