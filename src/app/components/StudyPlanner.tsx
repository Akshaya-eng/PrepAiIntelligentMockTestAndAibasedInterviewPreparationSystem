import { Navigation } from './Navigation';
import { Calendar, Clock, Target, Plus, CheckCircle, Circle, Brain, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function StudyPlanner() {
  const [selectedDay, setSelectedDay] = useState('Mon');

  const schedule = {
    Mon: [
      { time: '09:00 AM', duration: '2h', subject: 'Mathematics', topic: 'Calculus - Derivatives', completed: true },
      { time: '02:00 PM', duration: '1.5h', subject: 'Physics', topic: 'Mechanics - Motion', completed: true },
      { time: '05:00 PM', duration: '1h', subject: 'Chemistry', topic: 'Organic Chemistry', completed: false },
    ],
    Tue: [
      { time: '10:00 AM', duration: '2h', subject: 'English', topic: 'Essay Writing', completed: false },
      { time: '01:00 PM', duration: '2h', subject: 'Mathematics', topic: 'Integration', completed: false },
      { time: '04:00 PM', duration: '1h', subject: 'AI Tutor Session', topic: 'Q&A Review', completed: false },
    ],
    Wed: [
      { time: '09:00 AM', duration: '3h', subject: 'Mock Test', topic: 'JEE Main Practice', completed: false },
      { time: '03:00 PM', duration: '1.5h', subject: 'Biology', topic: 'Cell Structure', completed: false },
    ],
    Thu: [
      { time: '10:00 AM', duration: '2h', subject: 'Physics', topic: 'Electromagnetism', completed: false },
      { time: '02:00 PM', duration: '2h', subject: 'Chemistry', topic: 'Chemical Bonding', completed: false },
      { time: '05:00 PM', duration: '1h', subject: 'Mock Test Review', topic: 'Error Analysis', completed: false },
    ],
    Fri: [
      { time: '09:00 AM', duration: '2h', subject: 'Mathematics', topic: 'Probability', completed: false },
      { time: '12:00 PM', duration: '1.5h', subject: 'English', topic: 'Reading Comprehension', completed: false },
      { time: '04:00 PM', duration: '2h', subject: 'AI Interview Practice', topic: 'Technical Round', completed: false },
    ],
    Sat: [
      { time: '10:00 AM', duration: '3h', subject: 'Full Mock Test', topic: 'Complete Practice', completed: false },
      { time: '03:00 PM', duration: '2h', subject: 'Review Session', topic: 'Week Review', completed: false },
    ],
    Sun: [
      { time: '11:00 AM', duration: '2h', subject: 'Weak Areas', topic: 'Focused Practice', completed: false },
      { time: '03:00 PM', duration: '1h', subject: 'Next Week Planning', topic: 'Goal Setting', completed: false },
    ],
  };

  const stats = [
    { icon: Clock, label: 'This Week', value: '24h', color: 'from-purple-500 to-purple-600' },
    { icon: Target, label: 'Completed', value: '65%', color: 'from-blue-500 to-blue-600' },
    { icon: TrendingUp, label: 'Streak', value: '12 days', color: 'from-violet-500 to-violet-600' },
    { icon: CheckCircle, label: 'Tasks Done', value: '18/28', color: 'from-indigo-500 to-indigo-600' },
  ];

  const upcomingMilestones = [
    { date: 'Jun 10', title: 'JEE Main Exam', daysLeft: 6, priority: 'high' },
    { date: 'Jun 15', title: 'Mock Test Series', daysLeft: 11, priority: 'medium' },
    { date: 'Jun 20', title: 'Monthly Assessment', daysLeft: 16, priority: 'medium' },
  ];

  const dailyTasks = schedule[selectedDay as keyof typeof schedule] || [];

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Study Planner</h1>
            <p className="text-gray-400">AI-powered personalized study schedule</p>
          </div>
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-500/30 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span>Add Task</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar & Schedule */}
          <div className="lg:col-span-2 space-y-6">
            {/* Week Selector */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">This Week</h3>
                <div className="text-sm text-gray-400">June 1-7, 2026</div>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map((day) => {
                  const daySchedule = schedule[day as keyof typeof schedule] || [];
                  const completedCount = daySchedule.filter(t => t.completed).length;
                  const totalCount = daySchedule.length;
                  const isSelected = selectedDay === day;

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`p-4 rounded-xl transition-all ${
                        isSelected
                          ? 'bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg'
                          : 'bg-white/5 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      <div className="text-xs text-gray-400 mb-1">{day}</div>
                      <div className="text-sm font-semibold mb-2">
                        {completedCount}/{totalCount}
                      </div>
                      <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-400 rounded-full transition-all"
                          style={{ width: `${(completedCount / totalCount) * 100}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Daily Schedule */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">{selectedDay}'s Schedule</h3>
                <span className="text-sm text-gray-400">
                  {dailyTasks.filter(t => t.completed).length} of {dailyTasks.length} completed
                </span>
              </div>

              <div className="space-y-3">
                {dailyTasks.map((task, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border transition-all ${
                      task.completed
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <button className={`mt-1 ${task.completed ? 'text-green-400' : 'text-gray-400'}`}>
                        {task.completed ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <Circle className="w-6 h-6" />
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className={`font-semibold mb-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                              {task.subject}
                            </div>
                            <div className="text-sm text-gray-400">{task.topic}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{task.time}</div>
                            <div className="text-xs text-gray-400">{task.duration}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {dailyTasks.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No tasks scheduled for this day</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Recommendations */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-5 h-5 text-purple-400" />
                <h3 className="font-semibold">AI Recommendations</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/10">
                  <div className="text-sm font-medium mb-1">Focus on Math</div>
                  <div className="text-xs text-gray-300">You're scoring 15% below your target in calculus</div>
                </div>
                <div className="p-3 rounded-lg bg-white/10">
                  <div className="text-sm font-medium mb-1">Take a Break</div>
                  <div className="text-xs text-gray-300">You've studied for 4 hours. Rest for 30 minutes</div>
                </div>
                <div className="p-3 rounded-lg bg-white/10">
                  <div className="text-sm font-medium mb-1">Mock Test Due</div>
                  <div className="text-xs text-gray-300">Complete your weekly practice test by Wednesday</div>
                </div>
              </div>
            </div>

            {/* Upcoming Milestones */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-4">Upcoming Milestones</h3>
              <div className="space-y-3">
                {upcomingMilestones.map((milestone, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border ${
                      milestone.priority === 'high'
                        ? 'bg-red-500/10 border-red-500/30'
                        : 'bg-yellow-500/10 border-yellow-500/30'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="font-medium text-sm mb-1">{milestone.title}</div>
                        <div className="text-xs text-gray-400">{milestone.date}</div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        milestone.priority === 'high'
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        {milestone.daysLeft}d left
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Insights */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="font-semibold mb-4">Study Insights</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Daily Goal</span>
                    <span className="text-sm font-medium">4.5h / 6h</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: '75%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Weekly Target</span>
                    <span className="text-sm font-medium">24h / 35h</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" style={{ width: '68%' }} />
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <div className="text-sm text-gray-400 mb-2">Most Productive Time</div>
                  <div className="font-medium">9:00 AM - 12:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
