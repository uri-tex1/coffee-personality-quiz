"use client";

import { useState } from "react";
import Image from "next/image";

type Personality = "bold" | "cozy" | "sweet" | "zen";

interface Answer {
  text: string;
  emoji: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "Pick a Hogwarts house",
    answers: [
      { emoji: "🦁", text: "Gryffindor — brave and bold", personality: "bold" },
      { emoji: "🦡", text: "Hufflepuff — loyal and cozy", personality: "cozy" },
      { emoji: "🦅", text: "Ravenclaw — creative and curious", personality: "sweet" },
      { emoji: "🐍", text: "Slytherin — refined and precise", personality: "zen" },
    ],
  },
  {
    question: "Pick a Netflix binge",
    answers: [
      { emoji: "🗡️", text: "Squid Game — high stakes, high intensity", personality: "bold" },
      { emoji: "🧶", text: "Gilmore Girls — comfort and charm", personality: "cozy" },
      { emoji: "🍰", text: "The Great British Bake Off — sweet and delightful", personality: "sweet" },
      { emoji: "🧘", text: "Headspace Guide to Meditation — calm and focused", personality: "zen" },
    ],
  },
  {
    question: "Pick a superpower",
    answers: [
      { emoji: "🔥", text: "Super strength — unstoppable force", personality: "bold" },
      { emoji: "🛡️", text: "Time travel — relive the best moments", personality: "cozy" },
      { emoji: "✨", text: "Shapeshifting — endless possibilities", personality: "sweet" },
      { emoji: "👁️", text: "Telepathy — quiet understanding", personality: "zen" },
    ],
  },
  {
    question: "Pick a vacation",
    answers: [
      { emoji: "🏔️", text: "Skydiving in New Zealand", personality: "bold" },
      { emoji: "🏡", text: "Cabin in the mountains with a fireplace", personality: "cozy" },
      { emoji: "🎢", text: "Disney World with all the snacks", personality: "sweet" },
      { emoji: "🏖️", text: "Silent retreat on a tropical island", personality: "zen" },
    ],
  },
  {
    question: "Pick a fictional character to grab coffee with",
    answers: [
      { emoji: "⚔️", text: "Indiana Jones — adventure awaits", personality: "bold" },
      { emoji: "📖", text: "Samwise Gamgee — the loyal friend", personality: "cozy" },
      { emoji: "🍫", text: "Willy Wonka — pure imagination", personality: "sweet" },
      { emoji: "🧙", text: "Gandalf — wise and mysterious", personality: "zen" },
    ],
  },
];

const personalities: Record<
  Personality,
  { name: string; coffee: string; tagline: string; image: string }
> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/bold-adventurer.jpg",
  },
  cozy: {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    image: "/cozy-classic.jpg",
  },
  sweet: {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/sweet-enthusiast.jpg",
  },
  zen: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    image: "/zen-minimalist.jpg",
  },
};

function getResult(answers: Personality[]): Personality {
  const counts: Record<Personality, number> = { bold: 0, cozy: 0, sweet: 0, zen: 0 };
  let winner: Personality = answers[0];
  let maxCount = 0;

  for (const a of answers) {
    counts[a]++;
    if (counts[a] > maxCount) {
      maxCount = counts[a];
      winner = a;
    }
  }

  return winner;
}

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function handleRetake() {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <h1 className="font-serif text-4xl font-bold mb-4">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-lg mb-8 text-foreground/70">
            Answer 5 fun questions and discover the brew that matches your vibe.
          </p>
          <button
            onClick={handleStart}
            className="bg-accent text-white font-semibold text-lg px-8 py-3 rounded-full hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-lg w-full">
          <p className="text-center text-sm text-foreground/50 mb-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mb-8">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-colors ${
                  i < currentQuestion
                    ? "bg-accent"
                    : i === currentQuestion
                      ? "bg-accent"
                      : "bg-card-border"
                }`}
              />
            ))}
          </div>

          <h2 className="font-serif text-2xl font-bold text-center mb-6">
            {q.question}
          </h2>

          <div className="flex flex-col gap-3">
            {q.answers.map((a, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(a.personality)}
                className="bg-card-bg border border-card-border rounded-xl px-5 py-4 text-left text-lg hover:bg-accent-light hover:border-accent transition-colors shadow-sm cursor-pointer"
              >
                <span className="mr-3">{a.emoji}</span>
                {a.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const result = personalities[getResult(answers)];
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <h2 className="font-serif text-3xl font-bold mb-2">You&apos;re a</h2>
        <h1 className="font-serif text-4xl font-bold text-accent mb-4">
          {result.name}!
        </h1>

        <div className="rounded-2xl overflow-hidden border border-card-border shadow-md mb-6">
          <Image
            src={result.image}
            alt={result.name}
            width={480}
            height={320}
            className="w-full h-56 object-cover"
          />
        </div>

        <p className="text-xl font-semibold mb-1">Your coffee: {result.coffee}</p>
        <p className="text-foreground/60 text-lg italic mb-8">
          &ldquo;{result.tagline}&rdquo;
        </p>

        <button
          onClick={handleRetake}
          className="bg-accent text-white font-semibold text-lg px-8 py-3 rounded-full hover:bg-accent-hover transition-colors cursor-pointer"
        >
          Retake Quiz
        </button>
      </div>
    </div>
  );
}
