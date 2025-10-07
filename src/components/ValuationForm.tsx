import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { valuationSchema, ValuationFormData } from '@/schemas/valuationForm';
import { AddressAutocomplete } from './AddressAutocomplete';
import { calculateValuation } from '@/services/valuation';
import toast from 'react-hot-toast';

interface ValuationFormProps {
  onComplete?: (data: ValuationFormData) => void;
}

export const ValuationForm: React.FC<ValuationFormProps> = ({ onComplete }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ValuationFormData>({
    resolver: zodResolver(valuationSchema),
    defaultValues: {
      whatsappOptIn: true,
      bedrooms: 3,
      bathrooms: 2,
      propertyType: 'single_family',
      timeline: '0-3',
    },
  });

  const onSubmit = async (data: ValuationFormData) => {
    console.log('🔍 Form submitted with data:', JSON.stringify(data, null, 2));
    setIsSubmitting(true);
    try {
      toast.loading('Finding your property...', { id: 'valuation' });
      if (onComplete) {
        console.log('🔍 Calling onComplete callback');
        onComplete(data);
      } else {
        console.log('🔍 Calculating valuation directly');
        const valuation = await calculateValuation(data);
        console.log('🔍 Valuation completed:', valuation);
        toast.success('Valuation complete!', { id: 'valuation' });
        // Handle direct navigation if no parent callback
        window.location.href = `/results?id=${valuation.id}`;
      }
    } catch (error) {
      console.error('🔍 Form submission error:', error);
      toast.error('Failed to get valuation. Please try again.', { id: 'valuation' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3 font-sans">Get Your Home Valuation</h2>
              <p className="text-gray-600 text-base font-sans">Let's start with your contact information</p>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">Full Name</label>
              <input
                {...register('name')}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 font-sans"
                placeholder="Enter your full name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-2 font-medium">{errors.name.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Phone Number</label>
              <input
                {...register('phone')}
                type="tel"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 font-sans"
                placeholder="(555) 123-4567"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-2 font-medium">{errors.phone.message}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition duration-200 shadow-sm font-sans"
            >
              Continue to Property Details →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-3">Property Details</h2>
              <p className="text-slate-600 text-lg">Tell us about your property</p>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Property Address</label>
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <AddressAutocomplete
                    value={field.value || ''}
                    onChange={(address) => {
                      field.onChange(address);
                    }}
                    error={errors.address?.message}
                  />
                )}
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Property Type</label>
              <select
                {...register('propertyType')}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 font-sans"
              >
                <option value="single_family">Single Family Home</option>
                <option value="condo">Condo</option>
                <option value="townhouse">Townhouse</option>
                <option value="multi_family">Multi-Family</option>
              </select>
            </div>

            {/* Bedrooms & Bathrooms */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Bedrooms</label>
                <select
                  {...register('bedrooms', { valueAsNumber: true })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 font-sans"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Bedroom' : 'Bedrooms'}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Bathrooms</label>
                <select
                  {...register('bathrooms', { valueAsNumber: true })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 font-sans"
                >
                  {[1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(3)}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition duration-200 shadow-sm font-sans"
            >
              Continue to Timeline →
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-3">Selling Timeline</h2>
              <p className="text-slate-600 text-lg">When are you planning to sell your home?</p>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              {[
                { value: '0-3', label: 'Within 3 months', desc: 'Ready to sell soon' },
                { value: '3-6', label: '3-6 months', desc: 'Planning to sell this year' },
                { value: '6-12', label: '6-12 months', desc: 'Next year timeframe' },
                { value: '12+', label: 'More than 12 months', desc: 'Just exploring options' },
              ].map((option) => (
                <label key={option.value} className="flex items-center p-6 border-2 border-slate-200 rounded-xl cursor-pointer hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200">
                  <input
                    {...register('timeline')}
                    type="radio"
                    value={option.value}
                    className="mr-4 w-5 h-5 text-blue-600"
                  />
                  <div>
                    <div className="font-semibold text-slate-800 text-lg">{option.label}</div>
                    <div className="text-slate-500 text-sm">{option.desc}</div>
                  </div>
                </label>
              ))}
            </div>

            {/* WhatsApp Opt-in */}
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
              <label className="flex items-start cursor-pointer">
                <input
                  {...register('whatsappOptIn')}
                  type="checkbox"
                  className="mr-4 mt-1 w-5 h-5 text-green-600"
                />
                <div>
                  <div className="font-semibold text-green-800 text-lg">Get Instant Results via WhatsApp</div>
                  <div className="text-green-600 text-sm mt-1">Receive your detailed valuation report and connect with our expert realtor immediately</div>
                </div>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-700 disabled:opacity-50 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin h-6 w-6 border-2 border-white rounded-full border-t-transparent mr-3" />
                  Calculating Your Home Value...
                </span>
              ) : (
                'Get My Free Valuation →'
              )}
            </button>
          </div>
        )}

        {/* Progress */}
        <div className="flex justify-center space-x-3 mt-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-3 w-20 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-blue-600' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </form>
    </div>
  );
};
