# 🚀 Vercel Deployment Guide for QuickVal

## 🔧 **Google Sheets Integration Fix**

If your Google Sheets integration isn't working on Vercel, follow these steps:

### **Step 1: Set Environment Variables in Vercel**

1. **Go to your Vercel Dashboard**
2. **Select your QuickVal project**
3. **Go to Settings → Environment Variables**
4. **Add these variables:**

```env
VITE_GOOGLE_PLACES_API_KEY=AIzaSyB_hKuZU-OxluSt6OC4OFuZ0H1Xvet_qak
VITE_RENTCAST_API_KEY=c093a57d4df247cf828aaabbcc0fbc1d
VITE_MAKE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
VITE_WHATSAPP_NUMBER=8273500806
```

### **Step 2: Update Google Apps Script**

1. **Go to [Google Apps Script](https://script.google.com)**
2. **Open your existing script or create a new one**
3. **Replace the code with the Vercel-optimized version:**
   - Copy the content from `GoogleAppsScript/Vercel-Optimized.gs`
   - Paste it into your Google Apps Script editor

### **Step 3: Configure Google Apps Script Properties**

1. **In Google Apps Script, go to Project Settings (gear icon)**
2. **Scroll down to "Script Properties"**
3. **Add these properties:**

```env
TELEGRAM_BOT_TOKEN=your_actual_telegram_bot_token
TELEGRAM_CHAT_ID=your_actual_chat_id
TEXTBELT_KEY=your_actual_textbelt_key
SHEET_ID=1kYUTbP8FFnOcKPiGti69h7nwiXBdC96lBzNtb-KifuY
```

### **Step 4: Deploy Google Apps Script**

1. **Click "Deploy" → "New Deployment"**
2. **Choose "Web app" as the type**
3. **Set these options:**
   - Execute as: Me
   - Who has access: Anyone
4. **Click "Deploy"**
5. **Copy the web app URL**
6. **Update your Vercel environment variable:**
   - `VITE_MAKE_WEBHOOK_URL` = your new web app URL

### **Step 5: Test the Integration**

1. **Redeploy your Vercel app** (it will automatically redeploy when you update environment variables)
2. **Test the form submission**
3. **Check Google Sheets for new data**
4. **Verify Telegram notifications**

## 🔍 **Troubleshooting**

### **Common Issues:**

#### **1. CORS Errors**
- **Solution:** Use the Vercel-optimized Google Apps Script
- **Check:** Ensure CORS headers are set in the script

#### **2. Environment Variables Not Working**
- **Solution:** Make sure variables start with `VITE_`
- **Check:** Redeploy after adding environment variables

#### **3. Google Sheets Not Updating**
- **Solution:** Check Google Apps Script logs
- **Check:** Verify sheet permissions

#### **4. Telegram Notifications Not Working**
- **Solution:** Verify bot token and chat ID
- **Check:** Test bot with @BotFather

### **Debug Steps:**

1. **Check Vercel Function Logs:**
   - Go to Vercel Dashboard → Functions → View Function Logs

2. **Check Google Apps Script Logs:**
   - Go to Google Apps Script → Executions

3. **Test Google Apps Script Directly:**
   - Visit your web app URL in browser
   - Should return: `{"status":"success","message":"QuickVal LeadCapture endpoint is running"}`

4. **Test with curl:**
   ```bash
   curl -X POST "YOUR_GOOGLE_APPS_SCRIPT_URL" \
     -H "Content-Type: application/json" \
     -d '{"Name":"Test User","Phone":"1234567890","Property Address":"123 Test St"}'
   ```

## 📱 **Environment Variables Reference**

### **Required for Vercel:**
```env
VITE_GOOGLE_PLACES_API_KEY=your_google_places_api_key
VITE_RENTCAST_API_KEY=your_rentcast_api_key
VITE_MAKE_WEBHOOK_URL=your_google_apps_script_url
VITE_WHATSAPP_NUMBER=your_whatsapp_number
```

### **Required for Google Apps Script Properties:**
```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
TEXTBELT_KEY=your_textbelt_key
SHEET_ID=your_google_sheet_id
```

## 🚀 **Deployment Checklist**

- [ ] Environment variables set in Vercel
- [ ] Google Apps Script updated with Vercel-optimized code
- [ ] Google Apps Script properties configured
- [ ] Google Apps Script deployed as web app
- [ ] Web app URL updated in Vercel environment variables
- [ ] Vercel app redeployed
- [ ] Form submission tested
- [ ] Google Sheets integration verified
- [ ] Telegram notifications working
- [ ] SMS notifications working (optional)

## 📞 **Support**

If you're still having issues:

1. **Check the browser console** for JavaScript errors
2. **Check Vercel function logs** for server-side errors
3. **Check Google Apps Script logs** for backend errors
4. **Test each component individually** (form → Google Apps Script → Google Sheets)

---

**Remember:** After making changes to environment variables, you need to redeploy your Vercel app for the changes to take effect!
