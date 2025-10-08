# 🔧 Environment Variables Setup Guide

## 🚨 **URGENT: Fix These Issues**

Based on your error messages, here are the immediate fixes needed:

### **Issue 1: Google Apps Script URL Placeholder**
Your environment variable still has `YOUR_SCRIPT_ID` instead of the actual script ID.

### **Issue 2: RentCast API 405 Error**
Fixed - changed from POST to GET method.

### **Issue 3: CORS Policy Error**
Need to deploy the correct Google Apps Script.

---

## 🚀 **Step-by-Step Fix**

### **Step 1: Deploy Google Apps Script**

1. **Go to [Google Apps Script](https://script.google.com)**
2. **Create a new project**
3. **Replace the default code with the content from `GoogleAppsScript/Simple-Working.gs`**
4. **Save the project**
5. **Click "Deploy" → "New Deployment"**
6. **Choose "Web app" as the type**
7. **Set these options:**
   - Execute as: Me
   - Who has access: Anyone
8. **Click "Deploy"**
9. **Copy the web app URL** (it will look like: `https://script.google.com/macros/s/AKfycby.../exec`)

### **Step 2: Update Vercel Environment Variables**

1. **Go to your Vercel Dashboard**
2. **Select your QuickVal project**
3. **Go to Settings → Environment Variables**
4. **Update these variables:**

```env
VITE_GOOGLE_PLACES_API_KEY=AIzaSyB_hKuZU-OxluSt6OC4OFuZ0H1Xvet_qak
VITE_RENTCAST_API_KEY=c093a57d4df247cf828aaabbcc0fbc1d
VITE_MAKE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ACTUAL_SCRIPT_ID/exec
VITE_WHATSAPP_NUMBER=8273500806
```

**⚠️ IMPORTANT:** Replace `YOUR_ACTUAL_SCRIPT_ID` with the actual script ID from your deployed Google Apps Script.

### **Step 3: Test the Integration**

1. **Redeploy your Vercel app** (it will automatically redeploy when you update environment variables)
2. **Test the form submission**
3. **Check browser console for errors**
4. **Check Google Sheets for new data**

---

## 🔍 **Testing Your Google Apps Script**

### **Test 1: Direct URL Test**
Visit your Google Apps Script URL in a browser. You should see:
```json
{
  "status": "success",
  "message": "QuickVal Google Apps Script is running!",
  "timestamp": "2024-01-15T...",
  "data": {
    "version": "simple-working",
    "environment": "production"
  }
}
```

### **Test 2: POST Request Test**
Use curl or Postman to test:
```bash
curl -X POST "YOUR_GOOGLE_APPS_SCRIPT_URL" \
  -H "Content-Type: application/json" \
  -d '{"Name":"Test User","Phone":"1234567890","Property Address":"123 Test St"}'
```

Expected response:
```json
{
  "status": "success",
  "message": "Lead captured successfully!",
  "timestamp": "2024-01-15T...",
  "data": {
    "leadId": "LEAD-...",
    "timestamp": "2024-01-15T..."
  }
}
```

---

## 🛠️ **Troubleshooting**

### **If you still get CORS errors:**
1. Make sure your Google Apps Script is deployed as "Anyone" can access
2. Check that the CORS headers are set in the script
3. Try redeploying the Google Apps Script

### **If you get 404 errors:**
1. Check that the Google Apps Script URL is correct
2. Make sure the script is deployed (not just saved)
3. Verify the environment variable is set correctly in Vercel

### **If you get 500 errors:**
1. Check Google Apps Script logs (Script → Executions)
2. Make sure the Google Sheet ID is correct
3. Verify you have permission to access the Google Sheet

---

## 📋 **Quick Checklist**

- [ ] Google Apps Script deployed with "Anyone" access
- [ ] Google Apps Script URL copied correctly
- [ ] Vercel environment variables updated with correct URL
- [ ] Vercel app redeployed
- [ ] Form submission tested
- [ ] Google Sheets integration verified
- [ ] No CORS errors in browser console

---

## 🆘 **If Still Having Issues**

1. **Check browser console** for specific error messages
2. **Check Vercel function logs** in the dashboard
3. **Check Google Apps Script logs** in the script editor
4. **Test each component individually** (form → Google Apps Script → Google Sheets)

The key is to make sure your Google Apps Script URL is correct and the script is properly deployed with CORS headers!
