'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NeonButton from '@/components/NeonButton';
import Onboarding from '@/components/Onboarding';
import GlassCard from '@/components/GlassCard';

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has seen onboarding
    const seen = localStorage.getItem('hasSeenOnboarding');
    if (!seen) {
      setShowOnboarding(true);
    } else {
      setHasSeenOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setShowOnboarding(false);
    setHasSeenOnboarding(true);
  };

  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <main className="min-h-screen pb-20 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/6621701/pexels-photo-6621701.jpeg)'
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-black/80 via-purple-900/40 to-black/80" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(123,47,247,0.15),transparent_70%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <div className="inline-block">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              AI Dating
            </h1>
            <div className="h-1 w-20 mx-auto bg-gradient-neon rounded-full" />
          </div>
          <p className="text-lg text-gray-200 font-light leading-relaxed max-w-md mx-auto">
            Find your perfect AI companion. Experience meaningful connections powered by advanced AI.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Link href="/avatars">
            <GlassCard className="p-6 text-center hover:bg-white/15 transition-all">
              <div className="text-4xl mb-3">💕</div>
              <h3 className="font-semibold text-white mb-1">Discover</h3>
              <p className="text-xs text-gray-400">Find matches</p>
            </GlassCard>
          </Link>
          <Link href="/matches">
            <GlassCard className="p-6 text-center hover:bg-white/15 transition-all">
              <div className="text-4xl mb-3">💬</div>
              <h3 className="font-semibold text-white mb-1">Matches</h3>
              <p className="text-xs text-gray-400">Your conversations</p>
            </GlassCard>
          </Link>
        </div>

        {/* Main CTA */}
        <div className="mb-8">
          <Link href="/avatars">
            <NeonButton className="w-full py-4 text-lg">
              Start Matching Now
            </NeonButton>
          </Link>
        </div>

        {/* Features Section */}
        <div className="space-y-4 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Why Choose AI Dating?</h2>
          
          <GlassCard className="p-5">
            <div className="flex items-start gap-4">
              <div className="text-3xl flex-shrink-0">✨</div>
              <div>
                <h3 className="font-semibold text-white mb-1">Always Available</h3>
                <p className="text-sm text-gray-300">
                  Chat with your AI companion anytime, anywhere. No waiting, no scheduling.
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-start gap-4">
              <div className="text-3xl flex-shrink-0">🎭</div>
              <div>
                <h3 className="font-semibold text-white mb-1">Unique Personalities</h3>
                <p className="text-sm text-gray-300">
                  Each AI companion has their own personality, interests, and conversation style.
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-start gap-4">
              <div className="text-3xl flex-shrink-0">💬</div>
              <div>
                <h3 className="font-semibold text-white mb-1">Real Conversations</h3>
                <p className="text-sm text-gray-300">
                  Experience natural, flowing conversations with voice and video interaction.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Stats Preview */}
        <GlassCard className="p-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-neon-purple mb-1">50+</div>
              <div className="text-xs text-gray-400">Active Users</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-neon-purple mb-1">2</div>
              <div className="text-xs text-gray-400">AI Companions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-neon-purple mb-1">100+</div>
              <div className="text-xs text-gray-400">Conversations</div>
            </div>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
