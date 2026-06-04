import { Navigation } from './Navigation';
import { Video, Brain, TrendingUp, Clock, Star, Play, CheckCircle } from 'lucide-react';
import { BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

const skillsData = [
  { skill: 'Communication', score: 85 },
  { skill: 'Technical', score: 78 },
  { skill: 'Problem Solving', score: 92 },
  { skill: 'Leadership', score: 75 },
  { skill: 'Confidence', score: 88 },
];

const performanceData = [
  { category: 'Body Language', value: 85 },
  { category: 'Clarity', value: 78 },
  { category: 'Relevance', value: 92 },
  { category: 'Confidence', value: 88 },
  { category: 'Engagement', value: 80 },
];

export function AIInterviewDashboard() {
  const stats = [
    { icon: Video, label: 'Interviews Completed', value: '24', color: 'from-purple-500 to-purple-600' },
    { icon: TrendingUp, label: 'Avg Performance', value: '84%', color: 'from-blue-500 to-blue-600' },
    { icon: Clock, label: 'Practice Hours', value: '18h', color: 'from-violet-500 to-violet-600' },
    { icon: Star, label: 'Top Score', value: '96%', color: 'from-indigo-500 to-indigo-600' },
  ];

  const interviews = [
    {
      title: 'Software Engineer - Google',
      date: 'May 30, 2026',
      duration: '45 min',
      score: 92,
      status: 'Excellent',
      feedback: 'Strong technical answers with clear communication',
    },
    {
      title: 'Data Scientist - Meta',
      date: 'May 28, 2026',
      duration: '50 min',
      score: 85,
      status: 'Good',
      feedback: 'Good problem-solving, could improve on statistical concepts',
    },
    {
      title: 'Product Manager - Amazon',
      date: 'May 25, 2026',
      duration: '40 min',
      score: 78,
      status: 'Average',
      feedback: 'Decent responses, work on leadership examples',
    },
  ];

  const practiceTopics = [
    { title: 'Behavioral Questions', questions: 25, difficulty: 'Medium', icon: '💬' },
    { title: 'Technical Interview', questions: 40, difficulty: 'Hard', icon: '💻' },
    { title: 'Case Studies', questions: 15, difficulty: 'Hard', icon: '📊' },
    { title: 'Leadership & Culture', questions: 20, difficulty: 'Easy', icon: '👥' },
  ];

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">AI Interview Practice</h1>
          <p className="text-gray-400">Master your interviews with AI-powered feedback</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Start New Interview */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Ready for Your Next Interview?</h2>
              <p className="text-gray-300">Practice with our AI interviewer and get instant feedback</p>
            </div>
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-500/30 flex items-center gap-3 whitespace-nowrap">
              <Play className="w-5 h-5" />
              <span>Start New Interview</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Performance Charts */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="text-xl font-semibold mb-6">Skills Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={skillsData}>
                  <defs>
                    <linearGradient id="interviewSkillGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                  <Bar dataKey="score" fill="url(#interviewSkillGradient)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-5 gap-2 mt-4">
                {skillsData.map((skill, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-xs text-gray-400 mb-1">{skill.skill}</div>
                    <div className="text-lg font-bold text-purple-400">{skill.score}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Interviews */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="text-xl font-semibold mb-4">Recent Interviews</h3>
              <div className="space-y-3">
                {interviews.map((interview, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{interview.title}</h4>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          <span>{interview.date}</span>
                          <span>•</span>
                          <span>{interview.duration}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${
                          interview.score >= 90 ? 'text-green-400' :
                          interview.score >= 80 ? 'text-blue-400' :
                          'text-yellow-400'
                        }`}>
                          {interview.score}%
                        </div>
                        <div className="text-xs text-gray-400">{interview.status}</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400">{interview.feedback}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Performance Radar */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="text-xl font-semibold mb-4">Interview Performance</h3>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={performanceData}>
                  <PolarGrid stroke="#374151" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#9CA3AF' }} />
                  <Radar name="Score" dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Practice Topics */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="text-xl font-semibold mb-4">Practice Topics</h3>
              <div className="space-y-3">
                {practiceTopics.map((topic, idx) => (
                  <button
                    key={idx}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{topic.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{topic.title}</div>
                        <div className="text-xs text-gray-400">{topic.questions} questions</div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        topic.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                        topic.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {topic.difficulty}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-5 h-5 text-purple-400" />
                <h3 className="font-semibold">AI Tips</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Practice STAR method for behavioral questions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Maintain eye contact with camera</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Speak clearly and at moderate pace</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Use specific examples from experience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
