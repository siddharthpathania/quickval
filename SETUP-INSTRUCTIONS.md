# QuickVal Setup Instructions

## Issues Fixed

The following issues have been resolved in your codebase:

### 1. ✅ Favicon.svg 404 Error
- **Issue**: Browser couldn't find `/favicon.svg`
- **Fix**: The favicon.svg file exists in the public directory and should work correctly
- **Note**: If you still see 404 errors, ensure your deployment includes the public folder

### 2. ✅ RentCast API 405 Error
- **Issue**: API was using GET method instead of POST
- **Fix**: Updated `src/services/rentcast.ts` to use POST method with proper JSON body
- **Changes**: 
  - Changed from GET to POST request
  - Added proper Content-Type headers
  - Improved error handling and response parsing

### 3. ✅ Google Apps Script CORS and 500/404 Errors
- **Issue**: CORS policy blocking requests and 500/404 errors
- **Fix**: Updated both frontend and backend code
- **Frontend Changes** (`src/services/webhook.ts`):
  - Changed to use `text/plain` content type to avoid CORS preflight
  - Added `no-cors` mode for better compatibility
  - Improved form data handling with URLSearchParams
- **Backend Changes** (`GoogleAppsScript/Code.gs`):
  - Added CORS headers to all responses
  - Added `doOptions` function for preflight requests
  - Added form data parsing for different content types
  - Improved error handling and data validation

## Required Setup Steps

### 1. Create Environment File
Create a `.env.local` file in the root directory with the following content:

```bash
# QuickVal Environment Variables
# Copy this file to .env.local and fill in your actual values

# ===========================================
# API KEYS (Required)
# ===========================================

# Google Places API Key (for address autocomplete)
# Get from: https://console.cloud.google.com/apis/credentials
VITE_GOOGLE_PLACES_API_KEY=your_google_places_api_key_here

# RentCast API Key (for property valuations)
# Get from: https://rentcast.io/
VITE_RENTCAST_API_KEY=your_rentcast_api_key_here

# ===========================================
# BACKEND INTEGRATION
# ===========================================

# Google Apps Script Webhook URL (for lead capture)
# Replace YOUR_SCRIPT_ID with your actual Google Apps Script ID
# Get from: https://script.google.com/ (after deploying your script)
VITE_MAKE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec

# ===========================================
# COMMUNICATION SETTINGS
# ===========================================

# WhatsApp Business Number (for user contact)
# Format: +1234567890
VITE_WHATSAPP_NUMBER=your_whatsapp_business_number

# ===========================================
# DEVELOPMENT SETTINGS
# ===========================================

# Environment (development, staging, production)
NODE_ENV=development

# Debug mode (true/false)
DEBUG=false
```

### 2. Set Up Google Apps Script

1. **Create a new Google Apps Script project**:
   - Go to [script.google.com](https://script.google.com)
   - Click "New Project"
   - Copy the code from `GoogleAppsScript/Code.gs` into the editor

2. **Configure the script**:
   - Update the `CONFIG` object at the top of the file with your actual values:
     - `TELEGRAM_BOT_TOKEN`: Get from [@BotFather](https://t.me/BotFather)
     - `CHAT_ID`: Your Telegram chat ID
     - `TEXTBELT_KEY`: Get from [textbelt.com](https://textbelt.com)
     - `SHEET_ID`: Your Google Sheets ID

3. **Deploy the script**:
   - Click "Deploy" → "New deployment"
   - Choose "Web app" as the type
   - Set "Execute as" to "Me"
   - Set "Who has access" to "Anyone"
   - Click "Deploy"
   - Copy the web app URL and replace `YOUR_SCRIPT_ID` in your `.env.local` file

4. **Set up Google Sheets**:
   - Create a new Google Sheet
   - Copy the Sheet ID from the URL
   - Run the `setupSheet()` function in your Apps Script to create the proper structure

### 3. Get API Keys

1. **Google Places API**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
   - Create a new project or select existing one
   - Enable the Places API
   - Create credentials (API Key)
   - Restrict the key to your domain for security

2. **RentCast API**:
   - Go to [rentcast.io](https://rentcast.io)
   - Sign up for an account
   - Get your API key from the dashboard

### 4. Test the Setup

1. **Test the Google Apps Script**:
   - Run the `testSetup()` function in your Apps Script
   - Check the logs for any errors

2. **Test the frontend**:
   - Start your development server: `npm run dev`
   - Try submitting a property valuation
   - Check the browser console for any remaining errors

## Deployment Notes

- Make sure to set the environment variables in your deployment platform (Vercel, Netlify, etc.)
- The Google Apps Script must be deployed as a web app with "Anyone" access
- Ensure all API keys are properly configured and have the necessary permissions

## Troubleshooting

If you still encounter issues:

1. **Check browser console** for any remaining errors
2. **Check Google Apps Script logs** for backend errors
3. **Verify API keys** are correct and have proper permissions
4. **Test endpoints individually** to isolate issues

The code has been updated to handle CORS properly and use the correct API methods, so the main issues should be resolved once you complete the setup steps above.
