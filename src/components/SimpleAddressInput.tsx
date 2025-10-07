import React from 'react';

interface SimpleAddressInputProps {
  value: string;
  onChange: (address: string, placeId?: string) => void;
  error?: string;
}

export const SimpleAddressInput: React.FC<SimpleAddressInputProps> = ({
  value,
  onChange,
  error,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Property Address *
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your property address (e.g., 123 Main St, City, State 12345)"
        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <p className="text-xs text-gray-500">
        💡 Tip: Include street number, street name, city, state, and ZIP code for best results
      </p>
    </div>
  );
};
