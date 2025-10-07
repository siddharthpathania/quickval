#!/bin/bash

# QuickVal Setup Script
# This script helps you set up the QuickVal project for development

echo "🏠 QuickVal Setup Script"
echo "========================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create environment file if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# QuickVal Environment Variables
# Fill in your actual API keys and configuration

# Google Places API Key (Required for address autocomplete)
VITE_GOOGLE_PLACES_API_KEY=your_google_places_api_key_here

# RentCast API Key (Optional - for enhanced property valuations)
VITE_RENTCAST_API_KEY=your_rentcast_api_key_here

# Google Apps Script Webhook URL (Required for lead capture)
VITE_MAKE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec

# WhatsApp Number (Required for WhatsApp integration)
VITE_WHATSAPP_NUMBER=your_whatsapp_number_here

# Google Analytics Measurement ID (Optional - for analytics)
VITE_GA_MEASUREMENT_ID=your_ga_measurement_id_here
EOF
    echo "✅ .env.local file created"
    echo "⚠️  Please edit .env.local with your actual API keys"
else
    echo "✅ .env.local file already exists"
fi

# Run type check
echo "🔍 Running type check..."
npm run type-check

if [ $? -ne 0 ]; then
    echo "⚠️  Type check failed. Please fix TypeScript errors."
else
    echo "✅ Type check passed"
fi

# Run linter
echo "🧹 Running linter..."
npm run lint

if [ $? -ne 0 ]; then
    echo "⚠️  Linting issues found. Run 'npm run lint:fix' to fix them."
else
    echo "✅ Linting passed"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env.local with your API keys"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Open http://localhost:5173 in your browser"
echo ""
echo "For deployment instructions, see DEPLOYMENT.md"
echo "For contributing guidelines, see CONTRIBUTING.md"
