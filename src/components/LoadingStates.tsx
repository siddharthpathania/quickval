import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Search, BarChart3, Calculator, CheckCircle } from 'lucide-react';

interface LoadingStep {
  icon: React.ReactNode;
  text: string;
  duration: number;
}

interface LoadingStatesProps {
  onComplete: () => void;
}

const LoadingStates: React.FC<LoadingStatesProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps: LoadingStep[] = [
    {
      icon: <Search className="h-6 w-6" />,
      text: "Finding your property...",
      duration: 1500,
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      text: "Analyzing local market...",
      duration: 2000,
    },
    {
      icon: <Calculator className="h-6 w-6" />,
      text: "Calculating comparable sales...",
      duration: 1800,
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      text: "Preparing your valuation...",
      duration: 1200,
    },
  ];

  useEffect(() => {
    let totalTime = 0;
    const totalDuration = steps.reduce((sum, step) => sum + step.duration, 0);

    const progressInterval = setInterval(() => {
      totalTime += 50;
      const newProgress = Math.min((totalTime / totalDuration) * 100, 100);
      setProgress(newProgress);

      // Update current step based on progress
      let accumulatedTime = 0;
      for (let i = 0; i < steps.length; i++) {
        accumulatedTime += steps[i].duration;
        if (totalTime <= accumulatedTime) {
          setCurrentStep(i);
          break;
        }
      }

      if (totalTime >= totalDuration) {
        clearInterval(progressInterval);
        setTimeout(() => onComplete(), 500);
      }
    }, 50);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <Card className="form-card max-w-2xl mx-auto text-center">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
            Calculating Your Home Value
          </h2>
          <p className="text-muted-foreground text-lg">
            Our advanced algorithms are analyzing market data and comparable properties
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Current Step */}
        <div className="flex items-center justify-center space-x-4 p-6 bg-gradient-to-r from-muted/30 to-muted/20 rounded-xl">
          <div className="text-primary animate-pulse-glow">
            {steps[currentStep]?.icon}
          </div>
          <span className="text-lg font-medium text-foreground">
            {steps[currentStep]?.text}
          </span>
        </div>

        {/* All Steps List */}
        <div className="space-y-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                index <= currentStep
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground'
              }`}
            >
              <div
                className={`flex-shrink-0 transition-colors duration-300 ${
                  index < currentStep ? 'text-secondary' : index === currentStep ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {index < currentStep ? <CheckCircle className="h-5 w-5" /> : step.icon}
              </div>
              <span className={`font-medium ${index <= currentStep ? 'font-semibold' : ''}`}>
                {step.text}
              </span>
              {index < currentStep && (
                <CheckCircle className="h-4 w-4 text-secondary ml-auto" />
              )}
            </div>
          ))}
        </div>

        <div className="text-sm text-muted-foreground">
          <span className="font-medium">{Math.round(progress)}%</span> complete
        </div>
      </div>
    </Card>
  );
};

export default LoadingStates;