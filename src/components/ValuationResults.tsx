import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Home, TrendingUp, MapPin, MessageCircle, Phone, Calendar } from 'lucide-react';

interface FormData {
  fullName: string;
  phone: string;
  address: string;
  bedrooms: string;
  timeline: string;
  whatsappOptIn: boolean;
}

interface ValuationResultsProps {
  formData: FormData;
}

const ValuationResults: React.FC<ValuationResultsProps> = ({ formData }) => {
  // Mock valuation data - in real app this would come from API
  const valuation = {
    lowEstimate: 385000,
    midEstimate: 425000,
    highEstimate: 465000,
    confidence: 87,
    marketTrend: 'rising',
    trendPercentage: 3.2,
  };

  const comparableProperties = [
    {
      address: '1245 Oak Street',
      price: 435000,
      beds: 3,
      baths: 2,
      sqft: 1850,
      soldDate: '15 days ago',
      distance: '0.2 miles away',
    },
    {
      address: '892 Pine Avenue',
      price: 398500,
      beds: 3,
      baths: 2,
      sqft: 1720,
      soldDate: '23 days ago',
      distance: '0.4 miles away',
    },
    {
      address: '2156 Elm Drive',
      price: 448200,
      beds: 4,
      baths: 2.5,
      sqft: 1920,
      soldDate: '31 days ago',
      distance: '0.6 miles away',
    },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      `Hi! I just received my home valuation for ${formData.address}. The estimated value is ${formatPrice(valuation.midEstimate)}. I'd like to discuss this further. My name is ${formData.fullName}.`
    );
    const whatsappUrl = `https://wa.me/1234567890?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handlePhoneCall = () => {
    window.open('tel:+1234567890', '_self');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Property Confirmation */}
      <Card className="p-6 bg-gradient-card shadow-card">
        <div className="flex items-start space-x-4">
          <div className="bg-primary/10 p-3 rounded-lg">
            <Home className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Property Confirmed
            </h3>
            <p className="text-muted-foreground mb-2">{formData.address}</p>
            <div className="flex items-center space-x-4 text-sm">
              <Badge variant="secondary">{formData.bedrooms} Bedrooms</Badge>
              <Badge variant="outline">Single Family Home</Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Main Valuation */}
        <Card className="p-8 bg-gradient-card shadow-primary">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
              Your Home Valuation
            </h2>
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              <span>{valuation.confidence}% confidence</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="text-center">
              <div className="text-5xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                {formatPrice(valuation.midEstimate)}
              </div>
              <p className="text-muted-foreground">Estimated Market Value</p>
            </div>

            <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">
                  {formatPrice(valuation.lowEstimate)}
                </div>
                <div className="text-sm text-muted-foreground">Low</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">
                  {formatPrice(valuation.midEstimate)}
                </div>
                <div className="text-sm text-muted-foreground">Mid</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">
                  {formatPrice(valuation.highEstimate)}
                </div>
                <div className="text-sm text-muted-foreground">High</div>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-2 p-3 bg-secondary/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-secondary" />
              <span className="text-secondary font-medium">
                Market trending up {valuation.trendPercentage}% this month
              </span>
            </div>
          </div>
        </Card>

        {/* Comparable Sales */}
        <Card className="p-6">
          <h3 className="text-xl font-heading font-bold text-foreground mb-4">
            Recent Comparable Sales
          </h3>
          <div className="space-y-4">
            {comparableProperties.map((property, index) => (
              <div
                key={index}
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                    <div>
                      <p className="font-medium text-foreground">
                        {property.address}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {property.distance}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">
                      {formatPrice(property.price)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {property.soldDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{property.beds} beds</span>
                  <span>{property.baths} baths</span>
                  <span>{property.sqft.toLocaleString()} sqft</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Call to Action */}
      <Card className="p-8 bg-gradient-hero text-white text-center">
        <h3 className="text-2xl font-heading font-bold mb-4">
          Ready to Discuss Your Options?
        </h3>
        <p className="text-white/90 mb-6 max-w-2xl mx-auto">
          Get personalized advice about selling your home based on current market conditions and your timeline.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {formData.whatsappOptIn && (
            <Button
              onClick={handleWhatsAppContact}
              variant="secondary"
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Continue on WhatsApp
            </Button>
          )}
          <Button
            onClick={handlePhoneCall}
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-primary"
          >
            <Phone className="h-5 w-5 mr-2" />
            Call Now: (555) 123-4567
          </Button>
        </div>

        <div className="mt-6 flex items-center justify-center space-x-2 text-white/80 text-sm">
          <Calendar className="h-4 w-4" />
          <span>
            {formData.timeline === 'immediately' 
              ? 'Priority service for immediate sellers'
              : `Perfect timing for your ${formData.timeline} timeline`
            }
          </span>
        </div>
      </Card>
    </div>
  );
};

export default ValuationResults;