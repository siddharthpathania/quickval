import { API_CONFIG } from '@/services/config';

interface WhatsAppData {
  phone: string;
  propertyAddress: string;
  valuationAmount: number;
}

export function generateWhatsAppLink(data: WhatsAppData) {
  // Format phone number (remove special characters)
  const cleanPhone = data.phone.replace(/[^0-9]/g, '');
  const prettyAmount = Math.round(data.valuationAmount).toLocaleString();
  // Create pre-filled message
  const message = `Hi! I just received my property valuation for ${data.propertyAddress}. The estimated value is $${prettyAmount}. I'd like to discuss next steps.`;
  // Encode message for URL
  const encodedMessage = encodeURIComponent(message);
  // Generate WhatsApp link
  const whatsappNumber = API_CONFIG.WHATSAPP.number || cleanPhone;
  return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
}

// Generate WhatsApp link for user to contact realtor
export function generateRealtorWhatsAppLink(leadData: any) {
  const cleanPhone = '8273500806'; // Realtor's phone
  const prettyAmount = Math.round(leadData.valuation.value).toLocaleString();
  
  const message = `Hi! I just received my property valuation for ${leadData.property.address}. The estimated value is $${prettyAmount}. I'd like to discuss next steps for selling my property.`;
  
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

// Simple function to open WhatsApp in new tab
export function openWhatsApp(whatsappUrl: string) {
  window.open(whatsappUrl, '_blank');
}