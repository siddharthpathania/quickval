# Engageo Landing Page - Professional Real Estate Platform

![Engageo Logo](public/favicon.svg)

A modern, professional real estate landing page built with React, TypeScript, and Vite. Get instant property valuations with advanced analytics, market insights, and seamless realtor integration.

## 🏠 Features

### Core Functionality
- **Instant Property Valuation** - Get accurate home valuations in under 60 seconds
- **Multi-Step Form** - User-friendly property information collection
- **Address Autocomplete** - Google Places API integration with Canadian focus
- **Market Analysis** - Location-based valuation with confidence scoring
- **Professional Results** - Beautiful, downloadable valuation reports

### Integrations
- **Google Sheets** - Automatic lead capture and data storage
- **Telegram Bot** - Real-time lead notifications
- **SMS Automation** - Automated follow-up messages
- **WhatsApp Integration** - Direct realtor contact links
- **Google Analytics** - Comprehensive tracking and analytics

### UI/UX
- **Modern Design** - Clean, professional interface inspired by top real estate sites
- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Smooth Animations** - Framer Motion powered transitions
- **Accessibility** - WCAG compliant with proper ARIA labels
- **Dark/Light Theme** - Adaptive design system

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Places API key
- RentCast API key (optional)
- Google Sheets access
- Telegram Bot token (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/quickval.git
   cd quickval
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your API keys:
   ```env
   VITE_GOOGLE_PLACES_API_KEY=your_google_places_key
   VITE_RENTCAST_API_KEY=your_rentcast_key
   VITE_MAKE_WEBHOOK_URL=your_google_apps_script_url
   VITE_WHATSAPP_NUMBER=your_whatsapp_number
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation
- **Lucide React** - Beautiful icons

### Backend & Integrations
- **Google Apps Script** - Serverless backend for data processing
- **Google Sheets API** - Lead storage and management
- **Telegram Bot API** - Real-time notifications
- **SMS Services** - Automated messaging
- **Google Places API** - Address autocomplete
- **RentCast API** - Property valuation data

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📁 Project Structure

```
quickval/
├── public/                 # Static assets
│   ├── favicon.svg        # QuickVal logo
│   └── robots.txt         # SEO configuration
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── ValuationForm.tsx
│   │   ├── ValuationResultsV2.tsx
│   │   └── AddressAutocomplete.tsx
│   ├── services/         # API and business logic
│   │   ├── config.ts     # Environment configuration
│   │   ├── valuation.ts  # Valuation orchestration
│   │   ├── webhook.ts    # Google Sheets integration
│   │   └── telegram.ts   # Telegram bot integration
│   ├── schemas/          # Data validation schemas
│   ├── pages/            # Page components
│   └── utils/            # Utility functions
├── GoogleAppsScript/     # Backend scripts
│   └── Code.gs          # Main Google Apps Script
├── telegram-bot/         # Telegram bot implementation
└── supabase/            # Database configuration
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Keys
VITE_GOOGLE_PLACES_API_KEY=your_google_places_api_key
VITE_RENTCAST_API_KEY=your_rentcast_api_key

# Webhook URL (Google Apps Script)
VITE_MAKE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec

# WhatsApp Integration
VITE_WHATSAPP_NUMBER=your_whatsapp_number

# Google Analytics (optional)
VITE_GA_MEASUREMENT_ID=your_ga_measurement_id
```

### Google Apps Script Setup

1. **Create a new Google Apps Script project**
2. **Copy the code from `GoogleAppsScript/Code.gs`**
3. **Deploy as a web app** with "Anyone" access
4. **Update the webhook URL** in your environment variables

### Telegram Bot Setup

1. **Create a bot** with [@BotFather](https://t.me/botfather)
2. **Get your bot token**
3. **Add the bot to your chat**
4. **Get the chat ID**
5. **Update the bot configuration** in Google Apps Script

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your GitHub repository** to Vercel
2. **Add environment variables** in Vercel dashboard
3. **Deploy automatically** on every push

### Netlify

1. **Connect your GitHub repository** to Netlify
2. **Set build command**: `npm run build`
3. **Set publish directory**: `dist`
4. **Add environment variables** in Netlify dashboard

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload the `dist` folder** to your hosting provider

## 📊 Analytics & Tracking

The platform includes comprehensive analytics:

- **Google Analytics 4** - Page views and user behavior
- **Custom Events** - Form submissions, valuations, conversions
- **Lead Tracking** - Source attribution and conversion funnels
- **Performance Monitoring** - Core Web Vitals tracking

## 🔒 Security & Privacy

- **Environment Variables** - Sensitive data stored securely
- **CORS Protection** - Proper cross-origin request handling
- **Data Validation** - Zod schema validation on all inputs
- **Privacy Compliance** - GDPR and CCPA ready
- **Secure APIs** - All external API calls use HTTPS

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- **TypeScript** - All new code must be typed
- **ESLint** - Follow the established linting rules
- **Testing** - Add tests for new features
- **Documentation** - Update README for significant changes

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation** - Check this README and inline code comments
- **Issues** - Open an issue on GitHub for bugs or feature requests
- **Discussions** - Use GitHub Discussions for questions and ideas

## 🎯 Roadmap

### Upcoming Features
- [ ] **Multi-language Support** - Internationalization
- [ ] **Advanced Analytics** - Custom dashboard
- [ ] **Mobile App** - React Native version
- [ ] **AI Integration** - Enhanced valuation accuracy
- [ ] **CRM Integration** - Salesforce, HubSpot support

### Performance Improvements
- [ ] **Code Splitting** - Lazy loading optimization
- [ ] **Image Optimization** - WebP and responsive images
- [ ] **Caching Strategy** - Redis integration
- [ ] **CDN Integration** - Global content delivery

## 🙏 Acknowledgments

- **Google Places API** - Address autocomplete functionality
- **RentCast API** - Property valuation data
- **Tailwind CSS** - Beautiful, responsive design system
- **Framer Motion** - Smooth animations and transitions
- **React Hook Form** - Performant form handling
- **Lucide React** - Beautiful, consistent icons

---

**Built with ❤️ for real estate professionals and homeowners**

*QuickVal - Get Your Home Value in 60 Seconds*
