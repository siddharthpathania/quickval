# QuickVal Deployment Guide

This guide will help you deploy QuickVal to various hosting platforms.

## 🚀 Quick Deployment Options

### 1. Vercel (Recommended)

**Why Vercel?**
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Environment variables management
- Automatic deployments from GitHub

**Steps:**
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically

**Environment Variables in Vercel:**
```
VITE_GOOGLE_PLACES_API_KEY=your_key
VITE_RENTCAST_API_KEY=your_key
VITE_MAKE_WEBHOOK_URL=your_script_url
VITE_WHATSAPP_NUMBER=your_number
```

### 2. Netlify

**Steps:**
1. Connect your GitHub repository to [Netlify](https://netlify.com)
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard
5. Deploy

### 3. GitHub Pages

**Steps:**
1. Install GitHub Pages action
2. Configure workflow file
3. Set up environment variables as repository secrets
4. Push to trigger deployment

## 🔧 Manual Deployment

### Build the Project

```bash
# Install dependencies
npm install

# Build for production
npm run build

# The built files will be in the 'dist' directory
```

### Upload to Hosting Provider

1. **Upload the entire `dist` folder** to your hosting provider
2. **Configure your web server** to serve the `index.html` file
3. **Set up environment variables** on your hosting platform

## 🌐 Domain Configuration

### Custom Domain Setup

1. **Purchase a domain** from your preferred registrar
2. **Configure DNS** to point to your hosting provider
3. **Set up SSL certificate** (usually automatic on modern platforms)
4. **Update environment variables** with your new domain

### Subdomain Setup

For subdomains like `quickval.yourdomain.com`:
1. **Create a CNAME record** pointing to your hosting provider
2. **Configure the subdomain** in your hosting dashboard
3. **Update any hardcoded URLs** in your code

## 🔒 Security Configuration

### HTTPS Setup

Most modern hosting platforms provide automatic HTTPS:
- **Vercel**: Automatic HTTPS with Let's Encrypt
- **Netlify**: Automatic HTTPS with Let's Encrypt
- **Cloudflare**: Free SSL certificates

### Environment Variables Security

- **Never commit** `.env.local` to version control
- **Use platform-specific** environment variable management
- **Rotate API keys** regularly
- **Use least-privilege** access for API keys

## 📊 Performance Optimization

### Build Optimization

```bash
# Analyze bundle size
npm run build -- --analyze

# Optimize images
npm run build -- --optimize-images
```

### CDN Configuration

1. **Enable CDN** on your hosting platform
2. **Configure caching** for static assets
3. **Set up compression** (gzip/brotli)
4. **Optimize images** with WebP format

## 🔍 Monitoring & Analytics

### Google Analytics Setup

1. **Create a GA4 property**
2. **Get your Measurement ID**
3. **Add to environment variables**
4. **Verify tracking** in GA4 dashboard

### Error Monitoring

Consider adding error monitoring services:
- **Sentry** - Error tracking and performance monitoring
- **LogRocket** - Session replay and error tracking
- **Bugsnag** - Error monitoring and reporting

## 🚨 Troubleshooting

### Common Issues

**Build Failures:**
- Check Node.js version (18+ required)
- Clear `node_modules` and reinstall
- Check for TypeScript errors

**Environment Variables Not Working:**
- Ensure variables start with `VITE_`
- Check for typos in variable names
- Verify values are set in hosting platform

**API Errors:**
- Verify API keys are correct
- Check API quotas and limits
- Ensure CORS is properly configured

### Debug Mode

Enable debug mode for troubleshooting:

```env
VITE_DEV_MODE=true
```

This will show additional console logs and error details.

## 📱 Mobile Optimization

### PWA Configuration

QuickVal is configured as a Progressive Web App:
- **Service Worker** for offline functionality
- **App Manifest** for mobile installation
- **Responsive design** for all screen sizes

### Mobile Testing

Test on various devices:
- **iOS Safari** - iPhone and iPad
- **Android Chrome** - Various screen sizes
- **Mobile browsers** - Firefox, Edge, etc.

## 🔄 Continuous Deployment

### GitHub Actions

Set up automated deployments:

```yaml
name: Deploy to Production
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run deploy
```

### Branch Strategy

- **main** - Production deployment
- **develop** - Staging deployment
- **feature/*** - Feature development

## 📈 Scaling Considerations

### Traffic Management

- **CDN** for global content delivery
- **Load balancing** for high traffic
- **Caching strategies** for API responses
- **Database optimization** for lead storage

### Cost Optimization

- **Monitor usage** of paid APIs
- **Implement caching** to reduce API calls
- **Optimize images** to reduce bandwidth
- **Use free tiers** where possible

## 🆘 Support

If you encounter issues during deployment:

1. **Check the logs** in your hosting platform
2. **Verify environment variables** are set correctly
3. **Test locally** with production build
4. **Contact support** for your hosting platform
5. **Open an issue** on GitHub for code-related problems

---

**Happy Deploying! 🚀**
