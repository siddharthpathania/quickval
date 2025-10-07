const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// Bot configuration - Use environment variables for security
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_TELEGRAM_BOT_TOKEN_HERE';
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || 'YOUR_CHAT_ID_HERE';
const GOOGLE_APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbyXOE7KsrYtseYxX4_djd46KeCR2TPgn2sLnqxzEp6wKX8_-s0FQuys5qjb6fWSFvxD/exec';

// Initialize Telegram bot
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

// Bot commands
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const welcomeMessage = `
🏠 *QuickVal LeadIncoming Bot* 🏠

Welcome! I can help you fetch and display property leads from your Google Sheets.

Available commands:
/leads - Get all recent leads
/latest - Get the 5 most recent leads
/search <name> - Search for leads by name
/stats - Get lead statistics
/help - Show this help message

Let's get started! 🚀
  `;
  
  bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'Markdown' });
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const helpMessage = `
📋 *Available Commands:*

/leads - Get all recent leads
/latest - Get the 5 most recent leads  
/search <name> - Search for leads by name
/stats - Get lead statistics
/help - Show this help message

💡 *Tips:*
• Use /latest for quick overview
• Use /search John to find specific leads
• Use /stats to see lead metrics
  `;
  
  bot.sendMessage(chatId, helpMessage, { parse_mode: 'Markdown' });
});

bot.onText(/\/leads/, async (msg) => {
  const chatId = msg.chat.id;
  
  try {
    await bot.sendMessage(chatId, '📊 Fetching all leads from Google Sheets...');
    
    // Fetch data from Google Apps Script
    const response = await axios.get(`${GOOGLE_APPS_SCRIPT_URL}?action=getAllLeads`);
    const leads = response.data.leads || [];
    
    if (leads.length === 0) {
      bot.sendMessage(chatId, '📭 No leads found in the sheet.');
      return;
    }
    
    // Send leads in batches (Telegram has message length limits)
    const batchSize = 3;
    for (let i = 0; i < leads.length; i += batchSize) {
      const batch = leads.slice(i, i + batchSize);
      const message = formatLeadsMessage(batch, i + 1, leads.length);
      
      bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
      
      // Add delay between batches to avoid rate limiting
      if (i + batchSize < leads.length) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
    
  } catch (error) {
    console.error('Error fetching leads:', error);
    bot.sendMessage(chatId, '❌ Error fetching leads. Please check the bot configuration.');
  }
});

bot.onText(/\/latest/, async (msg) => {
  const chatId = msg.chat.id;
  
  try {
    await bot.sendMessage(chatId, '🔄 Fetching latest 5 leads...');
    
    // Fetch data from Google Apps Script
    const response = await axios.get(`${GOOGLE_APPS_SCRIPT_URL}?action=getLatestLeads&limit=5`);
    const leads = response.data.leads || [];
    
    if (leads.length === 0) {
      bot.sendMessage(chatId, '📭 No leads found in the sheet.');
      return;
    }
    
    const message = formatLeadsMessage(leads, 1, leads.length, 'Latest 5 Leads');
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
    
  } catch (error) {
    console.error('Error fetching latest leads:', error);
    bot.sendMessage(chatId, '❌ Error fetching latest leads. Please check the bot configuration.');
  }
});

bot.onText(/\/search (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const searchTerm = match[1];
  
  try {
    await bot.sendMessage(chatId, `🔍 Searching for leads containing "${searchTerm}"...`);
    
    // Fetch data from Google Apps Script
    const response = await axios.get(`${GOOGLE_APPS_SCRIPT_URL}?action=searchLeads&term=${encodeURIComponent(searchTerm)}`);
    const leads = response.data.leads || [];
    
    if (leads.length === 0) {
      bot.sendMessage(chatId, `📭 No leads found containing "${searchTerm}".`);
      return;
    }
    
    const message = formatLeadsMessage(leads, 1, leads.length, `Search Results for "${searchTerm}"`);
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
    
  } catch (error) {
    console.error('Error searching leads:', error);
    bot.sendMessage(chatId, '❌ Error searching leads. Please check the bot configuration.');
  }
});

bot.onText(/\/stats/, async (msg) => {
  const chatId = msg.chat.id;
  
  try {
    await bot.sendMessage(chatId, '📈 Calculating lead statistics...');
    
    // Fetch data from Google Apps Script
    const response = await axios.get(`${GOOGLE_APPS_SCRIPT_URL}?action=getStats`);
    const stats = response.data.stats || {};
    
    const statsMessage = `
📊 *Lead Statistics*

📈 *Overview:*
• Total Leads: ${stats.totalLeads || 0}
• WhatsApp Opt\\-ins: ${stats.whatsappOptIns || 0} \\(${stats.whatsappOptInRate || 0}%\\)
• Average Property Value: $${(stats.averageValue || 0).toLocaleString()} CAD

🏠 *Property Types:*
• Most Popular: ${escapeMarkdown(stats.topPropertyType || 'N/A')} \\(${stats.topPropertyTypeCount || 0} leads\\)

🏙️ *Top Cities:*
• Most Active: ${escapeMarkdown(stats.topCity || 'N/A')} \\(${stats.topCityCount || 0} leads\\)

💰 *Total Portfolio Value:*
$${(stats.totalValue || 0).toLocaleString()} CAD
    `;
    
    bot.sendMessage(chatId, statsMessage, { parse_mode: 'Markdown' });
    
  } catch (error) {
    console.error('Error calculating stats:', error);
    bot.sendMessage(chatId, '❌ Error calculating statistics. Please check the bot configuration.');
  }
});

// Helper function to escape Markdown special characters
function escapeMarkdown(text) {
  if (!text) return 'N/A';
  return String(text)
    .replace(/\*/g, '\\*')
    .replace(/_/g, '\\_')
    .replace(/\[/g, '\\[')
    .replace(/\]/g, '\\]')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/~/g, '\\~')
    .replace(/`/g, '\\`')
    .replace(/>/g, '\\>')
    .replace(/#/g, '\\#')
    .replace(/\+/g, '\\+')
    .replace(/-/g, '\\-')
    .replace(/=/g, '\\=')
    .replace(/\|/g, '\\|')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/\./g, '\\.')
    .replace(/!/g, '\\!');
}

// Helper function to format leads message
function formatLeadsMessage(leads, startIndex, totalCount, title = 'Property Leads') {
  let message = `🏠 *${escapeMarkdown(title)}*\n\n`;
  
  leads.forEach((lead, index) => {
    const leadNumber = startIndex + index - 1;
    const name = escapeMarkdown(lead.Name || lead['Lead Name'] || 'Unknown');
    const phone = escapeMarkdown(lead.Phone || lead['Phone Number'] || 'Unknown');
    const address = escapeMarkdown(lead['Property Address'] || lead.Address || 'Unknown');
    const value = lead['Estimated Value'] || lead.Value || '0';
    const timeline = escapeMarkdown(lead.Timeline || 'Unknown');
    const whatsapp = escapeMarkdown(lead['WhatsApp Opt-in'] || 'No');
    const timestamp = lead.Timestamp || lead.Date || 'Unknown';
    
    // Format date safely
    let formattedDate = 'Unknown';
    try {
      if (timestamp && timestamp !== 'Unknown') {
        formattedDate = new Date(timestamp).toLocaleDateString();
      }
    } catch (e) {
      formattedDate = 'Unknown';
    }
    
    message += `📋 *Lead #${leadNumber + 1}*\n`;
    message += `👤 Name: ${name}\n`;
    message += `📞 Phone: ${phone}\n`;
    message += `🏠 Address: ${address}\n`;
    message += `💰 Value: $${parseInt(value).toLocaleString()} CAD\n`;
    message += `⏰ Timeline: ${timeline} months\n`;
    message += `📱 WhatsApp: ${whatsapp}\n`;
    message += `📅 Date: ${formattedDate}\n\n`;
  });
  
  message += `📊 Showing ${leads.length} of ${totalCount} total leads`;
  
  return message;
}

// Error handling
bot.on('polling_error', (error) => {
  console.error('Polling error:', error);
});

bot.on('error', (error) => {
  console.error('Bot error:', error);
});

// Start the bot
console.log('🤖 QuickVal LeadIncoming Bot is running...');
console.log('📊 Connected to Google Apps Script:', GOOGLE_APPS_SCRIPT_URL);
console.log('💬 Monitoring chat:', CHAT_ID);

// Test connection
bot.getMe().then((botInfo) => {
  console.log(`✅ Bot @${botInfo.username} is ready!`);
}).catch((error) => {
  console.error('❌ Bot connection failed:', error);
});
