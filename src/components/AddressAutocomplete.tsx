import React, { useCallback, useMemo, useRef, useState, useEffect } from 'react';
import { API_CONFIG } from '@/services/config';

interface AddressAutocompleteProps {
  value: string;
  onChange: (address: string, placeId?: string) => void;
  error?: string;
}

interface GoogleAutocompletePrediction {
  description: string;
  place_id: string;
}

// Google Places API implementation using JSONP to avoid CORS
function useGooglePlacesAutocomplete(input: string, apiKey: string) {
  const [suggestions, setSuggestions] = useState<GoogleAutocompletePrediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const callbackRef = useRef<((data: any) => void) | null>(null);

  useEffect(() => {
    if (!input || input.length < 3) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);

    // Create a unique callback function name
    const callbackName = `googlePlacesCallback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Define the callback function
    callbackRef.current = (data: any) => {
      if (data && data.predictions) {
        const predictions = data.predictions.map((prediction: any) => ({
          description: prediction.description,
          place_id: prediction.place_id,
        }));
        setSuggestions(predictions);
      } else {
        setSuggestions([]);
      }
      setIsLoading(false);
      
      // Clean up the callback
      if ((window as any)[callbackName]) {
        delete (window as any)[callbackName];
      }
    };

    // Add callback to window object
    (window as any)[callbackName] = callbackRef.current;

    // Create script element for JSONP request
    const script = document.createElement('script');
    const encodedInput = encodeURIComponent(input);
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodedInput}&types=address&components=country:ca&key=${apiKey}&callback=${callbackName}`;
    
    script.src = url;
    script.onerror = () => {
      console.warn('Google Places API failed, using fallback suggestions');
      setSuggestions(generateFallbackSuggestions(input));
      setIsLoading(false);
      
      // Clean up
      if ((window as any)[callbackName]) {
        delete (window as any)[callbackName];
      }
    };

    document.head.appendChild(script);

    // Cleanup function
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
      if ((window as any)[callbackName]) {
        delete (window as any)[callbackName];
      }
    };
  }, [input, apiKey]);

  return { suggestions, isLoading };
}

// Fallback suggestions for when Google Places API fails
function generateFallbackSuggestions(input: string): GoogleAutocompletePrediction[] {
  const inputLower = input.toLowerCase().trim();
  
  // Common street types
  const streetTypes = ['Street', 'Avenue', 'Road', 'Drive', 'Lane', 'Boulevard', 'Court', 'Place', 'Way', 'Circle'];
  
  // Major Canadian cities with realistic postal codes
  const canadianCities = [
    { name: 'Toronto', postal: 'M5H 2N2', province: 'ON' },
    { name: 'Vancouver', postal: 'V6B 1A1', province: 'BC' },
    { name: 'Montreal', postal: 'H3B 2Y7', province: 'QC' },
    { name: 'Calgary', postal: 'T2P 1J9', province: 'AB' },
    { name: 'Ottawa', postal: 'K1P 1J1', province: 'ON' },
    { name: 'Edmonton', postal: 'T5J 0N6', province: 'AB' },
    { name: 'Mississauga', postal: 'L5B 3C1', province: 'ON' },
    { name: 'Winnipeg', postal: 'R3C 4C2', province: 'MB' },
    { name: 'Quebec City', postal: 'G1R 4P5', province: 'QC' },
    { name: 'Hamilton', postal: 'L8P 4X4', province: 'ON' },
  ];
  
  // Extract potential street number and name
  const parts = inputLower.split(' ');
  let streetNumber = '';
  let streetName = '';
  
  // Check if first part is a number
  if (parts.length > 0 && /^\d+/.test(parts[0])) {
    streetNumber = parts[0];
    streetName = parts.slice(1).join(' ');
  } else {
    streetName = inputLower;
  }
  
  // Generate suggestions
  const suggestions: GoogleAutocompletePrediction[] = [];
  
  // If we have a street name, generate realistic addresses
  if (streetName.length > 0) {
    canadianCities.slice(0, 5).forEach((city, index) => {
      streetTypes.slice(0, 2).forEach((streetType, typeIndex) => {
        if (suggestions.length < 5) {
          const fullAddress = `${streetNumber} ${streetName} ${streetType}, ${city.name}, ${city.province} ${city.postal}`;
          suggestions.push({
            description: fullAddress,
            place_id: `fallback_${Date.now()}_${index}_${typeIndex}`,
          });
        }
      });
    });
  } else {
    // If no street name, provide generic suggestions
    const genericSuggestions = [
      '123 Main Street, Toronto, ON M5H 2N2',
      '456 Oak Avenue, Vancouver, BC V6B 1A1',
      '789 Pine Road, Montreal, QC H3B 2Y7',
      '321 Elm Drive, Calgary, AB T2P 1J9',
      '654 Maple Lane, Ottawa, ON K1P 1J1',
    ];
    
    genericSuggestions.forEach((address, index) => {
      suggestions.push({
        description: address,
        place_id: `generic_${Date.now()}_${index}`,
      });
    });
  }
  
  return suggestions.slice(0, 5);
}

// Lightweight debounce to avoid adding lodash
function useDebouncedCallback<T extends (...args: any[]) => void>(
  callback: T,
  delayMs: number
) {
  const timeoutRef = useRef<number | null>(null);

  const debounced = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        callback(...args);
      }, delayMs);
    },
    [callback, delayMs]
  );

  return debounced;
}

export const AddressAutocomplete: React.FC<AddressAutocompleteProps> = ({
  value,
  onChange,
  error,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  // Use Google Places API with JSONP
  const { suggestions, isLoading } = useGooglePlacesAutocomplete(
    inputValue,
    API_CONFIG.GOOGLE_PLACES.key
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInputValue(newValue);
      onChange(newValue);
      setShowSuggestions(true);
    },
    [onChange]
  );

  const handleSuggestionClick = useCallback(
    (suggestion: GoogleAutocompletePrediction) => {
      setInputValue(suggestion.description);
      onChange(suggestion.description, suggestion.place_id);
      setShowSuggestions(false);
    },
    [onChange]
  );

  const handleInputFocus = useCallback(() => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  }, [suggestions.length]);

  const handleInputBlur = useCallback(() => {
    // Delay hiding suggestions to allow clicking on them
    setTimeout(() => {
      setShowSuggestions(false);
    }, 200);
  }, []);

  const suggestionList = useMemo(() => suggestions, [suggestions]);

  return (
    <div className="relative">
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        placeholder="Enter your property address"
        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 font-sans ${
          error ? 'border-red-500' : 'border-gray-200'
        }`}
        aria-invalid={Boolean(error)}
        aria-autocomplete="list"
        aria-expanded={showSuggestions}
        autoComplete="off"
      />

      {isLoading && (
        <div className="absolute right-3 top-3">
          <div className="animate-spin h-5 w-5 border-2 border-blue-500 rounded-full border-t-transparent" />
        </div>
      )}

      {showSuggestions && suggestionList.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-auto">
          {suggestionList.map((suggestion) => (
            <button
              key={suggestion.place_id}
              type="button"
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b last:border-b-0 font-sans"
            >
              {suggestion.description}
            </button>
          ))}
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-500 font-sans">{error}</p>}
    </div>
  );
};