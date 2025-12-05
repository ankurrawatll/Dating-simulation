'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import NeonButton from './NeonButton';

interface OnboardingProps {
  onComplete: () => void;
}

const onboardingSteps = [
  {
    id: 1,
    title: 'Welcome to AI Dating',
    description: 'Experience the future of conversation with AI companions who understand you',
    image: 'https://images.pexels.com/photos/853406/pexels-photo-853406.jpeg',
    gradient: 'from-purple-600/20 to-pink-600/20',
  },
  {
    id: 2,
    title: 'Choose Your Companion',
    description: 'Select from our AI avatars, each with unique personalities and interests',
    image: 'https://images.pexels.com/photos/3951883/pexels-photo-3951883.jpeg',
    gradient: 'from-blue-600/20 to-purple-600/20',
  },
  {
    id: 3,
    title: 'Start Conversations',
    description: 'Have natural, flowing conversations with voice and video interaction',
    image: 'https://images.pexels.com/photos/5086617/pexels-photo-5086617.jpeg',
    gradient: 'from-pink-600/20 to-violet-600/20',
  },
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = () => {
    handleGetStarted();
  };

  const handleGetStarted = () => {
    onComplete();
    router.push('/avatars');
  };

  const current = onboardingSteps[currentStep];

  return (
    <div className="fixed inset-0 z-[10000] bg-gradient-to-br from-gray-900 via-purple-900/50 to-gray-900">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${current.image})` }}
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${current.gradient}`} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Skip Button */}
        <div className="absolute top-8 right-8 z-20">
          <button
            onClick={handleSkip}
            className="text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            Skip
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-md space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {current.title}
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                {current.description}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {onboardingSteps.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="absolute bottom-8 left-0 right-0 px-6 pb-8 space-y-4 z-20">
          <NeonButton
            onClick={handleNext}
            className="w-full"
          >
            {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
          </NeonButton>
        </div>
      </div>
    </div>
  );
}

