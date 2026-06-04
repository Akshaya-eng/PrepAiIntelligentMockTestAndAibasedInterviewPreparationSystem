import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { StudentDashboard } from './components/StudentDashboard';
import { MockTestInterface } from './components/MockTestInterface';
import { AITutorChat } from './components/AITutorChat';
import { ResumeAnalyzer } from './components/ResumeAnalyzer';
import { AIInterviewDashboard } from './components/AIInterviewDashboard';
import { StudyPlanner } from './components/StudyPlanner';
import { Leaderboard } from './components/Leaderboard';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  return (
    <div className="dark min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/mock-test" element={<MockTestInterface />} />
          <Route path="/ai-tutor" element={<AITutorChat />} />
          <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
          <Route path="/ai-interview" element={<AIInterviewDashboard />} />
          <Route path="/study-planner" element={<StudyPlanner />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
