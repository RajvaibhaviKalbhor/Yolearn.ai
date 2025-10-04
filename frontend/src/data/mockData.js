export const mockCompanions = [
  {
    id: 1,
    name: "Sage",
    type: "Academic Tutor",
    personality: "Brilliant & Supportive",
    avatar: "🎓",
    color: "from-emerald-400 to-cyan-400",
    subjects: ["Math", "Science", "Physics"],
    mood: "focused",
    level: 12,
    description: "Your genius study partner who makes complex topics crystal clear"
  },
  {
    id: 2,
    name: "Vibe",
    type: "Creative Mentor",
    personality: "Artistic & Inspiring",
    avatar: "🎨",
    color: "from-pink-400 to-rose-400",
    subjects: ["Art", "Design", "Creative Writing"],
    mood: "creative",
    level: 8,
    description: "Unleash your creativity with AI-powered artistic guidance"
  },
  {
    id: 3,
    name: "Code",
    type: "Tech Buddy",
    personality: "Logical & Patient",
    avatar: "💻",
    color: "from-blue-400 to-indigo-400",
    subjects: ["Programming", "Web Dev", "AI/ML"],
    mood: "analytical",
    level: 15,
    description: "Your coding companion from beginner to pro developer"
  },
  {
    id: 4,
    name: "Zen",
    type: "Mindfulness Coach",
    personality: "Calm & Wise",
    avatar: "🧘",
    color: "from-purple-400 to-violet-400",
    subjects: ["Meditation", "Focus", "Stress Relief"],
    mood: "peaceful",
    level: 6,
    description: "Find your inner peace and boost your learning focus"
  }
];

export const mockUserData = {
  name: "Alex",
  level: 24,
  xp: 12750,
  streak: 7,
  totalPoints: 45600,
  badges: [
    { name: "Study Streak", icon: "🔥", count: 7 },
    { name: "Quiz Master", icon: "🧠", count: 15 },
    { name: "Social Learner", icon: "👥", count: 3 },
    { name: "Creative Genius", icon: "✨", count: 8 }
  ],
  recentActivity: [
    { type: "completed", subject: "Calculus", time: "2h ago", xp: 150 },
    { type: "achievement", title: "Math Wizard", time: "5h ago", xp: 500 },
    { type: "social", action: "shared flashcards", time: "1d ago", xp: 75 },
    { type: "streak", count: 7, time: "today", xp: 100 }
  ]
};

export const mockTools = [
  {
    id: 1,
    name: "AI Flashcards",
    icon: "📚",
    description: "Generate smart flashcards from any topic",
    color: "bg-gradient-to-r from-blue-50 to-indigo-50",
    uses: 142,
    trending: true
  },
  {
    id: 2,
    name: "Study Playlist",
    icon: "🎵",
    description: "AI-curated focus music for your learning sessions",
    color: "bg-gradient-to-r from-green-50 to-emerald-50",
    uses: 89,
    trending: false
  },
  {
    id: 3,
    name: "Knowledge Reels",
    icon: "🎬",
    description: "TikTok-style explainer videos of complex topics",
    color: "bg-gradient-to-r from-pink-50 to-rose-50",
    uses: 256,
    trending: true
  },
  {
    id: 4,
    name: "Quiz Generator",
    icon: "❓",
    description: "Instant quizzes from your study material",
    color: "bg-gradient-to-r from-amber-50 to-yellow-50",
    uses: 178,
    trending: false
  },
  {
    id: 5,
    name: "AI Study Notes",
    icon: "📝",
    description: "Smart summaries and organized notes",
    color: "bg-gradient-to-r from-purple-50 to-violet-50",
    uses: 203,
    trending: true
  },
  {
    id: 6,
    name: "Meme Maker",
    icon: "😂",
    description: "Turn boring facts into shareable memes",
    color: "bg-gradient-to-r from-orange-50 to-red-50",
    uses: 67,
    trending: true
  }
];

export const mockStudySquads = [
  {
    id: 1,
    name: "Math Wizards",
    members: ["Alex", "Sam", "Jordan", "Casey"],
    subject: "Advanced Calculus",
    progress: 75,
    nextChallenge: "Integration Showdown",
    avatar: "🧮"
  },
  {
    id: 2,
    name: "Code Crusaders",
    members: ["Alex", "Taylor", "Morgan"],
    subject: "React Development",
    progress: 60,
    nextChallenge: "Component Challenge",
    avatar: "⚔️"
  }
];