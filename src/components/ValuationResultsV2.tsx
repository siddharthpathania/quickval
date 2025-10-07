import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ResultsDashboard } from './ResultsDashboard';
import { generateRealtorWhatsAppLink, openWhatsApp } from '@/services/whatsapp';

interface ValuationResultsProps {
  valuation: {
    value: number;
    range: { low: number; high: number };
    confidence: string;
    comparables: any[];
  };
  property: {
    address: string;
    bedrooms: number;
    bathrooms: number;
    type: string;
  };
  whatsappUrl?: string;
  sendUserMessage?: () => void;
}

export const ValuationResultsV2: React.FC<ValuationResultsProps> = ({
  valuation,
  property,
  whatsappUrl,
  sendUserMessage,
}) => {
  const [showDashboard, setShowDashboard] = useState(false);

  const handleWhatsAppClick = () => {
    const leadData = {
      valuation,
      property,
    };
    const whatsappLink = generateRealtorWhatsAppLink(leadData);
    openWhatsApp(whatsappLink);
  };

  // Show dashboard after a short delay for better UX
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDashboard(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!showDashboard) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Generating your valuation dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ResultsDashboard
        valuation={valuation}
        property={property}
        whatsappUrl={whatsappUrl}
        onWhatsAppClick={handleWhatsAppClick}
      />
    </motion.div>
  );
};