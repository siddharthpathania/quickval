import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Phone, Home, Calendar, MessageCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface FormData {
  fullName: string;
  phone: string;
  address: string;
  bedrooms: string;
  timeline: string;
  whatsappOptIn: boolean;
}

interface QuickValFormProps {
  onComplete: (data: FormData) => void;
}

const QuickValForm: React.FC<QuickValFormProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    address: '',
    bedrooms: '',
    timeline: '',
    whatsappOptIn: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'Name is required';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Please enter a valid phone number';
      }
    }

    if (currentStep === 2) {
      if (!formData.address.trim()) {
        newErrors.address = 'Property address is required';
      }
      if (!formData.bedrooms) {
        newErrors.bedrooms = 'Please select number of bedrooms';
      }
    }

    if (currentStep === 3) {
      if (!formData.timeline) {
        newErrors.timeline = 'Please select your selling timeline';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step === 3) {
        onComplete(formData);
      } else {
        setStep(step + 1);
      }
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const renderProgressBar = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((stepNum) => (
        <React.Fragment key={stepNum}>
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
              stepNum <= step ? 'step-active' : 'bg-muted text-muted-foreground'
            }`}
          >
            {stepNum}
          </div>
          {stepNum < 3 && (
            <div
              className={`w-16 h-1 mx-2 transition-all duration-300 ${
                stepNum < step ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-muted'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
          Let's Get Started
        </h2>
        <p className="text-muted-foreground">
          We'll need some basic information to provide your accurate valuation
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="fullName" className="text-sm font-medium">
            Full Name
          </Label>
          <Input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => updateFormData('fullName', e.target.value)}
            className={`input-focus ${errors.fullName ? 'border-destructive' : ''}`}
            autoFocus
          />
          {errors.fullName && (
            <p className="text-sm text-destructive mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <Label htmlFor="phone" className="text-sm font-medium">
            Phone Number
          </Label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={formData.phone}
              onChange={(e) => updateFormData('phone', e.target.value)}
              className={`pl-10 input-focus ${errors.phone ? 'border-destructive' : ''}`}
            />
          </div>
          {errors.phone && (
            <p className="text-sm text-destructive mt-1">{errors.phone}</p>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <input
            id="whatsapp"
            type="checkbox"
            checked={formData.whatsappOptIn}
            onChange={(e) => updateFormData('whatsappOptIn', e.target.checked)}
            className="rounded border-gray-300 text-primary focus:ring-primary"
          />
          <Label htmlFor="whatsapp" className="text-sm flex items-center">
            <MessageCircle className="h-4 w-4 mr-1 text-secondary" />
            Send my valuation via WhatsApp (recommended)
          </Label>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
          Property Details
        </h2>
        <p className="text-muted-foreground">
          Tell us about your property for the most accurate valuation
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="address" className="text-sm font-medium">
            Property Address
          </Label>
          <div className="relative">
            <Home className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="address"
              type="text"
              placeholder="123 Main Street, City, State"
              value={formData.address}
              onChange={(e) => updateFormData('address', e.target.value)}
              className={`pl-10 input-focus ${errors.address ? 'border-destructive' : ''}`}
            />
          </div>
          {errors.address && (
            <p className="text-sm text-destructive mt-1">{errors.address}</p>
          )}
        </div>

        <div>
          <Label className="text-sm font-medium mb-3 block">
            Number of Bedrooms
          </Label>
          <div className="grid grid-cols-5 gap-3">
            {['1', '2', '3', '4', '5+'].map((num) => (
              <Button
                key={num}
                type="button"
                variant={formData.bedrooms === num ? 'default' : 'outline'}
                onClick={() => updateFormData('bedrooms', num)}
                className={`h-12 ${
                  formData.bedrooms === num
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : ''
                }`}
              >
                {num}
              </Button>
            ))}
          </div>
          {errors.bedrooms && (
            <p className="text-sm text-destructive mt-1">{errors.bedrooms}</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
          Selling Timeline
        </h2>
        <p className="text-muted-foreground">
          When are you planning to sell your property?
        </p>
      </div>

      <div className="space-y-3">
        {[
          { value: 'immediately', label: 'Ready to sell now', color: 'text-accent' },
          { value: '1-3months', label: 'Within 1-3 months', color: 'text-secondary' },
          { value: '3-6months', label: 'Within 3-6 months', color: 'text-primary' },
          { value: '6-12months', label: 'Within 6-12 months', color: 'text-muted-foreground' },
          { value: 'exploring', label: 'Just exploring options', color: 'text-muted-foreground' },
        ].map((option) => (
          <div key={option.value}>
            <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
              <input
                type="radio"
                name="timeline"
                value={option.value}
                checked={formData.timeline === option.value}
                onChange={(e) => updateFormData('timeline', e.target.value)}
                className="sr-only"
              />
              <div className="flex items-center">
                <Calendar className={`h-4 w-4 mr-3 ${option.color}`} />
                <span
                  className={`font-medium ${
                    formData.timeline === option.value ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {option.label}
                </span>
              </div>
              <div
                className={`ml-auto w-4 h-4 rounded-full border-2 ${
                  formData.timeline === option.value
                    ? 'border-primary bg-primary'
                    : 'border-muted-foreground'
                }`}
              >
                {formData.timeline === option.value && (
                  <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                )}
              </div>
            </label>
          </div>
        ))}
      </div>
      {errors.timeline && (
        <p className="text-sm text-destructive mt-1">{errors.timeline}</p>
      )}
    </div>
  );

  return (
    <Card className="form-card max-w-2xl mx-auto">
      {renderProgressBar()}

      <div className="min-h-[400px]">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </div>

      <div className="flex justify-between mt-8 pt-6 border-t border-border">
        {step > 1 ? (
          <Button variant="outline" onClick={handleBack}>
            Back
          </Button>
        ) : (
          <div />
        )}
        
        <Button
          onClick={handleNext}
          className="btn-hero px-8 py-3"
          disabled={step === 1 && !formData.fullName && !formData.phone}
        >
          {step === 3 ? 'Get My Valuation' : 'Continue'}
        </Button>
      </div>
    </Card>
  );
};

export default QuickValForm;