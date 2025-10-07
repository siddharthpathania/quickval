const TelegramBot = require('node-telegram-bot-api');
const { GoogleSpreadsheet } = require('google-spreadsheet');
const { JWT } = require('google-auth-library');

// Bot configuration - Use environment variables for security
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_TELEGRAM_BOT_TOKEN_HERE';
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || 'YOUR_CHAT_ID_HERE';
const SHEET_ID = process.env.GOOGLE_SHEET_ID || '1kYUTbP8FFnOcKPiGti69h7nwiXBdC96lBzNtb-KifuY';

// Google Sheets service account credentials - Use environment variables
const SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || 'your-service-account@your-project.iam.gserviceaccount.com';
const SERVICE_ACCOUNT_PRIVATE_KEY = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || '-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----';

// Initialize Telegram bot
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

// Initialize Google Sheets
const serviceAccountAuth = new JWT({
  email: SERVICE_ACCOUNT_EMAIL,
  key: SERVICE_ACCOUNT_PRIVATE_KEY,
  scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

const doc = new GoogleSpreadsheet(SHEET_ID, serviceAccountAuth);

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
    
    await doc.loadInfo();
    const sheet = doc.sheetsByTitle['PropertyLeads'];
    const rows = await sheet.getRows();
    
    if (rows.length === 0) {
      bot.sendMessage(chatId, '📭 No leads found in the sheet.');
      return;
    }
    
    // Send leads in batches (Telegram has message length limits)
    const batchSize = 5;
    for (let i = 0; i < rows.length; i += batchSize) {
      const batch = rows.slice(i, i + batchSize);
      const message = formatLeadsMessage(batch, i + 1, rows.length);
      
      bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
      
      // Add delay between batches to avoid rate limiting
      if (i + batchSize < rows.length) {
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
    
    await doc.loadInfo();
    const sheet = doc.sheetsByTitle['PropertyLeads'];
    const rows = await sheet.getRows();
    
    if (rows.length === 0) {
      bot.sendMessage(chatId, '📭 No leads found in the sheet.');
      return;
    }
    
    // Get the 5 most recent leads (assuming they're in chronological order)
    const latestLeads = rows.slice(-5).reverse();
    const message = formatLeadsMessage(latestLeads, 1, latestLeads.length, 'Latest 5 Leads');
    
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
    
  } catch (error) {
    console.error('Error fetching latest leads:', error);
    bot.sendMessage(chatId, '❌ Error fetching latest leads. Please check the bot configuration.');
  }
});

bot.onText(/\/search (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const searchTerm = match[1].toLowerCase();
  
  try {
    await bot.sendMessage(chatId, `🔍 Searching for leads containing "${searchTerm}"...`);
    
    await doc.loadInfo();
    const sheet = doc.sheetsByTitle['PropertyLeads'];
    const rows = await sheet.getRows();
    
    // Filter rows that contain the search term in name or address
    const filteredRows = rows.filter(row => {
      const name = (row.get('Name') || '').toLowerCase();
      const address = (row.get('Property Address') || '').toLowerCase();
      return name.includes(searchTerm) || address.includes(searchTerm);
    });
    
    if (filteredRows.length === 0) {
      bot.sendMessage(chatId, `📭 No leads found containing "${searchTerm}".`);
      return;
    }
    
    const message = formatLeadsMessage(filteredRows, 1, filteredRows.length, `Search Results for "${searchTerm}"`);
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
    
    await doc.loadInfo();
    const sheet = doc.sheetsByTitle['PropertyLeads'];
    const rows = await sheet.getRows();
    
    if (rows.length === 0) {
      bot.sendMessage(chatId, '📭 No leads found in the sheet.');
      return;
    }
    
    // Calculate statistics
    const totalLeads = rows.length;
    const whatsappOptIns = rows.filter(row => row.get('WhatsApp Opt-in') === 'Yes').length;
    const propertyTypes = {};
    const cities = {};
    let totalValue = 0;
    
    rows.forEach(row => {
      const propertyType = row.get('Property Type') || 'Unknown';
      const city = extractCityFromAddress(row.get('Property Address') || '');
      const value = parseFloat(row.get('Estimated Value') || '0');
      
      propertyTypes[propertyType] = (propertyTypes[propertyType] || 0) + 1;
      cities[city] = (cities[city] || 0) + 1;
      totalValue += value;
    });
    
    const avgValue = totalValue / totalLeads;
    const topPropertyType = Object.keys(propertyTypes).reduce((a, b) => propertyTypes[a] > propertyTypes[b] ? a : b);
    const topCity = Object.keys(cities).reduce((a, b) => cities[a] > cities[b] ? a : b);
    
    const statsMessage = `
📊 *Lead Statistics*

📈 *Overview:*
• Total Leads: ${totalLeads}
• WhatsApp Opt-ins: ${whatsappOptIns} (${Math.round(whatsappOptIns/totalLeads*100)}%)
• Average Property Value: $${Math.round(avgValue).toLocaleString()} CAD

🏠 *Property Types:*
• Most Popular: ${topPropertyType} (${propertyTypes[topPropertyType]} leads)

🏙️ *Top Cities:*
• Most Active: ${topCity} (${cities[topCity]} leads)

💰 *Total Portfolio Value:*
$${Math.round(totalValue).toLocaleString()} CAD
    `;
    
    bot.sendMessage(chatId, statsMessage, { parse_mode: 'Markdown' });
    
  } catch (error) {
    console.error('Error calculating stats:', error);
    bot.sendMessage(chatId, '❌ Error calculating statistics. Please check the bot configuration.');
  }
});

// Helper function to format leads message
function formatLeadsMessage(rows, startIndex, totalCount, title = 'Property Leads') {
  let message = `🏠 *${title}*\n\n`;
  
  rows.forEach((row, index) => {
    const leadNumber = startIndex + index - 1;
    const name = row.get('Name') || 'Unknown';
    const phone = row.get('Phone') || 'Unknown';
    const address = row.get('Property Address') || 'Unknown';
    const value = row.get('Estimated Value') || '0';
    const timeline = row.get('Timeline') || 'Unknown';
    const whatsapp = row.get('WhatsApp Opt-in') || 'No';
    const timestamp = row.get('Timestamp') || 'Unknown';
    
    message += `📋 *Lead #${leadNumber + 1}*\n`;
    message += `👤 Name: ${name}\n`;
    message += `📞 Phone: ${phone}\n`;
    message += `🏠 Address: ${address}\n`;
    message += `💰 Value: $${parseInt(value).toLocaleString()} CAD\n`;
    message += `⏰ Timeline: ${timeline} months\n`;
    message += `📱 WhatsApp: ${whatsapp}\n`;
    message += `📅 Date: ${new Date(timestamp).toLocaleDateString()}\n\n`;
  });
  
  message += `📊 Showing ${rows.length} of ${totalCount} total leads`;
  
  return message;
}

// Helper function to extract city from address
function extractCityFromAddress(address) {
  if (!address) return 'Unknown';
  
  // Common Canadian cities to look for
  const cities = ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa', 'Edmonton', 'Mississauga', 'Winnipeg', 'Quebec City', 'Hamilton', 'Brampton', 'Surrey', 'Laval', 'Halifax', 'London', 'Markham', 'Vaughan', 'Burnaby', 'Richmond', 'Oakville', 'Burlington'];
  
  for (const city of cities) {
    if (address.toLowerCase().includes(city.toLowerCase())) {
      return city;
    }
  }
  
  return 'Other';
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
console.log('📊 Connected to Google Sheets:', SHEET_ID);
console.log('💬 Monitoring chat:', CHAT_ID);

// Test connection
bot.getMe().then((botInfo) => {
  console.log(`✅ Bot @${botInfo.username} is ready!`);
}).catch((error) => {
  console.error('❌ Bot connection failed:', error);
});
