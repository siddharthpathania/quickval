import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ValuationForm } from '@/components/ValuationForm';
import { ValuationResultsV2 } from '@/components/ValuationResultsV2';
import RecentSalesTicker from '@/components/RecentSalesTicker';
import LoadingStates from '@/components/LoadingStates';
import { 
  Shield, 
  Clock, 
  Award, 
  Users, 
  MessageSquare, 
  Building2, 
  TrendingUp, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  Heart, 
  Eye, 
  Share,
  Sparkles,
  Car,
  Waves,
  Zap,
  Trees
} from 'lucide-react';
import heroImage from '@/assets/hero-homes.jpg';
import { calculateValuation } from '@/services/valuation';
import toast from 'react-hot-toast';

type AppState = 'form' | 'loading' | 'results';

const Index = () => {
  const [appState, setAppState] = useState<AppState>('form');
  const [valuationResult, setValuationResult] = useState<any>(null);

  const handleFormComplete = async (formData: any) => {
    console.log('🔍 Index: handleFormComplete called with:', JSON.stringify(formData, null, 2));
    setAppState('loading');
    
    try {
      console.log('🔍 Index: Calling calculateValuation...');
      const result = await calculateValuation(formData);
      console.log('🔍 Index: Valuation result:', result);
      setValuationResult(result);
      setAppState('results');
    } catch (error) {
      console.error('🔍 Index: Error generating valuation:', error);
      toast.error('Unable to generate valuation. Please try again.');
      setAppState('form');
    }
  };

  const handleLoadingComplete = () => {
    setAppState('results');
  };

  const renderHeroSection = () => (
    <div className="min-h-screen flex items-start justify-center lg:py-12 bg-gray-700 pt-6 pr-4 pb-6 pl-4" style={{fontFamily: 'Inter, sans-serif'}}>
      {/* Card Container */}
      <div className="w-full max-w-7xl shadow-2xl backdrop-blur-lg rounded-3xl border overflow-hidden animate-in fade-in duration-1000 bg-white/95 border-white/60">
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 lg:px-16 py-6 border-b animate-in slide-in-from-top duration-700 delay-300 border-gray-100/50">
          <a href="#" className="text-xl font-bold tracking-tight transition-colors text-gray-900 hover:text-blue-600 font-sans">
            <Building2 className="w-6 h-6 inline mr-2" style={{strokeWidth: 1.5}} />
            QUICKVAL
          </a>
          <div className="hidden lg:flex items-center gap-3">
            <div className="text-sm text-gray-500 font-sans">
              Professional Home Valuations
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="grid lg:grid-cols-2 gap-12 lg:gap-16 px-6 lg:px-16 py-12 lg:py-20 animate-in">
          {/* Left */}
          <div className="space-y-8 animate-in slide-in-from-left duration-700 delay-500">
            <div className="inline-flex gap-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-full pt-2 pr-4 pb-2 pl-4 items-center border border-black/10">
              <TrendingUp className="w-4 h-4" style={{strokeWidth: 1.5}} />
              #1 Home Valuation Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-gray-900 font-sans font-semibold">
              Discover Your <span className="text-blue-600 font-sans font-semibold">Perfect</span> Home Value
            </h1>
            <p className="text-lg max-w-lg leading-relaxed text-gray-600 font-sans">
              Get an accurate, professional home valuation in minutes. Our advanced analytics provide market insights trusted by homeowners and real estate professionals.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div className="">
                <div className="text-2xl text-gray-900 font-sans font-semibold">15K+</div>
                <div className="text-sm text-gray-500 font-sans">Properties Valued</div>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <div className="text-2xl text-gray-900 font-sans font-semibold">98%</div>
                <div className="text-sm text-gray-500 font-sans">Accuracy Rate</div>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <div className="text-2xl text-gray-900 font-sans font-semibold">4.9</div>
                <div className="text-sm text-gray-500 font-sans">Rating</div>
              </div>
            </div>

            {/* Cards */}
            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              {/* Featured Property Card */}
              <div className="rounded-2xl shadow-lg border overflow-hidden hover:shadow-xl transition-all duration-300 animate-in slide-in-from-bottom duration-700 delay-700 bg-white border-gray-100">
                <div className="relative">
                  <img src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80" alt="Modern Home" className="h-44 w-full object-cover" />
                  <div className="absolute top-3 left-3 bg-pink-500 px-2 py-1 rounded-lg text-xs font-medium text-white font-sans">Featured</div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="">
                      <h3 className="font-semibold text-gray-900 font-sans">Modern Family Home</h3>
                      <p className="text-sm text-gray-500 mt-1 flex items-center gap-1 font-sans">
                        <MapPin className="w-3 h-3" style={{strokeWidth: 1.5}} />
                        Toronto, Ontario
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900 font-sans">$850K</div>
                      <div className="text-xs text-gray-500 font-sans">$3,200/mo</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-sm text-gray-600 font-sans">
                      <Bed className="w-3 h-3" style={{strokeWidth: 1.5}} />
                      4 beds
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600 font-sans">
                      <Bath className="w-3 h-3" style={{strokeWidth: 1.5}} />
                      3 baths
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600 font-sans">
                      <Maximize className="w-3 h-3" style={{strokeWidth: 1.5}} />
                      2,800 sqft
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Card */}
              <div className="bg-gradient-to-br rounded-2xl border p-6 flex flex-col justify-between animate-in slide-in-from-bottom duration-700 delay-900 from-blue-50 to-pink-50 border-blue-100">
                <div className="">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-100">
                      <Sparkles className="w-5 h-5 text-indigo-600" style={{strokeWidth: 1.5}} />
                    </div>
                    <h4 className="font-semibold text-gray-900 font-sans">Premium Experience</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-600 font-sans">
                    Access exclusive valuation insights with AI-powered analysis, market trends, and dedicated realtor support for a seamless experience.
                  </p>
                </div>
                <div className="mt-6 text-sm text-blue-600 font-sans">
                  Premium Valuation Service
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="relative animate-in slide-in-from-right duration-700 delay-700">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80" alt="Luxury Property" className="w-full object-cover aspect-[4/5] lg:aspect-[4/5]" />
              
              {/* Floating Labels */}
              <div className="absolute top-6 left-6 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium shadow-lg flex items-center gap-2 bg-white/95 font-sans">
                <Award className="w-4 h-4 text-amber-500" style={{strokeWidth: 1.5}} />
                Premium Valuation
              </div>
            </div>

            {/* Overlay Property Card */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md rounded-2xl shadow-2xl border p-6 animate-in slide-in-from-bottom duration-700 delay-1100 bg-white border-gray-100">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900 font-sans">Luxury Estate Home</h5>
                  <p className="text-sm text-gray-500 mt-1 flex items-center gap-1 font-sans">
                    <MapPin className="w-3 h-3" style={{strokeWidth: 1.5}} />
                    Vancouver, BC
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 font-sans">Starting from</div>
                  <div className="font-bold text-xl text-gray-900 font-sans">$1.2M</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-1 text-xs text-gray-600 font-sans">
                  <Bed className="w-3 h-3" style={{strokeWidth: 1.5}} />
                  5 beds
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-600 font-sans">
                  <Bath className="w-3 h-3" style={{strokeWidth: 1.5}} />
                  4 baths
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-600 font-sans">
                  <Maximize className="w-3 h-3" style={{strokeWidth: 1.5}} />
                  4,500 sqft
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-sm text-gray-600 font-sans">
                  Professional Valuation Available
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="lg:px-16 animate-in slide-in-from-bottom duration-700 delay-1300 pr-6 pb-16 pl-6">
          <div className="lg:p-8 bg-white border-gray-200 border rounded-3xl pt-6 pr-6 pb-6 pl-6 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl tracking-tight text-gray-900 font-sans font-semibold">Get Your Instant Home Valuation</h2>
              <p className="mt-2 text-gray-600 font-sans">Professional-grade analysis in minutes</p>
            </div>

            {/* Form Container */}
            <div className="max-w-4xl mx-auto">
              {appState === 'form' && (
                <ValuationForm onComplete={handleFormComplete} />
              )}
              {appState === 'loading' && (
                <LoadingStates onComplete={handleLoadingComplete} />
              )}
            </div>

            {/* Quick Features */}
            <div className="flex flex-wrap gap-3 border-gray-100 border-t mt-6 pt-6">
              <div className="text-sm font-medium text-gray-500">Quick features:</div>
              <button className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-blue-50 text-blue-700 hover:bg-blue-100 font-sans">
                <Shield className="w-3 h-3 inline mr-1" style={{strokeWidth: 1.5}} />
                100% Free
              </button>
              <button className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-gray-50 text-gray-700 hover:bg-gray-100 font-sans">
                <Clock className="w-3 h-3 inline mr-1" style={{strokeWidth: 1.5}} />
                2 Minutes
              </button>
              <button className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-gray-50 text-gray-700 hover:bg-gray-100 font-sans">
                <Award className="w-3 h-3 inline mr-1" style={{strokeWidth: 1.5}} />
                Professional
              </button>
              <button className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-gray-50 text-gray-700 hover:bg-gray-100 font-sans">
                <Users className="w-3 h-3 inline mr-1" style={{strokeWidth: 1.5}} />
                Expert Support
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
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
        {valuationResult && (
          <ValuationResultsV2
            valuation={valuationResult.valuation}
            property={valuationResult.property}
            whatsappUrl={valuationResult.whatsappUrl}
            sendUserMessage={valuationResult.sendUserMessage}
          />
        )}
      </div>
    </main>
  );


  return (
    <div className="min-h-screen">
      {appState === 'results' && renderResultsSection()}
      {appState === 'form' && renderHeroSection()}
      {appState === 'loading' && renderHeroSection()}
      
    </div>
  );
};

export default Index;