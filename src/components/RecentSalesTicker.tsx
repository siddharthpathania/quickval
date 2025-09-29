import React, { useState, useEffect } from 'react';
import { MapPin, TrendingUp } from 'lucide-react';

interface Sale {
  address: string;
  price: string;
  timeAgo: string;
}

const RecentSalesTicker: React.FC = () => {
  const [currentSale, setCurrentSale] = useState(0);

  // Sample recent sales data
  const recentSales: Sale[] = [
    { address: '1247 Oak Street', price: '$425,000', timeAgo: '2 hours ago' },
    { address: '892 Pine Avenue', price: '$378,500', timeAgo: '4 hours ago' },
    { address: '2156 Elm Drive', price: '$502,300', timeAgo: '6 hours ago' },
    { address: '1843 Maple Court', price: '$398,750', timeAgo: '8 hours ago' },
    { address: '967 Cedar Lane', price: '$445,200', timeAgo: '1 day ago' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSale((prev) => (prev + 1) % recentSales.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sale-ticker animate-slide-up">
      <div className="flex items-center">
        <div className="flex items-center text-secondary mr-4">
          <TrendingUp className="h-4 w-4 mr-1" />
          <span className="text-sm font-medium">Recent Sale</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
            <span className="font-medium text-foreground">
              {recentSales[currentSale].address}
            </span>
            <span className="mx-2 text-muted-foreground">•</span>
            <span className="font-bold text-secondary">
              {recentSales[currentSale].price}
            </span>
            <span className="ml-2 text-sm text-muted-foreground">
              {recentSales[currentSale].timeAgo}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentSalesTicker;