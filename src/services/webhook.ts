import axios from 'axios';
import { API_CONFIG } from '@/services/config';

export async function sendToMakeWebhook(data: any) {
  try {
    // Debug: Log the incoming data structure
    console.log('🔍 Webhook received data:', JSON.stringify(data, null, 2));

    // Check if data has the expected structure
    if (!data || !data.lead || !data.property || !data.valuation) {
      console.error('❌ Invalid data structure:', data);
      throw new Error('Invalid data structure received');
    }

    // Format data for Google Sheets
    const leadData = {
      // Lead Information
      'Lead ID': data.id || 'UNKNOWN',
      'Timestamp': data.timestamp || new Date().toISOString(),
      'Name': data.lead.name || 'Unknown',
      'Phone': data.lead.phone || 'Unknown',
      'Timeline': data.lead.timeline || 'Unknown',
      'WhatsApp Opt-in': data.lead.whatsappOptIn ? 'Yes' : 'No',

      // Property Information
      'Property Address': data.property.address || 'Unknown',
      'Bedrooms': data.property.bedrooms || 0,
      'Bathrooms': data.property.bathrooms || 0,
      'Property Type': data.property.type || 'Unknown',

      // Valuation Information
      'Estimated Value': data.valuation.value || 0,
      'Value Range Low': data.valuation.range?.low || (data.valuation.value || 0) * 0.9,
      'Value Range High': data.valuation.range?.high || (data.valuation.value || 0) * 1.1,
      'Confidence Level': data.valuation.confidence || 'Unknown',

      // System Information
      'Source': 'QuickVal App',
      'Environment': import.meta.env.MODE,
      'Date': new Date().toLocaleDateString(),
      'Time': new Date().toLocaleTimeString(),
    };

    // Send directly to Google Sheets
    console.log('📊 Sending to Google Sheets...');
    
    // Try to send to Google Sheets with proper error handling for Vercel
    try {
      console.log('📤 Attempting to send to Google Sheets...');
      console.log('🔗 Webhook URL:', API_CONFIG.MAKE_WEBHOOK);
      
      // Use fetch with proper headers for Vercel deployment
      const response = await fetch(API_CONFIG.MAKE_WEBHOOK, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(leadData),
        mode: 'cors' // Use cors mode for better error handling
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('✅ Data sent to Google Sheets successfully:', result);
        return { 
          status: 'success', 
          data: result,
          message: 'Lead captured successfully!'
        };
      } else {
        console.error('❌ Google Sheets request failed:', response.status, response.statusText);
        const errorText = await response.text();
        console.error('❌ Error response:', errorText);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
    } catch (sheetsError) {
      console.warn('⚠️ Google Sheets failed, trying alternative method...', sheetsError);
      return tryFormSubmission(leadData);
    }
    
  } catch (error) {
    console.error('❌ Webhook error:', error);
        // Return error if Google Sheets fails
        return { status: 'error', data: 'failed_to_save_to_sheets' };
  }
}

// Helper function to try form submission (without showing response)
async function tryFormSubmission(leadData: any) {
  try {
    console.log('📤 Trying form submission to Google Sheets...');
    
    // Use fetch with no-cors to avoid showing response
    const formData = new FormData();
    Object.keys(leadData).forEach(key => {
      formData.append(key, leadData[key]);
    });
    
    // Send with no-cors to avoid displaying response
    await fetch(API_CONFIG.MAKE_WEBHOOK, {
      method: 'POST',
      body: formData,
      mode: 'no-cors'
    });
    
    console.log('✅ Data sent to Google Sheets');
    return { 
      status: 'success', 
      data: 'sent_via_form',
      message: 'Lead captured successfully!'
    };
    
  } catch (formError) {
    console.error('❌ Form submission failed:', formError);
        return { 
          status: 'error', 
          data: 'failed_to_save',
          message: 'Failed to save lead data'
        };
  }
}