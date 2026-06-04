import { Navigation } from './Navigation';
import {
  Users, BookOpen, Target, TrendingUp, DollarSign, Activity,
  UserCheck, AlertCircle, Settings, Download, Bell, Search
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const userGrowthData = [
  { month: 'Jan', users: 12400 },
  { month: 'Feb', users: 15800 },
  { month: 'Mar', users: 18200 },
  { month: 'Apr', users: 22400 },
  { month: 'May', users: 28600 },
  { month: 'Jun', users: 35200 },
];

const testActivityData = [
  { day: 'Mon', tests: 1240 },
  { day: 'Tue', tests: 1580 },
  { day: 'Wed', tests: 1820 },
  { day: 'Thu', tests: 2240 },
  { day: 'Fri', tests: 2860 },
  { day: 'Sat', tests: 2120 },
  { day: 'Sun', tests: 1650 },
];

const subscriptionData = [
  { name: 'Free', value: 45000, color: '#6366F1' },
  { name: 'Basic', value: 3800, color: '#8B5CF6' },
  { name: 'Pro', value: 1200, color: '#3B82F6' },
];

const subjectPerformance = [
  { subject: 'Math', avgScore: 78, tests: 12400 },
  { subject: 'Physics', avgScore: 72, tests: 10200 },
  { subject: 'Chemistry', avgScore: 81, tests: 9800 },
  { subject: 'English', avgScore: 85, tests: 8600 },
  { subject: 'Biology', avgScore: 76, tests: 7400 },
];

export function AdminDashboard() {
  const stats = [
    { icon: Users, label: 'Total Users', value: '50,000', change: '+12.5%', color: 'from-purple-500 to-purple-600' },
    { icon: Target, label: 'Tests Taken', value: '1.2M', change: '+18.3%', color: 'from-blue-500 to-blue-600' },
    { icon: DollarSign, label: 'Revenue', value: '$124K', change: '+23.1%', color: 'from-violet-500 to-violet-600' },
    { icon: Activity, label: 'Active Now', value: '2,847', change: '+5.2%', color: 'from-indigo-500 to-indigo-600' },
  ];

  const recentActivity = [
    { user: 'Sarah Chen', action: 'Completed JEE Mock Test', score: 96, time: '2 min ago' },
    { user: 'James Wilson', action: 'Started AI Interview Practice', score: null, time: '5 min ago' },
    { user: 'Priya Sharma', action: 'Uploaded Resume', score: null, time: '8 min ago' },
    { user: 'Alex Kim', action: 'Completed Physics Quiz', score: 88, time: '12 min ago' },
    { user: 'Maria Garcia', action: 'Used AI Tutor', score: null, time: '15 min ago' },
  ];

  const systemAlerts = [
    { type: 'warning', message: 'Server load at 82%', time: '10 min ago' },
    { type: 'info', message: 'Database backup completed', time: '1 hour ago' },
    { type: 'error', message: 'Payment gateway timeout (resolved)', time: '2 hours ago' },
  ];

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Platform overview and analytics</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
              <Settings className="w-5 h-5" />
            </button>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all flex items-center gap-2">
              <Download className="w-5 h-5" />
              <span>Export Report</span>
            </button>
          </div>
        </div>

        {/* Quick Stats */}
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

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* User Growth */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold mb-1">User Growth</h3>
                <p className="text-sm text-gray-400">Last 6 months trend</p>
              </div>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(12px)'
                  }}
                />
                <Line type="monotone" dataKey="users" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: '#8B5CF6', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Test Activity */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold mb-1">Test Activity</h3>
                <p className="text-sm text-gray-400">This week's overview</p>
              </div>
              <BookOpen className="w-5 h-5 text-blue-400" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={testActivityData}>
                <defs>
                  <linearGradient id="adminTestBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(12px)'
                  }}
                />
                <Bar dataKey="tests" fill="url(#adminTestBarGradient)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Subscription Distribution */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <h3 className="text-xl font-semibold mb-6">Subscription Plans</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={subscriptionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {subscriptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(12px)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {subscriptionData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-400">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subject Performance */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <h3 className="text-xl font-semibold mb-6">Subject Performance</h3>
            <div className="space-y-4">
              {subjectPerformance.map((subject, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{subject.subject}</span>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{subject.tests.toLocaleString()} tests</span>
                      <span className="font-bold text-white">{subject.avgScore}%</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
                      style={{ width: `${subject.avgScore}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Recent Activity</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors text-sm placeholder:text-gray-500"
                />
              </div>
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium">{activity.user}</div>
                        <div className="text-sm text-gray-400">{activity.action}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      {activity.score !== null && (
                        <div className="text-lg font-bold text-green-400 mb-1">{activity.score}%</div>
                      )}
                      <div className="text-xs text-gray-400">{activity.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Alerts */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="text-xl font-semibold mb-4">System Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-sm">API Server</span>
                  </div>
                  <span className="text-xs text-green-400">Healthy</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-sm">Database</span>
                  </div>
                  <span className="text-xs text-green-400">Healthy</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span className="text-sm">CDN</span>
                  </div>
                  <span className="text-xs text-yellow-400">High Load</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-sm">AI Services</span>
                  </div>
                  <span className="text-xs text-green-400">Healthy</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="text-xl font-semibold mb-4">Recent Alerts</h3>
              <div className="space-y-3">
                {systemAlerts.map((alert, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border ${
                      alert.type === 'error'
                        ? 'bg-red-500/10 border-red-500/30'
                        : alert.type === 'warning'
                        ? 'bg-yellow-500/10 border-yellow-500/30'
                        : 'bg-blue-500/10 border-blue-500/30'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className={`w-4 h-4 mt-0.5 ${
                        alert.type === 'error' ? 'text-red-400' :
                        alert.type === 'warning' ? 'text-yellow-400' :
                        'text-blue-400'
                      }`} />
                      <div className="flex-1">
                        <div className="text-sm font-medium mb-1">{alert.message}</div>
                        <div className="text-xs text-gray-400">{alert.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full py-2 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm text-left">
                  Manage Users
                </button>
                <button className="w-full py-2 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm text-left">
                  View Reports
                </button>
                <button className="w-full py-2 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm text-left">
                  System Settings
                </button>
                <button className="w-full py-2 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm text-left">
                  Database Backup
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
