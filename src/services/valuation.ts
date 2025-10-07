import { ValuationFormData } from '@/schemas/valuationForm';
import { getRentCastValuation } from '@/services/rentcast';
import { sendToMakeWebhook } from '@/services/webhook';
import { generateWhatsAppLink } from '@/services/whatsapp';
import { notifyTelegramBot } from '@/services/telegram';
import { sendPropertyEvaluationSMS, sendFollowUpSMS } from '@/services/smsService';

export async function calculateValuation(formData: ValuationFormData) {
  console.log('🔍 Starting valuation with form data:', JSON.stringify(formData, null, 2));
  
  // Step 1: Get property valuation
  const valuationData = await getRentCastValuation({
    address: formData.address,
    bedrooms: formData.bedrooms,
    bathrooms: formData.bathrooms,
    propertyType: formData.propertyType,
  });

  console.log('🔍 RentCast valuation data:', JSON.stringify(valuationData, null, 2));

  // Step 2: Generate unique ID
  const valuationId = `VAL-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Step 3: Prepare complete data
  const completeData = {
    id: valuationId,
    timestamp: new Date().toISOString(),
    lead: {
      name: formData.name,
      phone: formData.phone,
      timeline: formData.timeline,
      whatsappOptIn: formData.whatsappOptIn,
    },
    property: {
      address: formData.address,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      type: formData.propertyType,
    },
    valuation: valuationData,
  };

  console.log('🔍 Complete data prepared:', JSON.stringify(completeData, null, 2));

  // Step 4: PRIORITY - Notify Telegram bot FIRST (before Google Sheets)
  console.log('🤖 Notifying Telegram bot FIRST...');
  await notifyTelegramBot(completeData);

  // Step 5: Send to Google Sheets (after Telegram bot is notified)
  console.log('📊 Sending to Google Sheets...');
  await sendToMakeWebhook(completeData);

  // Step 6: WhatsApp integration removed - users will redirect to WhatsApp manually

  // Step 7: Send SMS to user immediately
  console.log('📱 Sending SMS to user...');
  try {
    const smsResult = await sendPropertyEvaluationSMS({
      phone: formData.phone,
      name: formData.name,
      address: formData.address,
      value: valuationData.value,
      timeline: formData.timeline,
      realtorPhone: '8273500806',
      realtorName: 'Our Expert Realtor',
      whatsappLink: `https://wa.me/8273500806`,
    });
    
    if (smsResult.success) {
      console.log('✅ SMS sent successfully to user');
    } else {
      console.error('❌ SMS failed:', smsResult.error);
    }
  } catch (error) {
    console.error('❌ SMS error:', error);
  }

  // Step 8: Generate WhatsApp link if opted in
  let whatsappUrl: string | null = null;
  if (formData.whatsappOptIn) {
    whatsappUrl = generateWhatsAppLink({
      phone: formData.phone,
      propertyAddress: formData.address,
      valuationAmount: valuationData.value,
    });
  }

      return {
        ...completeData,
        whatsappUrl,
        // Add follow-up SMS after 5 days
        scheduleFollowUpSMS: () => {
          setTimeout(() => {
            sendFollowUpSMS({
              phone: formData.phone,
              name: formData.name,
              address: formData.address,
              value: valuationData.value,
              timeline: formData.timeline,
              realtorPhone: '8273500806',
              realtorName: 'Our Expert Realtor',
              whatsappLink: `https://wa.me/8273500806`,
            });
          }, 5 * 24 * 60 * 60 * 1000); // 5 days in milliseconds
        },
      };
}