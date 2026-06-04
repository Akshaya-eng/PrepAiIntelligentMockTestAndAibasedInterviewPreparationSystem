import { useState } from 'react';
import { Navigation } from './Navigation';
import { Clock, Flag, BookOpen, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

const questions = [
  {
    id: 1,
    subject: 'Mathematics',
    question: 'What is the derivative of f(x) = x³ + 2x² - 5x + 3?',
    options: ['3x² + 4x - 5', '3x² + 2x - 5', 'x² + 4x - 5', '3x³ + 4x² - 5x'],
    correct: 0,
  },
  {
    id: 2,
    subject: 'Physics',
    question: 'What is the SI unit of electric current?',
    options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
    correct: 1,
  },
  {
    id: 3,
    subject: 'Chemistry',
    question: 'What is the atomic number of Carbon?',
    options: ['4', '6', '8', '12'],
    correct: 1,
  },
  {
    id: 4,
    subject: 'Mathematics',
    question: 'Solve for x: 2x + 5 = 15',
    options: ['x = 5', 'x = 10', 'x = 7.5', 'x = 20'],
    correct: 0,
  },
  {
    id: 5,
    subject: 'Physics',
    question: 'What is the speed of light in vacuum?',
    options: ['3 × 10⁸ m/s', '3 × 10⁶ m/s', '3 × 10¹⁰ m/s', '3 × 10⁴ m/s'],
    correct: 0,
  },
];

export function MockTestInterface() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(1800);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex });
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) correct++;
    });
    return (correct / questions.length) * 100;
  };

  if (isSubmitted) {
    const score = calculateScore();
    return (
      <div className="min-h-screen text-white">
        <Navigation />
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Test Completed!</h1>
            <p className="text-gray-400">Great job! Here are your results</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                {score.toFixed(0)}%
              </div>
              <div className="text-gray-400">Overall Score</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">
                {Object.keys(answers).filter((k) => answers[parseInt(k)] === questions[parseInt(k)].correct).length}
              </div>
              <div className="text-gray-400">Correct Answers</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
              <div className="text-4xl font-bold text-red-400 mb-2">
                {questions.length - Object.keys(answers).filter((k) => answers[parseInt(k)] === questions[parseInt(k)].correct).length}
              </div>
              <div className="text-gray-400">Incorrect</div>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 mb-6">
            <h3 className="text-xl font-semibold mb-6">Answer Review</h3>
            <div className="space-y-4">
              {questions.map((q, idx) => {
                const userAnswer = answers[idx];
                const isCorrect = userAnswer === q.correct;
                return (
                  <div key={q.id} className={`p-4 rounded-xl border ${
                    isCorrect ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'
                  }`}>
                    <div className="flex items-start gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                        isCorrect ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        {idx + 1}
                      </span>
                      <div className="flex-1">
                        <div className="font-medium mb-2">{q.question}</div>
                        <div className="text-sm text-gray-400">
                          Your answer: {q.options[userAnswer] || 'Not answered'} {isCorrect ? '✓' : '✗'}
                        </div>
                        {!isCorrect && (
                          <div className="text-sm text-green-400 mt-1">
                            Correct answer: {q.options[q.correct]}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all"
            >
              Take Another Test
            </button>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-gray-400">Question</div>
              <div className="text-xl font-bold">{currentQuestion + 1} / {questions.length}</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-gray-400">Time Left</div>
              <div className="text-xl font-bold">{formatTime(timeLeft)}</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center">
              <Flag className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-gray-400">Answered</div>
              <div className="text-xl font-bold">{Object.keys(answers).length} / {questions.length}</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Question Panel */}
          <div className="lg:col-span-3 space-y-6">
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 rounded-lg bg-purple-500/20 text-purple-300 text-sm">
                  {questions[currentQuestion].subject}
                </span>
                <span className="text-sm text-gray-400">Question {currentQuestion + 1}</span>
              </div>

              <h2 className="text-2xl font-semibold mb-8">{questions[currentQuestion].question}</h2>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full p-4 rounded-xl text-left transition-all ${
                      answers[currentQuestion] === idx
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 border-transparent'
                        : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQuestion] === idx ? 'border-white' : 'border-gray-400'
                      }`}>
                        {answers[currentQuestion] === idx && (
                          <div className="w-3 h-3 rounded-full bg-white" />
                        )}
                      </div>
                      <span>{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                <button
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous
                </button>

                {currentQuestion === questions.length - 1 ? (
                  <button
                    onClick={() => setIsSubmitted(true)}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 transition-all"
                  >
                    Submit Test
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
                  >
                    Next
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Navigator */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 h-fit">
            <h3 className="font-semibold mb-4">Questions</h3>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentQuestion(idx)}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                    idx === currentQuestion
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600'
                      : answers[idx] !== undefined
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gradient-to-r from-purple-600 to-blue-600" />
                <span className="text-gray-400">Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-500/20 border border-green-500/30" />
                <span className="text-gray-400">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-white/5 border border-white/10" />
                <span className="text-gray-400">Not Answered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
