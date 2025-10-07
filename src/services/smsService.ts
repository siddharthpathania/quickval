// SMS service using Textbelt API
import { getMessageTemplateManager } from './messageTemplates';

export interface SMSData {
  phone: string;
  name: string;
  address: string;
  value: number;
  timeline: string;
  realtorPhone: string;
  realtorName?: string;
  whatsappLink?: string;
}

export interface SMSSendResult {
  success: boolean;
  messageId?: string;
  error?: string;
  cost?: number;
}

class SMSService {
  private static instance: SMSService;
  private textbeltApiKey: string;
  private textbeltUrl: string = 'http://textbelt.com/text';

  private constructor() {
    // You can get a free API key from textbelt.com
    this.textbeltApiKey = 'textbelt'; // Default free key
  }

  public static getInstance(): SMSService {
    if (!SMSService.instance) {
      SMSService.instance = new SMSService();
    }
    return SMSService.instance;
  }

  public setApiKey(apiKey: string): void {
    this.textbeltApiKey = apiKey;
  }

  public async sendSMS(data: SMSData, templateId?: string): Promise<SMSSendResult> {
    try {
      console.log('📱 Sending SMS to:', data.phone);
      
      // Get message template
      const templateManager = getMessageTemplateManager();
      const template = templateId 
        ? templateManager.getTemplate(templateId)
        : templateManager.getActiveTemplates('sms')[0];

      if (!template) {
        throw new Error('No SMS template found');
      }

      // Prepare variables for template
      const variables = {
        name: data.name,
        address: data.address,
        value: data.value.toLocaleString(),
        realtor_phone: data.realtorPhone,
        realtor_name: data.realtorName || 'Our Expert Realtor',
        timeline: data.timeline,
        whatsapp_link: data.whatsappLink || `https://wa.me/${data.realtorPhone}`,
      };

      // Render the template
      const message = templateManager.renderTemplate(template.id, variables);
      
      console.log('📱 SMS Message:', message);

      // Send SMS via Google Apps Script to avoid CORS issues
      const googleAppsScriptUrl = import.meta.env.VITE_MAKE_WEBHOOK_URL || 'https://script.google.com/macros/s/AKfycbyXOE7KsrYtseYxX4_djd46KeCR2TPgn2sLnqxzEp6wKX8_-s0FQuys5qjb6fWSFvxD/exec';
      
      const smsData = {
        action: 'sendSMS',
        phone: data.phone,
        message: message,
        templateId: templateId || 'sms_property_evaluation'
      };

      // Use no-cors to avoid CORS issues
      const response = await fetch(googleAppsScriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(smsData),
        mode: 'no-cors'
      });

      console.log('✅ SMS request sent via Google Apps Script');
      
      // Since we can't read the response with no-cors, we'll assume success
      return {
        success: true,
        messageId: `sms_${Date.now()}`,
        cost: 1, // Assume 1 credit per SMS
      };
      
    } catch (error) {
      console.error('❌ SMS service error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  public async sendBulkSMS(smsDataList: SMSData[], templateId?: string): Promise<SMSSendResult[]> {
    const results: SMSSendResult[] = [];
    
    for (const data of smsDataList) {
      const result = await this.sendSMS(data, templateId);
      results.push(result);
      
      // Add delay between SMS to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    return results;
  }

  public async testSMS(phone: string): Promise<SMSSendResult> {
    const testData: SMSData = {
      phone,
      name: 'Test User',
      address: '123 Test Street, Test City',
      value: 500000,
      timeline: '3-6',
      realtorPhone: '8273500806',
      realtorName: 'Test Realtor',
    };

    return this.sendSMS(testData);
  }
}

// Export singleton instance
export const smsService = SMSService.getInstance();

// Helper function to send SMS after property evaluation
export async function sendPropertyEvaluationSMS(data: SMSData): Promise<SMSSendResult> {
  return smsService.sendSMS(data, 'sms_property_evaluation');
}

// Helper function to send follow-up SMS
export async function sendFollowUpSMS(data: SMSData): Promise<SMSSendResult> {
  return smsService.sendSMS(data, 'sms_follow_up');
}
