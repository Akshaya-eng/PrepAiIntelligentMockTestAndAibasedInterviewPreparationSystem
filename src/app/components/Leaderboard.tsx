import { Navigation } from './Navigation';
import { Trophy, Medal, Crown, TrendingUp, Target, Zap, Award, Star } from 'lucide-react';

const topStudents = [
  {
    rank: 1,
    name: 'Sarah Chen',
    avatar: '👩‍🎓',
    score: 9850,
    tests: 156,
    accuracy: 96,
    streak: 45,
    badges: ['🏆', '⚡', '🔥', '💎'],
  },
  {
    rank: 2,
    name: 'James Wilson',
    avatar: '👨‍💼',
    score: 9720,
    tests: 142,
    accuracy: 94,
    streak: 38,
    badges: ['🏆', '⚡', '🔥'],
  },
  {
    rank: 3,
    name: 'Priya Sharma',
    avatar: '👩‍🔬',
    score: 9580,
    tests: 138,
    accuracy: 93,
    streak: 32,
    badges: ['🏆', '⚡'],
  },
  {
    rank: 4,
    name: 'Alex Kim',
    avatar: '👨‍💻',
    score: 9420,
    tests: 134,
    accuracy: 91,
    streak: 28,
    badges: ['🏆'],
  },
  {
    rank: 5,
    name: 'Maria Garcia',
    avatar: '👩‍🎨',
    score: 9280,
    tests: 129,
    accuracy: 90,
    streak: 25,
    badges: ['⚡', '🔥'],
  },
  {
    rank: 6,
    name: 'David Lee',
    avatar: '👨‍🎓',
    score: 9150,
    tests: 125,
    accuracy: 89,
    streak: 22,
    badges: ['⚡'],
  },
  {
    rank: 7,
    name: 'Emma Brown',
    avatar: '👩‍💼',
    score: 9020,
    tests: 121,
    accuracy: 88,
    streak: 20,
    badges: ['🔥'],
  },
  {
    rank: 8,
    name: 'Ryan Patel',
    avatar: '👨‍🔬',
    score: 8890,
    tests: 118,
    accuracy: 87,
    streak: 18,
    badges: [],
  },
  {
    rank: 9,
    name: 'Sophie Taylor',
    avatar: '👩‍🏫',
    score: 8760,
    tests: 115,
    accuracy: 86,
    streak: 15,
    badges: [],
  },
  {
    rank: 10,
    name: 'Lucas Martinez',
    avatar: '👨‍🎨',
    score: 8640,
    tests: 112,
    accuracy: 85,
    streak: 12,
    badges: [],
  },
];

const categories = [
  { name: 'Overall', icon: Trophy },
  { name: 'Mathematics', icon: Target },
  { name: 'Physics', icon: Zap },
  { name: 'Chemistry', icon: Award },
  { name: 'This Week', icon: TrendingUp },
  { name: 'This Month', icon: Star },
];

export function Leaderboard() {
  const currentUser = {
    rank: 124,
    name: 'Alex Johnson (You)',
    avatar: '👤',
    score: 7250,
    tests: 85,
    accuracy: 82,
    streak: 12,
  };

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Leaderboard</h1>
          <p className="text-gray-400">Compete with top learners globally</p>
        </div>

        {/* Your Rank Card */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="text-5xl">{currentUser.avatar}</div>
              <div>
                <div className="text-2xl font-bold mb-1">{currentUser.name}</div>
                <div className="flex items-center gap-4 text-sm text-gray-300">
                  <span>Rank #{currentUser.rank}</span>
                  <span>•</span>
                  <span>{currentUser.tests} Tests</span>
                  <span>•</span>
                  <span>{currentUser.accuracy}% Accuracy</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {currentUser.score.toLocaleString()}
              </div>
              <div className="text-sm text-gray-400">Total Points</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Leaderboard */}
          <div className="lg:col-span-3">
            {/* Category Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {categories.map((category, idx) => (
                <button
                  key={idx}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                    idx === 0
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                      : 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300'
                  }`}
                >
                  <category.icon className="w-4 h-4" />
                  <span className="text-sm">{category.name}</span>
                </button>
              ))}
            </div>

            {/* Top 3 Podium */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {/* 2nd Place */}
              <div className="pt-8">
                <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
                  <div className="text-5xl mb-3">{topStudents[1].avatar}</div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center mx-auto mb-3">
                    <Medal className="w-6 h-6 text-white" />
                  </div>
                  <div className="font-bold mb-1">{topStudents[1].name}</div>
                  <div className="text-2xl font-bold text-gray-400 mb-2">{topStudents[1].score.toLocaleString()}</div>
                  <div className="flex justify-center gap-1">
                    {topStudents[1].badges.map((badge, i) => (
                      <span key={i} className="text-lg">{badge}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 1st Place */}
              <div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl border border-yellow-500/30 text-center relative">
                  <Crown className="w-8 h-8 text-yellow-400 absolute -top-4 left-1/2 -translate-x-1/2" />
                  <div className="text-6xl mb-3">{topStudents[0].avatar}</div>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-yellow-500/50">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <div className="font-bold mb-1">{topStudents[0].name}</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                    {topStudents[0].score.toLocaleString()}
                  </div>
                  <div className="flex justify-center gap-1">
                    {topStudents[0].badges.map((badge, i) => (
                      <span key={i} className="text-lg">{badge}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3rd Place */}
              <div className="pt-12">
                <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
                  <div className="text-5xl mb-3">{topStudents[2].avatar}</div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mx-auto mb-3">
                    <Medal className="w-6 h-6 text-white" />
                  </div>
                  <div className="font-bold mb-1">{topStudents[2].name}</div>
                  <div className="text-2xl font-bold text-orange-400 mb-2">{topStudents[2].score.toLocaleString()}</div>
                  <div className="flex justify-center gap-1">
                    {topStudents[2].badges.map((badge, i) => (
                      <span key={i} className="text-lg">{badge}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Rest of Leaderboard */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="space-y-2">
                {topStudents.slice(3).map((student) => (
                  <div
                    key={student.rank}
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-8 text-center font-bold text-gray-400">#{student.rank}</div>
                        <div className="text-3xl">{student.avatar}</div>
                        <div className="flex-1">
                          <div className="font-semibold mb-1">{student.name}</div>
                          <div className="flex items-center gap-3 text-sm text-gray-400">
                            <span>{student.tests} tests</span>
                            <span>•</span>
                            <span>{student.accuracy}% accuracy</span>
                            <span>•</span>
                            <span>🔥 {student.streak} days</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{student.score.toLocaleString()}</div>
                        <div className="flex gap-1 justify-end mt-1">
                          {student.badges.map((badge, i) => (
                            <span key={i}>{badge}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-4">Achievement Badges</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">🏆</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Champion</div>
                      <div className="text-xs text-gray-400">Top 10 rank</div>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">⚡</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Speed Master</div>
                      <div className="text-xs text-gray-400">Complete 100 tests</div>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">🔥</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">On Fire</div>
                      <div className="text-xs text-gray-400">30-day streak</div>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">💎</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Perfect Score</div>
                      <div className="text-xs text-gray-400">10 perfect tests</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Challenge */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-4">Weekly Challenge</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/10">
                  <div className="text-sm font-medium mb-1">Complete 15 Tests</div>
                  <div className="text-xs text-gray-300 mb-2">8 / 15 completed</div>
                  <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: '53%' }} />
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/10">
                  <div className="text-sm font-medium mb-1">Maintain Streak</div>
                  <div className="text-xs text-gray-300 mb-2">12 / 7 days ✓</div>
                  <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Rank Progress */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-4">Rank Progress</h3>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold mb-1">#{currentUser.rank}</div>
                <div className="text-sm text-gray-400">Current Rank</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Next Rank:</span>
                  <span className="font-medium">#{currentUser.rank - 1}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Points Needed:</span>
                  <span className="font-medium text-purple-400">+95</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Avg per Test:</span>
                  <span className="font-medium">{Math.round(currentUser.score / currentUser.tests)} pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
