"use client";

import { useState, useMemo } from "react";

// Personality Types
type PersonalityType = "cozy" | "nightOwl" | "healthNut" | "indulgent";

interface Personality {
  id: PersonalityType;
  name: string;
  emoji: string;
  coffee: string;
  tagline: string;
  description: string;
}

interface Answer {
  text: string;
  personality: PersonalityType;
}

interface Question {
  id: number;
  question: string;
  answers: Answer[];
}

// Personality definitions
const personalities: Record<PersonalityType, Personality> = {
  cozy: {
    id: "cozy",
    name: "Cozy Classic",
    emoji: "🐻",
    coffee: "House Blend with Oat Milk",
    tagline: "Comfort in every cup",
    description:
      "You appreciate the simple pleasures. A warm mug, a familiar flavor, and a moment of peace.",
  },
  nightOwl: {
    id: "nightOwl",
    name: "Night Owl",
    emoji: "🦉",
    coffee: "Double Espresso",
    tagline: "Fuel for the midnight hour",
    description:
      "You thrive when others sleep. Bold, intense, and always ready for one more hour of whatever you're passionate about.",
  },
  healthNut: {
    id: "healthNut",
    name: "Health Nut",
    emoji: "🐰",
    coffee: "Matcha Latte",
    tagline: "Mindful energy, naturally",
    description:
      "You're intentional about what goes into your body. Clean ingredients, balanced energy, and feeling your best.",
  },
  indulgent: {
    id: "indulgent",
    name: "Indulgent Treat",
    emoji: "🐼",
    coffee: "Salted Caramel Mocha",
    tagline: "Life's too short for boring coffee",
    description:
      "You believe coffee should be an experience. Sweet, rich, and absolutely worth every sip.",
  },
};

// Quiz questions
const questions: Question[] = [
  {
    id: 1,
    question: "It's Sunday morning. What sounds like the perfect start?",
    answers: [
      { text: "Curled up with a book and something warm", personality: "cozy" },
      { text: "Finally finishing that project I started at 2am", personality: "nightOwl" },
      { text: "A sunrise yoga session and fresh smoothie", personality: "healthNut" },
      { text: "Brunch with friends and something decadent", personality: "indulgent" },
    ],
  },
  {
    id: 2,
    question: "Pick your ideal coffee shop vibe:",
    answers: [
      { text: "Soft lighting, comfy chairs, quiet murmur", personality: "cozy" },
      { text: "24-hour spot with strong WiFi and stronger coffee", personality: "nightOwl" },
      { text: "Bright, airy, with plants everywhere", personality: "healthNut" },
      { text: "Instagram-worthy with a pastry case to die for", personality: "indulgent" },
    ],
  },
  {
    id: 3,
    question: "How do you feel about trying new things?",
    answers: [
      { text: "I have my favorites for a reason", personality: "cozy" },
      { text: "I'll try anything once... especially if it's caffeinated", personality: "nightOwl" },
      { text: "Love it, as long as it fits my values", personality: "healthNut" },
      { text: "Always! Life is an adventure", personality: "indulgent" },
    ],
  },
  {
    id: 4,
    question: "What's your relationship with mornings?",
    answers: [
      { text: "Slow and gentle - don't rush me", personality: "cozy" },
      { text: "What morning? I just stayed up", personality: "nightOwl" },
      { text: "Early bird! Best part of the day", personality: "healthNut" },
      { text: "Only good if breakfast is involved", personality: "indulgent" },
    ],
  },
  {
    id: 5,
    question: "Pick a word that resonates with you:",
    answers: [
      { text: "Comfort", personality: "cozy" },
      { text: "Intensity", personality: "nightOwl" },
      { text: "Balance", personality: "healthNut" },
      { text: "Joy", personality: "indulgent" },
    ],
  },
  {
    id: 6,
    question: "Your friend asks you to describe your ideal day off:",
    answers: [
      { text: "Nowhere to be, nothing to do, just peaceful vibes", personality: "cozy" },
      { text: "Deep dive into a passion project until dawn", personality: "nightOwl" },
      { text: "Active morning, healthy meals, early to bed", personality: "healthNut" },
      { text: "Treat myself day - spa, shopping, fancy dinner", personality: "indulgent" },
    ],
  },
];

// Shuffle function for randomizing answer order
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Quiz States
type QuizState = "start" | "question" | "results";

export default function Home() {
  const [quizState, setQuizState] = useState<QuizState>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityType, number>>({
    cozy: 0,
    nightOwl: 0,
    healthNut: 0,
    indulgent: 0,
  });

  // Memoize shuffled answers for each question to maintain consistency during the session
  const shuffledQuestions = useMemo(() => {
    return questions.map((q) => ({
      ...q,
      answers: shuffleArray(q.answers),
    }));
  }, []);

  const handleStartQuiz = () => {
    setQuizState("question");
    setCurrentQuestion(0);
    setScores({ cozy: 0, nightOwl: 0, healthNut: 0, indulgent: 0 });
  };

  const handleAnswer = (personality: PersonalityType) => {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizState("results");
    }
  };

  const handleRetake = () => {
    setQuizState("start");
    setCurrentQuestion(0);
    setScores({ cozy: 0, nightOwl: 0, healthNut: 0, indulgent: 0 });
  };

  // Calculate ranked results
  const rankedResults = useMemo(() => {
    const sorted = Object.entries(scores)
      .map(([id, score]) => ({ personality: personalities[id as PersonalityType], score }))
      .sort((a, b) => b.score - a.score);

    return {
      mainMatch: sorted[0].personality,
      support1: sorted[1].personality,
      support2: sorted[2].personality,
      wildcard: sorted[3].personality,
    };
  }, [scores]);

  // Start Screen
  if (quizState === "start") {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="quiz-card text-center fade-in">
          <div className="coffee-icon mb-6">☕</div>
          <h1 className="text-3xl md:text-4xl mb-3">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-lg mb-8 opacity-80">
            Find your perfect brew in 6 questions
          </p>
          <button className="btn-primary" onClick={handleStartQuiz}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Question Screen
  if (quizState === "question") {
    const question = shuffledQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="quiz-card fade-in" key={currentQuestion}>
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2 opacity-70">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="text-xl md:text-2xl mb-6">{question.question}</h2>

          {/* Answers */}
          <div className="flex flex-col gap-3">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                className="btn-answer"
                onClick={() => handleAnswer(answer.personality)}
              >
                {answer.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="quiz-card fade-in">
        <h2 className="text-2xl md:text-3xl text-center mb-6">
          Your Coffee Personality
        </h2>

        {/* Main Match */}
        <div className="result-card-main mb-6">
          <div className="emoji-large">{rankedResults.mainMatch.emoji}</div>
          <h3 className="text-2xl mb-1">{rankedResults.mainMatch.name}</h3>
          <p className="text-lg font-medium mb-2" style={{ color: "var(--warm-brown)" }}>
            {rankedResults.mainMatch.coffee}
          </p>
          <p className="italic opacity-80 mb-3">&ldquo;{rankedResults.mainMatch.tagline}&rdquo;</p>
          <p className="text-sm opacity-70">{rankedResults.mainMatch.description}</p>
        </div>

        {/* Supporting Matches */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="result-card-secondary">
            <div className="emoji-medium">{rankedResults.support1.emoji}</div>
            <h4 className="text-base font-semibold mb-1">{rankedResults.support1.name}</h4>
            <p className="text-xs opacity-70">{rankedResults.support1.coffee}</p>
          </div>
          <div className="result-card-secondary">
            <div className="emoji-medium">{rankedResults.support2.emoji}</div>
            <h4 className="text-base font-semibold mb-1">{rankedResults.support2.name}</h4>
            <p className="text-xs opacity-70">{rankedResults.support2.coffee}</p>
          </div>
        </div>

        {/* Wildcard */}
        <div className="result-card-wildcard mb-6">
          <p className="text-xs uppercase tracking-wide mb-1" style={{ color: "var(--soft-orange)" }}>
            Something new to try!
          </p>
          <div className="emoji-medium">{rankedResults.wildcard.emoji}</div>
          <h4 className="text-base font-semibold mb-1">{rankedResults.wildcard.name}</h4>
          <p className="text-xs opacity-70">{rankedResults.wildcard.coffee}</p>
        </div>

        {/* Retake Button */}
        <div className="text-center">
          <button className="btn-primary" onClick={handleRetake}>
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
