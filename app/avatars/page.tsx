'use client';

import { useState } from 'react';
import Link from 'next/link';
import NeonButton from '@/components/NeonButton';

const avatars = [
  {
    id: 'sara',
    name: 'Sara',
    age: 28,
    bio: 'Professional consultant who loves art and travel. Always up for deep conversations about life and dreams.',
    image: 'https://files2.heygen.ai/avatar/v3/ef3893cf0bf84411851d1f360a36462e_55310/preview_target.webp',
    interests: ['Art', 'Travel', 'Business'],
    location: 'New York, USA',
    gradient: 'from-blue-600/30 to-purple-600/30',
  },
  {
    id: 'naina',
    name: 'Naina',
    age: 26,
    bio: 'Creative soul passionate about music and cooking. Loves casual chats and making people smile.',
    image: 'https://files2.heygen.ai/avatar/v3/06fbc51909234d0996e0a0599119ad34_55880/preview_target.webp',
    interests: ['Music', 'Cooking', 'Photography'],
    location: 'London, UK',
    gradient: 'from-pink-600/30 to-violet-600/30',
  },
];

export default function AvatarsPage() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleSwipe = (newIndex: number) => {
    setSelectedIndex(newIndex);
  };

  const currentAvatar = avatars[selectedIndex];

  return (
    <main className="min-h-screen pb-20 relative overflow-hidden">
      {/* Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/9220875/pexels-photo-9220875.jpeg)'
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-black/85 via-purple-900/50 to-black/85" />

      <div className="relative z-10 w-full max-w-md mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-6 space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Discover
          </h1>
          <p className="text-gray-300 text-sm">
            Swipe to explore AI companions
          </p>
        </div>

        {/* Card Stack */}
        <div className="relative h-[600px] md:h-[700px] mb-6">
          {avatars.map((avatar, index) => {
            const isActive = index === selectedIndex;
            const offset = index - selectedIndex;
            const scale = isActive ? 1 : 0.95;
            const opacity = Math.abs(offset) > 1 ? 0 : 1 - Math.abs(offset) * 0.3;
            const zIndex = avatars.length - Math.abs(offset);

            return (
              <Link
                key={avatar.id}
                href={`/talk?avatar=${avatar.id}`}
                className={`
                  absolute inset-0 rounded-3xl overflow-hidden
                  glass-strong border-2 border-white/20
                  transition-all duration-500 ease-out
                  ${isActive ? 'cursor-pointer' : 'pointer-events-none'}
                  ${offset > 0 ? 'translate-x-4' : offset < 0 ? '-translate-x-4' : 'translate-x-0'}
                `}
                style={{
                  transform: `scale(${scale}) translateY(${Math.abs(offset) * 20}px)`,
                  opacity,
                  zIndex,
                }}
              >
                {/* Avatar Image */}
                <div className={`relative h-full bg-gradient-to-br ${avatar.gradient}`}>
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

                  {/* Profile Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-white mb-1">
                          {avatar.name}, {avatar.age}
                        </h2>
                        <p className="text-gray-300 text-sm flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {avatar.location}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-gray-200 text-sm leading-relaxed">
                      {avatar.bio}
                    </p>

                    {/* Interests */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {avatar.interests.map((interest) => (
                        <span
                          key={interest}
                          className="px-3 py-1 rounded-full glass text-xs text-white border border-white/20"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>

                    {/* CTA Badge */}
                    {isActive && (
                      <div className="pt-4 animate-fade-in">
                        <NeonButton className="w-full">
                          Start Conversation
                        </NeonButton>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {avatars.map((_, index) => (
            <button
              key={index}
              onClick={() => handleSwipe(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === selectedIndex
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to ${avatars[index].name}`}
            />
          ))}
        </div>

        {/* Quick Info */}
        <div className="text-center">
          <p className="text-sm text-gray-400">
            Showing {selectedIndex + 1} of {avatars.length} companions
          </p>
        </div>
      </div>
    </main>
  );
}
