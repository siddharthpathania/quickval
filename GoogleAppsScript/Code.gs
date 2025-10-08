/**
 * LeadCapture - Google Apps Script for Property Lead Management
 * 
 * Modern JavaScript implementation with ES6+ syntax
 * Handles incoming lead data from QuickVal app
 * 
 * Features:
 * - JSON parsing from POST request
 * - Google Sheets integration
 * - Telegram Bot notifications
 * - SMS via Textbelt
 * - Comprehensive error handling
 * 
 * Author: QuickVal Team
 * Version: 2.0
 * Last Updated: 2024-01-15
 */

// Configuration - Replace with your actual tokens
const CONFIG = {
  // Telegram Bot Configuration
  TELEGRAM_BOT_TOKEN: 'YOUR_TELEGRAM_BOT_TOKEN_HERE', // Get from @BotFather
  CHAT_ID: 'YOUR_TELEGRAM_CHAT_ID_HERE', // Your Telegram chat ID
  
  // SMS Configuration
  TEXTBELT_KEY: 'YOUR_TEXTBELT_KEY_HERE', // Get from textbelt.com
  
  // Google Sheets Configuration
  SHEET_ID: 'YOUR_SHEET_ID_HERE', // Your Google Sheets ID
  SHEET_NAME: 'PropertyLeads'
};

/**
 * Main POST handler for incoming lead data
 * @param {Object} e - Event object containing POST data
 * @return {Object} JSON response with CORS headers
 */
function doPost(e) {
  try {
    let leadData;
    
    // Handle different content types
    if (e.postData && e.postData.contents) {
      try {
        // Try to parse as JSON first
        leadData = JSON.parse(e.postData.contents);
      } catch (jsonError) {
        // If JSON parsing fails, try to parse as form data
        console.log('JSON parsing failed, trying form data parsing...');
        leadData = parseFormData(e.postData.contents);
      }
    } else if (e.parameter) {
      // Handle form data from URLSearchParams
      leadData = e.parameter;
    } else {
      throw new Error('No data received');
    }
    
    // Log incoming data for debugging
    console.log('Received lead data:', JSON.stringify(leadData, null, 2));
    
    // Validate required fields
    if (!validateLeadData(leadData)) {
      return createJsonResponseWithCORS('error', 'Missing required fields', 400);
    }
    
    // Process the lead data
    const result = processLead(leadData);
    
    if (result.success) {
      // Send notifications asynchronously
      sendNotificationsAsync(leadData);
      
      return createJsonResponseWithCORS('ok', 'Lead captured successfully', 200);
    } else {
      return createJsonResponseWithCORS('error', result.message, 500);
    }
    
  } catch (error) {
    console.error('Error processing lead:', error);
    return createJsonResponseWithCORS('error', 'Internal server error: ' + error.message, 500);
  }
}

/**
 * GET handler for testing the endpoint
 * @param {Object} e - Event object
 * @return {Object} JSON response with CORS headers
 */
function doGet(e) {
  return createJsonResponseWithCORS('ok', 'LeadCapture endpoint is running', 200);
}

/**
 * OPTIONS handler for CORS preflight requests
 * @param {Object} e - Event object
 * @return {Object} Response with CORS headers
 */
function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

/**
 * Parses form data from URLSearchParams format
 * @param {string} formData - Form data string
 * @return {Object} Parsed data object
 */
function parseFormData(formData) {
  const data = {};
  const pairs = formData.split('&');
  
  for (const pair of pairs) {
    const [key, value] = pair.split('=');
    if (key && value !== undefined) {
      data[decodeURIComponent(key)] = decodeURIComponent(value);
    }
  }
  
  return data;
}

/**
 * Validates incoming lead data
 * @param {Object} data - Lead data object
 * @return {boolean} True if valid, false otherwise
 */
const validateLeadData = (data) => {
  const requiredFields = ['Name', 'Phone', 'Property Address'];
  
  return requiredFields.every(field => {
    if (!data[field] || data[field].trim() === '') {
      console.error(`Missing required field: ${field}`);
      return false;
    }
    return true;
  });
};

/**
 * Processes the lead data and stores it in Google Sheets
 * @param {Object} leadData - Lead data object
 * @return {Object} Result object with success status
 */
const processLead = (leadData) => {
  try {
    // Open the spreadsheet by ID and get the sheet
    const spreadsheet = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
    
    if (!sheet) {
      throw new Error(`Sheet '${CONFIG.SHEET_NAME}' not found`);
    }
    
    // Prepare the row data with all required columns
    const rowData = [
      new Date().toISOString(), // Timestamp
      leadData['Name'] || '',
      leadData['Phone'] || '',
      leadData['Email'] || '',
      leadData['Property Address'] || '',
      leadData['Property Type'] || '',
      leadData['Estimated Value'] || '',
      leadData['WhatsApp Opt-in'] || 'No',
      leadData['Timeline'] || '',
      leadData['Lead ID'] || '',
      leadData['Source'] || 'QuickVal App',
      leadData['Value Range Low'] || '',
      leadData['Value Range High'] || '',
      leadData['Confidence Level'] || ''
    ];
    
    // Append the data to the sheet
    sheet.appendRow(rowData);
    
    console.log('Lead data saved to Google Sheets successfully');
    
    return { success: true };
    
  } catch (error) {
    console.error('Error saving to Google Sheets:', error);
    return { success: false, message: error.message };
  }
};

/**
 * Sends notifications via Telegram and SMS asynchronously
 * @param {Object} leadData - Lead data object
 */
const sendNotificationsAsync = (leadData) => {
  try {
    // Send Telegram notification
    sendTelegramNotification(leadData);
    
    // Send SMS notification
    sendSMSNotification(leadData);
    
  } catch (error) {
    console.error('Error sending notifications:', error);
  }
};

/**
 * Sends a Telegram notification with lead details
 * @param {Object} leadData - Lead data object
 */
const sendTelegramNotification = (leadData) => {
  try {
    if (!CONFIG.TELEGRAM_BOT_TOKEN || !CONFIG.CHAT_ID) {
      console.log('Telegram configuration missing, skipping notification');
      return;
    }
    
    const message = formatTelegramMessage(leadData);
    const url = `https://api.telegram.org/bot${CONFIG.TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const payload = {
      chat_id: CONFIG.CHAT_ID,
      text: message,
      parse_mode: 'HTML'
    };
    
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      payload: JSON.stringify(payload)
    };
    
    const response = UrlFetchApp.fetch(url, options);
    const responseData = JSON.parse(response.getContentText());
    
    // Log response to Script Logger
    console.log('Telegram API Response:', JSON.stringify(responseData, null, 2));
    
    if (responseData.ok) {
      console.log('Telegram notification sent successfully');
    } else {
      console.error('Telegram API error:', responseData);
    }
    
  } catch (error) {
    console.error('Error sending Telegram notification:', error);
  }
};

/**
 * Sends an SMS notification using Textbelt
 * @param {Object} leadData - Lead data object
 */
const sendSMSNotification = (leadData) => {
  try {
    if (!CONFIG.TEXTBELT_KEY) {
      console.log('Textbelt configuration missing, skipping SMS');
      return;
    }
    
    const message = formatSMSMessage(leadData);
    const url = 'http://textbelt.com/text';
    
    const payload = {
      phone: CONFIG.CHAT_ID, // Use your phone number here
      message: message,
      key: CONFIG.TEXTBELT_KEY
    };
    
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      payload: JSON.stringify(payload)
    };
    
    const response = UrlFetchApp.fetch(url, options);
    const responseData = JSON.parse(response.getContentText());
    
    // Log response to Script Logger
    console.log('Textbelt API Response:', JSON.stringify(responseData, null, 2));
    
    if (responseData.success) {
      console.log('SMS notification sent successfully');
    } else {
      console.error('SMS API error:', responseData);
    }
    
  } catch (error) {
    console.error('Error sending SMS notification:', error);
  }
};

/**
 * Formats the Telegram message with lead details
 * @param {Object} leadData - Lead data object
 * @return {string} Formatted message
 */
const formatTelegramMessage = (leadData) => {
  const value = leadData['Estimated Value'] ? 
    `$${Number(leadData['Estimated Value']).toLocaleString()}` : 'N/A';
  
  const range = leadData['Value Range Low'] && leadData['Value Range High'] ?
    `$${Number(leadData['Value Range Low']).toLocaleString()} - $${Number(leadData['Value Range High']).toLocaleString()}` : 'N/A';
  
  return `
🏠 <b>NEW PROPERTY LEAD!</b>

👤 <b>Contact Details:</b>
• Name: ${leadData['Name'] || 'N/A'}
• Phone: ${leadData['Phone'] || 'N/A'}
• Email: ${leadData['Email'] || 'N/A'}

🏡 <b>Property Details:</b>
• Address: ${leadData['Property Address'] || 'N/A'}
• Type: ${leadData['Property Type'] || 'N/A'}
• Estimated Value: ${value}
• Value Range: ${range}
• Timeline: ${leadData['Timeline'] || 'N/A'}

📱 <b>Preferences:</b>
• WhatsApp Opt-in: ${leadData['WhatsApp Opt-in'] || 'No'}

🆔 Lead ID: ${leadData['Lead ID'] || 'N/A'}
📊 Confidence: ${leadData['Confidence Level'] || 'N/A'}
⏰ Received: ${new Date().toLocaleString()}
  `.trim();
};

/**
 * Formats the SMS message with lead details
 * @param {Object} leadData - Lead data object
 * @return {string} Formatted message
 */
const formatSMSMessage = (leadData) => {
  const value = leadData['Estimated Value'] ? 
    `$${Number(leadData['Estimated Value']).toLocaleString()}` : 'N/A';
  
  return `NEW LEAD: ${leadData['Name']} - ${leadData['Property Address']} - Value: ${value} - Phone: ${leadData['Phone']} - ID: ${leadData['Lead ID'] || 'N/A'}`;
};

/**
 * Creates a standardized JSON response using ContentService
 * @param {string} status - Response status
 * @param {string} message - Response message
 * @param {number} code - HTTP status code
 * @return {Object} JSON response object
 */
const createJsonResponse = (status, message, code = 200) => {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: status,
      message: message,
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
};

/**
 * Creates a JSON response with CORS headers
 * @param {string} status - Response status
 * @param {string} message - Response message
 * @param {number} code - HTTP status code
 * @return {Object} JSON response object with CORS headers
 */
const createJsonResponseWithCORS = (status, message, code = 200) => {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: status,
      message: message,
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type');
};

/**
 * Test function to verify the setup
 * Run this function manually to test the configuration
 */
const testSetup = () => {
  console.log('Testing LeadCapture setup...');
  
  // Test data matching the expected format
  const testLead = {
    'Lead ID': 'TEST-' + Date.now(),
    'Name': 'John Doe',
    'Phone': '+1234567890',
    'Email': 'john@example.com',
    'Property Address': '123 Test Street, Test City, TC 12345',
    'Property Type': 'Single Family Home',
    'Estimated Value': '450000',
    'Value Range Low': '405000',
    'Value Range High': '495000',
    'Confidence Level': 'High',
    'WhatsApp Opt-in': 'Yes',
    'Timeline': '3-6',
    'Source': 'QuickVal App'
  };
  
  // Test the lead processing
  const result = processLead(testLead);
  console.log('Test result:', result);
  
  // Test notifications (uncomment to test actual notifications)
  // sendNotificationsAsync(testLead);
  
  console.log('Setup test completed');
};

/**
 * Setup function to create the Google Sheet with proper headers
 * Run this once to set up your sheet structure
 */
const setupSheet = () => {
  try {
    const spreadsheet = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
    
    if (!sheet) {
      sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
    }
    
    // Clear existing data
    sheet.clear();
    
    // Set up headers
    const headers = [
      'Timestamp',
      'Name', 
      'Phone',
      'Email',
      'Property Address',
      'Property Type',
      'Estimated Value',
      'WhatsApp Opt-in',
      'Timeline',
      'Lead ID',
      'Source',
      'Value Range Low',
      'Value Range High',
      'Confidence Level'
    ];
    
    // Add headers to first row
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format headers
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#4285f4');
    headerRange.setFontColor('white');
    headerRange.setFontWeight('bold');
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
    
    // Freeze header row
    sheet.setFrozenRows(1);
    
    console.log(`Sheet '${CONFIG.SHEET_NAME}' setup completed successfully`);
    
  } catch (error) {
    console.error('Error setting up sheet:', error);
  }
};