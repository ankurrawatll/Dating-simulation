'use client';

import Link from 'next/link';
import NeonButton from '@/components/NeonButton';
import GlassCard from '@/components/GlassCard';

const matches = [
  {
    id: 'sara',
    name: 'Sara',
    age: 28,
    lastMessage: 'Hey! How are you doing today?',
    time: '2h ago',
    image: 'https://files2.heygen.ai/avatar/v3/ef3893cf0bf84411851d1f360a36462e_55310/preview_target.webp',
    unread: 2,
  },
  {
    id: 'naina',
    name: 'Naina',
    age: 26,
    lastMessage: 'I had such a great time talking with you!',
    time: '1d ago',
    image: 'https://files2.heygen.ai/avatar/v3/06fbc51909234d0996e0a0599119ad34_55880/preview_target.webp',
    unread: 0,
  },
];

export default function MatchesPage() {
  return (
    <main className="min-h-screen pb-20 relative overflow-hidden">
      {/* Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/6585846/pexels-photo-6585846.jpeg)'
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-black/85 via-purple-900/50 to-black/85" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Your Matches
          </h1>
          <p className="text-gray-300 text-sm">
            Continue your conversations
          </p>
        </div>

        {/* Matches List */}
        <div className="space-y-3">
          {matches.map((match) => (
            <Link key={match.id} href={`/talk?avatar=${match.id}`}>
              <GlassCard className="p-4 hover:bg-white/15 transition-all">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-neon-purple/50">
                      <img
                        src={match.image}
                        alt={match.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {match.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-neon-violet flex items-center justify-center">
                        <span className="text-xs font-bold text-white">{match.unread}</span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-semibold text-white">
                        {match.name}, {match.age}
                      </h3>
                      <span className="text-xs text-gray-400">{match.time}</span>
                    </div>
                    <p className="text-sm text-gray-300 truncate">
                      {match.lastMessage}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>

        {/* Empty State Message */}
        {matches.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💔</div>
            <h3 className="text-xl font-semibold text-white mb-2">No matches yet</h3>
            <p className="text-gray-400 mb-6">Start discovering AI companions to find your match!</p>
            <Link href="/avatars">
              <NeonButton>Start Discovering</NeonButton>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

