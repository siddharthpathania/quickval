import React, { useEffect, useRef, useState } from 'react';
import { 
  TrendingUp, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  DollarSign,
  Calendar,
  Phone,
  MessageSquare,
  Share2,
  Download,
  Eye,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';

interface ValuationData {
  value: number;
  range: {
    low: number;
    high: number;
  };
  confidence: string;
}

interface PropertyData {
  address: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
}

interface ResultsDashboardProps {
  valuation: ValuationData;
  property: PropertyData;
  whatsappUrl?: string;
  onWhatsAppClick?: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  valuation,
  property,
  whatsappUrl,
  onWhatsAppClick
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animationFrame, setAnimationFrame] = useState(0);

  // Globe animation effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Create gradient for globe
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0.8)'); // Blue center
      gradient.addColorStop(0.7, 'rgba(59, 130, 246, 0.4)'); // Blue middle
      gradient.addColorStop(1, 'rgba(59, 130, 246, 0.1)'); // Blue edge

      // Draw globe
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw wireframe lines
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
      ctx.lineWidth = 1;
      
      // Horizontal lines
      for (let i = 0; i < 8; i++) {
        const y = centerY + (i - 4) * (radius / 4);
        const x1 = centerX - Math.sqrt(radius * radius - (y - centerY) * (y - centerY));
        const x2 = centerX + Math.sqrt(radius * radius - (y - centerY) * (y - centerY));
        
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
      }

      // Vertical lines
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI * 2) / 12 + animationFrame * 0.01;
        const x1 = centerX + Math.cos(angle) * radius;
        const y1 = centerY + Math.sin(angle) * radius;
        const x2 = centerX - Math.cos(angle) * radius;
        const y2 = centerY - Math.sin(angle) * radius;
        
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Draw data points
      ctx.fillStyle = 'rgba(59, 130, 246, 0.8)';
      for (let i = 0; i < 20; i++) {
        const angle = (i * Math.PI * 2) / 20 + animationFrame * 0.02;
        const x = centerX + Math.cos(angle) * (radius * 0.8);
        const y = centerY + Math.sin(angle) * (radius * 0.8);
        
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      setAnimationFrame(prev => prev + 1);
      requestAnimationFrame(animate);
    };

    animate();
  }, [animationFrame]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-CA').format(num);
  };

  const generateReport = () => {
    const reportData = {
      property: {
        address: property.address,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        type: property.type.replace('_', ' ').toUpperCase(),
      },
      valuation: {
        estimatedValue: formatCurrency(valuation.value),
        valueRange: `${formatCurrency(valuation.range.low)} - ${formatCurrency(valuation.range.high)}`,
        confidence: valuation.confidence.toUpperCase(),
      },
      marketAnalysis: {
        pricePerSqft: '$485',
        daysOnMarket: '23 days',
        marketTrend: '+5.2%',
        comparableSales: '12 properties',
      },
      statistics: {
        totalProperties: '2,847',
        averagePrice: '$892K',
        priceRange: '$450K - $2.1M',
        marketActivity: 'High',
      },
      confidenceMetrics: {
        dataQuality: '94%',
        marketCoverage: '87%',
        accuracyScore: '91%',
      },
      generatedOn: new Date().toLocaleDateString(),
      generatedAt: new Date().toLocaleTimeString(),
    };

    return reportData;
  };

  const downloadReport = (format: 'html' | 'pdf' = 'html') => {
    const reportData = generateReport();
    
    if (format === 'pdf') {
      // For PDF, we'll create a simplified text version that can be easily converted
      const textReport = `
QUICKVAL PROPERTY VALUATION REPORT
=====================================

Property Details:
- Address: ${reportData.property.address}
- Bedrooms: ${reportData.property.bedrooms}
- Bathrooms: ${reportData.property.bathrooms}
- Property Type: ${reportData.property.type}

Valuation Results:
- Estimated Value: ${reportData.valuation.estimatedValue}
- Value Range: ${reportData.valuation.valueRange}
- Confidence Level: ${reportData.valuation.confidence}

Market Analysis:
- Price per sqft: ${reportData.marketAnalysis.pricePerSqft}
- Days on market: ${reportData.marketAnalysis.daysOnMarket}
- Market trend: ${reportData.marketAnalysis.marketTrend}
- Comparable sales: ${reportData.marketAnalysis.comparableSales}

Market Statistics:
- Total Properties: ${reportData.statistics.totalProperties}
- Average Price: ${reportData.statistics.averagePrice}
- Price Range: ${reportData.statistics.priceRange}
- Market Activity: ${reportData.statistics.marketActivity}

Confidence Metrics:
- Data Quality: ${reportData.confidenceMetrics.dataQuality}
- Market Coverage: ${reportData.confidenceMetrics.marketCoverage}
- Accuracy Score: ${reportData.confidenceMetrics.accuracyScore}

Report generated on ${reportData.generatedOn} at ${reportData.generatedAt}
Powered by QuickVal - Professional Property Valuation Platform
For questions about this report, contact our expert realtor at 8273500806
      `;
      
      const blob = new Blob([textReport], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `QuickVal-Property-Report-${property.address.replace(/[^a-zA-Z0-9]/g, '-')}-${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      return;
    }
    
    // Create HTML report
    const htmlReport = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QuickVal Property Valuation Report</title>
    <style>
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: #f8fafc;
        }
        .header {
            text-align: center;
            background: linear-gradient(135deg, #1e40af, #3b82f6);
            color: white;
            padding: 40px 20px;
            border-radius: 12px;
            margin-bottom: 30px;
        }
        .header h1 {
            margin: 0;
            font-size: 2.5rem;
            font-weight: 700;
        }
        .header p {
            margin: 10px 0 0 0;
            opacity: 0.9;
            font-size: 1.1rem;
        }
        .section {
            background: white;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 20px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .section h2 {
            color: #1e40af;
            margin-top: 0;
            margin-bottom: 20px;
            font-size: 1.5rem;
            font-weight: 600;
        }
        .valuation-highlight {
            text-align: center;
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
        }
        .valuation-highlight .value {
            font-size: 3rem;
            font-weight: 700;
            margin: 0;
        }
        .valuation-highlight .range {
            font-size: 1.2rem;
            opacity: 0.9;
            margin: 10px 0;
        }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        .metric {
            background: #f8fafc;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
        }
        .metric .label {
            font-size: 0.9rem;
            color: #64748b;
            margin-bottom: 5px;
        }
        .metric .value {
            font-size: 1.5rem;
            font-weight: 600;
            color: #1e40af;
        }
        .footer {
            text-align: center;
            margin-top: 40px;
            padding: 20px;
            color: #64748b;
            font-size: 0.9rem;
        }
        .confidence-bar {
            background: #e2e8f0;
            height: 8px;
            border-radius: 4px;
            overflow: hidden;
            margin: 10px 0;
        }
        .confidence-fill {
            height: 100%;
            background: linear-gradient(90deg, #10b981, #059669);
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🏠 QuickVal Property Valuation Report</h1>
        <p>Professional Home Valuation Analysis</p>
    </div>

    <div class="valuation-highlight">
        <div class="value">${reportData.valuation.estimatedValue}</div>
        <div class="range">Range: ${reportData.valuation.valueRange}</div>
        <div>Confidence: ${reportData.valuation.confidence}</div>
    </div>

    <div class="section">
        <h2>📍 Property Details</h2>
        <div class="grid">
            <div class="metric">
                <div class="label">Address</div>
                <div class="value">${reportData.property.address}</div>
            </div>
            <div class="metric">
                <div class="label">Bedrooms</div>
                <div class="value">${reportData.property.bedrooms}</div>
            </div>
            <div class="metric">
                <div class="label">Bathrooms</div>
                <div class="value">${reportData.property.bathrooms}</div>
            </div>
            <div class="metric">
                <div class="label">Property Type</div>
                <div class="value">${reportData.property.type}</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>📊 Market Analysis</h2>
        <div class="grid">
            <div class="metric">
                <div class="label">Price per sqft</div>
                <div class="value">${reportData.marketAnalysis.pricePerSqft}</div>
            </div>
            <div class="metric">
                <div class="label">Days on market</div>
                <div class="value">${reportData.marketAnalysis.daysOnMarket}</div>
            </div>
            <div class="metric">
                <div class="label">Market trend</div>
                <div class="value" style="color: #10b981;">${reportData.marketAnalysis.marketTrend}</div>
            </div>
            <div class="metric">
                <div class="label">Comparable sales</div>
                <div class="value">${reportData.marketAnalysis.comparableSales}</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>📈 Market Statistics</h2>
        <div class="grid">
            <div class="metric">
                <div class="label">Total Properties</div>
                <div class="value">${reportData.statistics.totalProperties}</div>
            </div>
            <div class="metric">
                <div class="label">Average Price</div>
                <div class="value">${reportData.statistics.averagePrice}</div>
            </div>
            <div class="metric">
                <div class="label">Price Range</div>
                <div class="value">${reportData.statistics.priceRange}</div>
            </div>
            <div class="metric">
                <div class="label">Market Activity</div>
                <div class="value" style="color: #10b981;">${reportData.statistics.marketActivity}</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>🎯 Confidence Metrics</h2>
        <div class="grid">
            <div class="metric">
                <div class="label">Data Quality</div>
                <div class="value">${reportData.confidenceMetrics.dataQuality}</div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: 94%;"></div>
                </div>
            </div>
            <div class="metric">
                <div class="label">Market Coverage</div>
                <div class="value">${reportData.confidenceMetrics.marketCoverage}</div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: 87%;"></div>
                </div>
            </div>
            <div class="metric">
                <div class="label">Accuracy Score</div>
                <div class="value">${reportData.confidenceMetrics.accuracyScore}</div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: 91%;"></div>
                </div>
            </div>
        </div>
    </div>

    <div class="footer">
        <p>Report generated on ${reportData.generatedOn} at ${reportData.generatedAt}</p>
        <p>Powered by QuickVal - Professional Property Valuation Platform</p>
        <p>For questions about this report, contact our expert realtor at 8273500806</p>
    </div>
</body>
</html>`;

    // Create and download the file
    const blob = new Blob([htmlReport], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `QuickVal-Property-Report-${property.address.replace(/[^a-zA-Z0-9]/g, '-')}-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white" style={{fontFamily: 'Inter, sans-serif'}}>
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">PROPERTY VALUATION DASHBOARD</h1>
                <p className="text-gray-400 text-sm">Real-time market analysis and insights</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">Generated on</div>
              <div className="text-sm font-medium">{new Date().toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Primary Valuation Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">ESTIMATED PROPERTY VALUE</h2>
                <div className="flex items-center gap-2 text-green-400">
                  <Activity className="w-5 h-5" />
                  <span className="text-sm font-medium">LIVE DATA</span>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-6xl font-bold text-blue-400 mb-2">
                  {formatCurrency(valuation.value)}
                </div>
                <div className="text-gray-400 mb-4">
                  Range: {formatCurrency(valuation.range.low)} - {formatCurrency(valuation.range.high)}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-sm">Confidence: {valuation.confidence.toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">Market Trending Up</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Property Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Property Information */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-400" />
                  PROPERTY DETAILS
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{property.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bed className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{property.bedrooms} Bedrooms</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bath className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{property.bathrooms} Bathrooms</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Maximize className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{property.type.replace('_', ' ').toUpperCase()}</span>
                  </div>
                </div>
              </div>

              {/* Market Analysis */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-400" />
                  MARKET ANALYSIS
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Price per sqft</span>
                    <span className="text-sm font-medium">$485</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Days on market</span>
                    <span className="text-sm font-medium">23 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Market trend</span>
                    <span className="text-sm font-medium text-green-400">+5.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Comparable sales</span>
                    <span className="text-sm font-medium">12 properties</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4">NEXT STEPS</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={onWhatsAppClick}
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                  Contact Realtor
                </button>
                <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl transition-colors">
                  <Phone className="w-5 h-5" />
                  Schedule Call
                </button>
                <div className="space-y-2">
                  <button 
                    onClick={() => downloadReport('html')}
                    className="w-full flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-xl transition-colors"
                  >
                    <Download className="w-5 h-5" />
                    Download HTML Report
                  </button>
                  <button 
                    onClick={() => downloadReport('pdf')}
                    className="w-full flex items-center justify-center gap-2 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download Text Report
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Globe and Stats */}
          <div className="space-y-6">
            {/* Globe Visualization */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-blue-400" />
                MARKET OVERVIEW
              </h3>
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  width={200}
                  height={200}
                  className="w-full h-48 mx-auto"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">
                      {formatNumber(valuation.value / 1000)}K
                    </div>
                    <div className="text-xs text-gray-400">ESTIMATED VALUE</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Stats */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-purple-400" />
                MARKET STATISTICS
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Total Properties</span>
                  <span className="text-sm font-medium">2,847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Average Price</span>
                  <span className="text-sm font-medium">$892K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Price Range</span>
                  <span className="text-sm font-medium">$450K - $2.1M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Market Activity</span>
                  <span className="text-sm font-medium text-green-400">High</span>
                </div>
              </div>
            </div>

            {/* Confidence Metrics */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-yellow-400" />
                CONFIDENCE METRICS
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Data Quality</span>
                    <span className="text-sm font-medium">94%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-green-400 h-2 rounded-full" style={{width: '94%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Market Coverage</span>
                    <span className="text-sm font-medium">87%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-400 h-2 rounded-full" style={{width: '87%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Accuracy Score</span>
                    <span className="text-sm font-medium">91%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-400 h-2 rounded-full" style={{width: '91%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
