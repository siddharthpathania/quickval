# 🔒 QuickVal Security Guide

## ⚠️ CRITICAL: Exposed Telegram Bot Token

**IMMEDIATE ACTION REQUIRED:** Your Telegram Bot Token was exposed in the public repository. Follow these steps immediately:

### 🚨 Step 1: Revoke Exposed Token

1. **Go to [@BotFather](https://t.me/BotFather) on Telegram**
2. **Send `/revoke` command**
3. **Select your bot from the list**
4. **Confirm token revocation**
5. **Generate a new token with `/newtoken`**

### 🔧 Step 2: Update Environment Variables

1. **Copy the environment template:**
   ```bash
   cp env.example .env.local
   cp telegram-bot/env.example telegram-bot/.env
   ```

2. **Fill in your actual values in `.env.local`:**
   ```env
   VITE_GOOGLE_PLACES_API_KEY=your_actual_key_here
   VITE_RENTCAST_API_KEY=your_actual_key_here
   VITE_MAKE_WEBHOOK_URL=your_actual_webhook_url_here
   VITE_WHATSAPP_NUMBER=your_whatsapp_number_here
   ```

3. **Fill in your actual values in `telegram-bot/.env`:**
   ```env
   TELEGRAM_BOT_TOKEN=your_new_telegram_bot_token_here
   TELEGRAM_CHAT_ID=your_telegram_chat_id_here
   GOOGLE_APPS_SCRIPT_URL=your_google_apps_script_url_here
   ```

### 🛡️ Step 3: Security Best Practices

#### Environment Variables
- ✅ **DO:** Use environment variables for all sensitive data
- ❌ **DON'T:** Hardcode tokens, keys, or secrets in code
- ✅ **DO:** Use `.env.example` files as templates
- ❌ **DON'T:** Commit `.env` files to version control

#### API Keys & Tokens
- ✅ **DO:** Rotate tokens regularly
- ✅ **DO:** Use different tokens for different environments
- ❌ **DON'T:** Share tokens in chat, email, or documentation
- ✅ **DO:** Monitor token usage for suspicious activity

#### Google Apps Script
- ✅ **DO:** Use placeholder tokens in script files
- ✅ **DO:** Set actual tokens in Google Apps Script environment
- ❌ **DON'T:** Include real tokens in script code

### 🔍 Step 4: Verify Security

1. **Check for exposed secrets:**
   ```bash
   # Search for potential hardcoded tokens
   grep -r "token\|key\|secret" --include="*.js" --include="*.ts" --include="*.json" .
   ```

2. **Verify .gitignore is working:**
   ```bash
   git status
   # Should not show any .env files
   ```

3. **Test with new tokens:**
   - Test Telegram bot functionality
   - Test Google Sheets integration
   - Test SMS notifications

### 📋 Step 5: Deployment Security

#### For Vercel/Netlify:
1. **Set environment variables in dashboard**
2. **Never commit `.env` files**
3. **Use different tokens for production**

#### For Google Apps Script:
1. **Set tokens in Script Properties**
2. **Use `PropertiesService.getScriptProperties()`**
3. **Never hardcode in script files**

### 🚨 Emergency Response

If you suspect a token has been compromised:

1. **Immediately revoke the token**
2. **Generate a new token**
3. **Update all systems using the old token**
4. **Monitor for suspicious activity**
5. **Review access logs if available**

### 📞 Support

If you need help with security setup:
- Check the [Environment Variables Guide](./DEPLOYMENT.md#environment-variables)
- Review the [Google Apps Script Setup](./GoogleAppsScript/README.md)
- Contact the development team

---

**Remember:** Security is an ongoing process. Regularly review and update your security practices!
