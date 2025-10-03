import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import QuickValForm from '@/components/QuickValForm';
import RecentSalesTicker from '@/components/RecentSalesTicker';
import LoadingStates from '@/components/LoadingStates';
import ValuationResults from '@/components/ValuationResults';
import { Shield, Clock, Award, Users } from 'lucide-react';
import heroImage from '@/assets/hero-homes.jpg';

interface FormData {
  fullName: string;
  phone: string;
  address: string;
  bedrooms: string;
  timeline: string;
  whatsappOptIn: boolean;
}

type AppState = 'form' | 'loading' | 'results';

const Index = () => {
  const [appState, setAppState] = useState<AppState>('form');
  const [formData, setFormData] = useState<FormData | null>(null);
  const [valuationData, setValuationData] = useState<any>(null);

  const handleFormComplete = async (data: FormData) => {
    setFormData(data);
    setAppState('loading');
    
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-valuation`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            address: data.address,
            bedrooms: data.bedrooms,
            timeline: data.timeline,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to generate valuation' }));
        console.error('Valuation API error:', errorData);
        throw new Error(errorData.error || 'Failed to generate valuation');
      }

      const result = await response.json();
      setValuationData(result);

      // Save to Google Sheets
      await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/save-to-sheets`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...data,
            valuationLow: result.valuation.lowEstimate,
            valuationMid: result.valuation.midEstimate,
            valuationHigh: result.valuation.highEstimate,
          }),
        }
      ).catch(error => console.error('Failed to save to sheets:', error));

      setAppState('results');
    } catch (error) {
      console.error('Error generating valuation:', error);
      // Show error message and go back to form
      setAppState('form');
      alert(error instanceof Error ? error.message : 'Unable to generate valuation. Please try again.');
    }
  };

  const handleLoadingComplete = () => {
    setAppState('results');
  };

  const renderHeroSection = () => (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Hero Content */}
          <div className="text-white space-y-8 animate-fade-in">
            <div>
              <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
                🏠 Trusted by 50,000+ homeowners
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
                Get Your Home Value in{' '}
                <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  60 Seconds
                </span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-lg">
                Instant, accurate home valuations powered by real market data. 
                No commitment, no spam—just the information you need to make informed decisions.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold">Under 60 Seconds</div>
                  <div className="text-sm text-white/80">Lightning fast results</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold">100% Free</div>
                  <div className="text-sm text-white/80">No hidden fees</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Award className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold">Market Accurate</div>
                  <div className="text-sm text-white/80">Real comparable data</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold">Expert Support</div>
                  <div className="text-sm text-white/80">Local real estate pros</div>
                </div>
              </div>
            </div>

            {/* Recent Sales Ticker */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <RecentSalesTicker />
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="animate-slide-up">
            {appState === 'form' && (
              <QuickValForm onComplete={handleFormComplete} />
            )}
            {appState === 'loading' && (
              <LoadingStates onComplete={handleLoadingComplete} />
            )}
          </div>
        </div>
      </div>
    </header>
  );

  const renderResultsSection = () => (
    <main className="min-h-screen bg-gradient-to-br from-muted/30 to-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
            Your Home Valuation Report
          </h1>
          <p className="text-xl text-muted-foreground">
            Based on current market data and comparable properties in your area
          </p>
        </div>
        {formData && valuationData && <ValuationResults formData={formData} valuationData={valuationData} />}
      </div>
    </main>
  );

  return (
    <div className="min-h-screen">
      {appState === 'results' ? renderResultsSection() : renderHeroSection()}
    </div>
  );
};

export default Index;