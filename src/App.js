import React, { useState, useEffect } from 'react';
import { Volume2, ChevronRight, ChevronLeft, CheckCircle, Circle } from 'lucide-react';

const SafetyApp = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);

  const safetyLessons = [
    {
      id: 1,
      title: "Electrical Safety",
      category: "Home Safety",
      image: "⚡",
      keyPoints: [
        "Always keep hands dry before touching switches",
        "Never touch electrical outlets with wet hands",
        "Ask an adult if you see a broken wire or switch"
      ],
      practiceText: "Remember: Water + Electricity = Danger",
      color: "from-amber-400 to-orange-500"
    },
    {
      id: 2,
      title: "Road Safety",
      category: "Outdoor Safety",
      image: "🚦",
      keyPoints: [
        "Stop at the curb and look both ways",
        "Wait for the green signal before crossing",
        "Use the zebra crossing whenever available"
      ],
      practiceText: "Stop, Look, Listen, Think before you cross",
      color: "from-blue-400 to-indigo-500"
    },
    {
      id: 3,
      title: "Kitchen Safety",
      category: "Home Safety",
      image: "🍳",
      keyPoints: [
        "Hot surfaces can cause burns - stay away",
        "Sharp objects like knives are only for adults",
        "Always ask for help when you need something from the kitchen"
      ],
      practiceText: "If it's hot or sharp, keep a safe distance",
      color: "from-red-400 to-rose-500"
    },
    {
      id: 4,
      title: "Hygiene Practices",
      category: "Health Safety",
      image: "🧴",
      keyPoints: [
        "Wash hands with soap for 20 seconds",
        "Before meals and after using the restroom",
        "Cover your mouth when coughing or sneezing"
      ],
      practiceText: "Clean hands keep germs away",
      color: "from-green-400 to-emerald-500"
    },
    {
      id: 5,
      title: "Stranger Awareness",
      category: "Personal Safety",
      image: "👤",
      keyPoints: [
        "Stay close to trusted adults in public places",
        "Don't accept things from people you don't know",
        "It's okay to say 'No' if something feels wrong"
      ],
      practiceText: "Your safety matters most - stay with trusted people",
      color: "from-purple-400 to-violet-500"
    },
    {
      id: 6,
      title: "Medicine Safety",
      category: "Health Safety",
      image: "💊",
      keyPoints: [
        "Medicine is not candy or food",
        "Only take medicine given by parents or doctors",
        "Never share your medicine with others"
      ],
      practiceText: "Medicine helps when used correctly by adults",
      color: "from-pink-400 to-rose-500"
    },
    {
      id: 7,
      title: "Vehicle Safety",
      category: "Travel Safety",
      image: "🚗",
      keyPoints: [
        "Always wear your seatbelt in the car",
        "Sit in the back seat if you're under 12",
        "Wait for the vehicle to stop completely before getting out"
      ],
      practiceText: "Buckle up every trip, every time",
      color: "from-cyan-400 to-blue-500"
    },
    {
      id: 8,
      title: "Door Safety",
      category: "Home Safety",
      image: "🚪",
      keyPoints: [
        "Don't open the door without checking with an adult",
        "Use the peephole to see who is outside",
        "Keep the door locked when home alone"
      ],
      practiceText: "Always check with a trusted adult first",
      color: "from-teal-400 to-cyan-500"
    },
    {
      id: 9,
      title: "Water Safety",
      category: "Outdoor Safety",
      image: "🏊",
      keyPoints: [
        "Always swim with adult supervision",
        "Stay in designated swimming areas",
        "Wear a life jacket if you're not a strong swimmer"
      ],
      practiceText: "Water is fun when we follow safety rules",
      color: "from-sky-400 to-blue-500"
    },
    {
      id: 10,
      title: "Fire Safety",
      category: "Emergency",
      image: "🔥",
      keyPoints: [
        "Stay away from matches, lighters, and candles",
        "If there's smoke, stay low and go",
        "Know your home's emergency exits"
      ],
      practiceText: "In case of fire: Get out, stay out, call for help",
      color: "from-orange-400 to-red-500"
    }
  ];

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      utterance.volume = 1;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakLesson = () => {
    const lesson = safetyLessons[currentIndex];
    const fullText = `${lesson.title}. ${lesson.keyPoints.join('. ')}. ${lesson.practiceText}`;
    speak(fullText);
  };

  const handleNext = () => {
    if (currentIndex < safetyLessons.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const markComplete = () => {
    if (!completedLessons.includes(currentIndex)) {
      setCompletedLessons([...completedLessons, currentIndex]);
    }
  };

  const currentLesson = safetyLessons[currentIndex];
  const progress = ((completedLessons.length / safetyLessons.length) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black text-white drop-shadow-lg flex items-center gap-3">
                <span className="text-5xl">🌟</span>
                My Safety Learning
                <span className="text-5xl">🌟</span>
              </h1>
              <p className="text-white text-lg mt-2 font-semibold">Let's Learn to Stay Safe!</p>
            </div>
            <div className="text-right bg-white rounded-2xl px-6 py-3 shadow-lg">
              <div className="text-sm text-slate-600 mb-1 font-semibold">My Progress</div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <span className="text-lg font-bold text-slate-700">{progress}%</span>
              </div>
              <div className="text-xs text-slate-600 mt-1">
                {completedLessons.length} of {safetyLessons.length} completed! 🎉
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Sidebar - Lesson Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border-4 border-purple-200 p-5">
              <h3 className="text-2xl font-black text-purple-600 mb-4 flex items-center gap-2">
                <span className="text-3xl">📚</span>
                Choose a Lesson
              </h3>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {safetyLessons.map((lesson, idx) => (
                  <button
                    key={lesson.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-full text-left p-4 rounded-xl transition-all transform hover:scale-105 ${
                      currentIndex === idx
                        ? 'bg-gradient-to-r ' + lesson.color + ' text-white shadow-lg scale-105'
                        : 'bg-gradient-to-r from-slate-50 to-slate-100 text-slate-700 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{lesson.image}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-base font-bold truncate">{lesson.title}</div>
                        <div className={`text-xs ${currentIndex === idx ? 'text-white/90' : 'text-slate-500'} font-medium`}>
                          {lesson.category}
                        </div>
                      </div>
                      {completedLessons.includes(idx) && (
                        <div className="flex-shrink-0">
                          <CheckCircle size={22} className={currentIndex === idx ? 'text-white' : 'text-green-500'} fill={currentIndex === idx ? 'white' : 'currentColor'} />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Lesson Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border-4 border-purple-200 overflow-hidden">
              
              {/* Lesson Header */}
              <div className={`bg-gradient-to-r ${currentLesson.color} p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 text-9xl opacity-20">{currentLesson.image}</div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-base font-bold bg-white/20 px-4 py-2 rounded-full">{currentLesson.category}</span>
                    <span className="text-base font-bold bg-white/20 px-4 py-2 rounded-full">
                      Lesson {currentIndex + 1} of {safetyLessons.length}
                    </span>
                  </div>
                  <h2 className="text-4xl font-black">{currentLesson.title}</h2>
                </div>
              </div>

              {/* Visual Content */}
              <div className="p-8">
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${currentLesson.color} rounded-full blur-3xl opacity-30 animate-pulse`}></div>
                    <div className="relative text-9xl transform hover:scale-110 transition-transform duration-300" style={{ fontSize: '180px', lineHeight: '1' }}>
                      {currentLesson.image}
                    </div>
                  </div>
                </div>

                {/* Key Points */}
                <div className="mb-8">
                  <h3 className="text-2xl font-black text-slate-800 mb-5 flex items-center gap-2">
                    <span className="text-3xl">✨</span>
                    What You Need to Know:
                  </h3>
                  <div className="space-y-4">
                    {currentLesson.keyPoints.map((point, idx) => (
                      <div key={idx} className={`flex items-start gap-4 bg-gradient-to-r ${currentLesson.color} bg-opacity-10 p-5 rounded-2xl border-2 border-transparent hover:border-purple-300 transition-all`}>
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${currentLesson.color} flex items-center justify-center flex-shrink-0 text-white font-black text-xl shadow-lg`}>
                          {idx + 1}
                        </div>
                        <p className="text-xl text-slate-800 leading-relaxed font-medium pt-1">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practice Text */}
                <div className={`bg-gradient-to-r ${currentLesson.color} rounded-2xl p-6 mb-8 shadow-lg`}>
                  <div className="flex items-start gap-4">
                    <span className="text-5xl">💡</span>
                    <div>
                      <h4 className="font-black text-white text-xl mb-2">Remember This!</h4>
                      <p className="text-xl text-white font-bold">{currentLesson.practiceText}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mb-6">
                  <button
                    onClick={speakLesson}
                    className={`flex-1 bg-gradient-to-r ${currentLesson.color} text-white font-black py-5 px-8 rounded-2xl flex items-center justify-center gap-3 hover:shadow-2xl transition-all transform hover:scale-105 text-xl`}
                  >
                    <Volume2 size={28} className={isPlaying ? 'animate-pulse' : ''} />
                    {isPlaying ? '🎵 Playing...' : '🔊 Listen to Lesson'}
                  </button>
                  <button
                    onClick={markComplete}
                    className={`px-8 py-5 rounded-2xl font-black transition-all transform hover:scale-105 text-lg ${
                      completedLessons.includes(currentIndex)
                        ? 'bg-green-400 text-white shadow-lg'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {completedLessons.includes(currentIndex) ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle size={28} />
                        <span>Done! ✅</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Circle size={28} />
                        <span>Mark Done</span>
                      </div>
                    )}
                  </button>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center pt-6 border-t-4 border-purple-100">
                  <button
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                    className={`flex items-center gap-2 px-6 py-4 rounded-xl font-bold transition-all transform hover:scale-105 text-lg ${
                      currentIndex === 0
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-lg'
                    }`}
                  >
                    <ChevronLeft size={24} />
                    Previous
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={currentIndex === safetyLessons.length - 1}
                    className={`flex items-center gap-2 px-6 py-4 rounded-xl font-bold transition-all transform hover:scale-105 text-lg ${
                      currentIndex === safetyLessons.length - 1
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white shadow-lg'
                    }`}
                  >
                    Next
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SafetyApp;