import { useState } from 'react';
import { Navigation } from './Navigation';
import { Upload, FileText, CheckCircle, AlertCircle, TrendingUp, Zap, Star } from 'lucide-react';

export function ResumeAnalyzer() {
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleUpload = () => {
    setTimeout(() => setIsAnalyzed(true), 1500);
  };

  const analysisResults = {
    overallScore: 78,
    sections: [
      { name: 'Contact Information', score: 95, status: 'excellent', feedback: 'Complete and professional' },
      { name: 'Professional Summary', score: 72, status: 'good', feedback: 'Could be more impactful' },
      { name: 'Work Experience', score: 85, status: 'excellent', feedback: 'Well-detailed and relevant' },
      { name: 'Education', score: 90, status: 'excellent', feedback: 'Clear and comprehensive' },
      { name: 'Skills', score: 65, status: 'needs-improvement', feedback: 'Add more technical skills' },
      { name: 'Formatting', score: 70, status: 'good', feedback: 'Good structure, minor improvements needed' },
    ],
    strengths: [
      'Clear work experience with quantifiable achievements',
      'Strong educational background',
      'Professional formatting and layout',
      'Good use of action verbs',
    ],
    improvements: [
      'Add more relevant technical skills for the role',
      'Expand professional summary with specific achievements',
      'Include measurable results in recent positions',
      'Add links to portfolio or LinkedIn profile',
      'Consider adding certifications section',
    ],
    keywords: {
      present: ['Project Management', 'Team Leadership', 'Data Analysis', 'Communication'],
      missing: ['Agile', 'Scrum', 'Python', 'SQL', 'Cloud Computing'],
    },
  };

  if (!isAnalyzed) {
    return (
      <div className="min-h-screen text-white">
        <Navigation />

        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-2">AI Resume Analyzer</h1>
            <p className="text-gray-400">Get expert AI feedback to improve your resume</p>
          </div>

          <div
            className={`relative p-12 rounded-3xl border-2 border-dashed transition-all ${
              isDragging
                ? 'border-purple-500 bg-purple-500/10'
                : 'border-white/20 bg-white/5'
            } backdrop-blur-xl`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleUpload();
            }}
          >
            <div className="text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-6">
                <Upload className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Upload Your Resume</h2>
              <p className="text-gray-400 mb-6">Drag and drop your file here or click to browse</p>
              <button
                onClick={handleUpload}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-500/30"
              >
                Select File
              </button>
              <p className="text-sm text-gray-500 mt-4">Supported formats: PDF, DOC, DOCX (Max 5MB)</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-semibold mb-2">Instant Analysis</h3>
              <p className="text-sm text-gray-400">Get AI-powered feedback in seconds</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold mb-2">Improvement Tips</h3>
              <p className="text-sm text-gray-400">Actionable suggestions to boost your resume</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-violet-400" />
              </div>
              <h3 className="font-semibold mb-2">ATS Optimization</h3>
              <p className="text-sm text-gray-400">Optimized for applicant tracking systems</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Resume Analysis Results</h1>
            <p className="text-gray-400">Here's how your resume scores</p>
          </div>
          <button
            onClick={() => setIsAnalyzed(false)}
            className="px-6 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all"
          >
            Upload New Resume
          </button>
        </div>

        {/* Overall Score */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/10 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Overall Resume Score</h2>
              <p className="text-gray-300">Your resume is performing well with room for improvement</p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {analysisResults.overallScore}
              </div>
              <div className="text-gray-400">out of 100</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Section Scores */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-semibold mb-4">Section Breakdown</h3>
            {analysisResults.sections.map((section, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      section.status === 'excellent' ? 'bg-green-500/20' :
                      section.status === 'good' ? 'bg-blue-500/20' :
                      'bg-yellow-500/20'
                    }`}>
                      {section.status === 'excellent' ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : section.status === 'good' ? (
                        <CheckCircle className="w-5 h-5 text-blue-400" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-yellow-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold">{section.name}</h4>
                      <p className="text-sm text-gray-400 mt-1">{section.feedback}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{section.score}</div>
                    <div className="text-xs text-gray-400">/ 100</div>
                  </div>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
                    style={{ width: `${section.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Strengths & Improvements */}
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <h3 className="font-semibold">Strengths</h3>
              </div>
              <ul className="space-y-2">
                {analysisResults.strengths.map((strength, idx) => (
                  <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-yellow-400" />
                <h3 className="font-semibold">Improvements</h3>
              </div>
              <ul className="space-y-2">
                {analysisResults.improvements.map((improvement, idx) => (
                  <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-yellow-400 mt-1">→</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Keywords Analysis */}
        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
          <h3 className="text-xl font-semibold mb-6">Keyword Analysis (ATS Optimization)</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm text-gray-400 mb-3">Keywords Present</h4>
              <div className="flex flex-wrap gap-2">
                {analysisResults.keywords.present.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm text-gray-400 mb-3">Recommended Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {analysisResults.keywords.missing.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-sm"
                  >
                    + {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4 justify-center">
          <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-500/30">
            Download Improved Resume
          </button>
          <button className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all">
            Get Detailed Report
          </button>
        </div>
      </div>
    </div>
  );
}
