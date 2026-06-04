import { Link } from 'react-router';
import {
  Brain, BookOpen, Target, MessageSquare, FileText, Video,
  Trophy, Calendar, TrendingUp, Clock, Zap, Award
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Navigation } from './Navigation';

const performanceData = [
  { name: 'Mon', score: 75 },
  { name: 'Tue', score: 82 },
  { name: 'Wed', score: 78 },
  { name: 'Thu', score: 88 },
  { name: 'Fri', score: 92 },
  { name: 'Sat', score: 85 },
  { name: 'Sun', score: 90 },
];

const subjectData = [
  { subject: 'Math', score: 85 },
  { subject: 'Physics', score: 78 },
  { subject: 'Chemistry', score: 92 },
  { subject: 'English', score: 88 },
];

export function StudentDashboard() {
  const stats = [
    { icon: Target, label: 'Tests Completed', value: '47', change: '+12%', color: 'from-purple-500 to-purple-600' },
    { icon: Trophy, label: 'Current Rank', value: '#124', change: '↑15', color: 'from-blue-500 to-blue-600' },
    { icon: Clock, label: 'Study Hours', value: '127h', change: '+8h', color: 'from-violet-500 to-violet-600' },
    { icon: Award, label: 'Avg. Score', value: '85%', change: '+5%', color: 'from-indigo-500 to-indigo-600' },
  ];

  const quickActions = [
    { icon: Target, title: 'Take Mock Test', desc: 'Start a new practice exam', link: '/mock-test', gradient: 'from-purple-500/20 to-blue-500/20' },
    { icon: MessageSquare, title: 'AI Tutor', desc: 'Get instant help', link: '/ai-tutor', gradient: 'from-blue-500/20 to-violet-500/20' },
    { icon: FileText, title: 'Resume Analyzer', desc: 'Improve your resume', link: '/resume-analyzer', gradient: 'from-violet-500/20 to-purple-500/20' },
    { icon: Video, title: 'AI Interview', desc: 'Practice interviews', link: '/ai-interview', gradient: 'from-indigo-500/20 to-blue-500/20' },
  ];

  const recentTests = [
    { name: 'JEE Main Mock Test #12', score: 92, total: 100, date: 'Today', status: 'excellent' },
    { name: 'NEET Biology Practice', score: 85, total: 100, date: 'Yesterday', status: 'good' },
    { name: 'SAT Math Section', score: 78, total: 100, date: '2 days ago', status: 'average' },
  ];

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, Alex!</h1>
          <p className="text-gray-400">Here's your learning progress today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="px-2 py-1 rounded-lg bg-green-500/20 text-green-400 text-xs">
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Performance Chart */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold mb-1">Weekly Performance</h3>
                <p className="text-sm text-gray-400">Your score trends this week</p>
              </div>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(12px)'
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: '#8B5CF6', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Subject Performance */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <h3 className="text-xl font-semibold mb-6">Subject Scores</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={subjectData}>
                <defs>
                  <linearGradient id="subjectBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="subject" stroke="#9CA3AF" fontSize={12} />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(12px)'
                  }}
                />
                <Bar dataKey="score" fill="url(#subjectBarGradient)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {quickActions.map((action, i) => (
                <Link
                  key={i}
                  to={action.link}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${action.gradient} backdrop-blur-xl border border-white/10 hover:scale-105 transition-all group`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold mb-1">{action.title}</h4>
                  <p className="text-sm text-gray-300">{action.desc}</p>
                </Link>
              ))}
            </div>

            {/* Recent Tests */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 mt-6">
              <h3 className="text-xl font-semibold mb-4">Recent Test Results</h3>
              <div className="space-y-3">
                {recentTests.map((test, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${
                        test.status === 'excellent' ? 'from-green-500 to-emerald-500' :
                        test.status === 'good' ? 'from-blue-500 to-cyan-500' :
                        'from-yellow-500 to-orange-500'
                      } flex items-center justify-center`}>
                        <Target className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-medium">{test.name}</div>
                        <div className="text-sm text-gray-400">{test.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{test.score}%</div>
                      <div className="text-xs text-gray-400">{test.score}/{test.total}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Study Plan */}
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold">Today's Plan</h3>
              </div>
              <div className="space-y-3">
                {[
                  { time: '09:00 AM', task: 'Math Practice', duration: '1h' },
                  { time: '11:00 AM', task: 'Physics Mock Test', duration: '2h' },
                  { time: '02:00 PM', task: 'Chemistry Review', duration: '1.5h' },
                  { time: '05:00 PM', task: 'AI Tutor Session', duration: '30m' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                    <div>
                      <div className="font-medium text-sm">{item.task}</div>
                      <div className="text-xs text-gray-400">{item.time}</div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-300">
                      {item.duration}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                to="/study-planner"
                className="mt-4 w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-center block text-sm"
              >
                View Full Schedule
              </Link>
            </div>

            {/* Achievements */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl font-semibold">Achievements</h3>
              </div>
              <div className="space-y-3">
                {[
                  { icon: '🏆', title: '7 Day Streak', desc: 'Keep going!' },
                  { icon: '🎯', title: 'Perfect Score', desc: 'Math Test #10' },
                  { icon: '⚡', title: 'Fast Learner', desc: '50 tests completed' },
                ].map((achievement, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div>
                      <div className="font-medium text-sm">{achievement.title}</div>
                      <div className="text-xs text-gray-400">{achievement.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
