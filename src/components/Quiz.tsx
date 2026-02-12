import React, { useCallback, useEffect, useRef, useState } from "react";
import type { QuizResult } from "../App";
import { getRandomQuizQuestions, type Question, type QuizTheme } from "../questions";

type Props = {
  onComplete: (result: QuizResult) => void;
};

export const Quiz: React.FC<Props> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [theme, setTheme] = useState<QuizTheme>("all");
  const [questions, setQuestions] = useState<Question[]>(() => getRandomQuizQuestions(5, "all"));

  const current = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const latestHandleNextRef = useRef<(autoFromTimer?: boolean) => void>();

  const handleNext = useCallback(
    (autoFromTimer = false) => {
      if (!autoFromTimer && selected === null) return;

      const answerToRecord = autoFromTimer ? -1 : selected ?? -1;
      const nextAnswers = [...answers, answerToRecord];

      if (currentIndex + 1 === questions.length) {
        const score = nextAnswers.reduce((acc, answerIndex, i) => {
          return acc + (questions[i].correctIndex === answerIndex ? 1 : 0);
        }, 0);

        onComplete({ score, total: questions.length });
        return;
      }

      setAnswers(nextAnswers);
      setSelected(null);
      setCurrentIndex((prev) => prev + 1);
    },
    [answers, currentIndex, onComplete, questions, selected]
  );

  useEffect(() => {
    latestHandleNextRef.current = handleNext;
  }, [handleNext]);

  const resetQuiz = (newTheme: QuizTheme) => {
    setTheme(newTheme);
    setQuestions(getRandomQuizQuestions(5, newTheme));
    setCurrentIndex(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(60);
  };

  useEffect(() => {
    setTimeLeft(60);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Auto-advance when timer hits 0
          latestHandleNextRef.current?.(true);
          return 0;
        }
        return prev - 1;
      });
      }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, questions.length, handleNext]);

  return (
    <section className="card">
      <div className="theme-row">
        <button
          className={`chip ${theme === "all" ? "chip-active" : ""}`}
          onClick={() => {
            resetQuiz("all");
          }}
        >
          ⭐ All
        </button>
        <button
          className={`chip ${theme === "base-ecosystem" ? "chip-active" : ""}`}
          onClick={() => {
            resetQuiz("base-ecosystem");
          }}
        >
          🟦 Base Ecosystem
        </button>
        <button
          className={`chip ${theme === "defi" ? "chip-active" : ""}`}
          onClick={() => {
            resetQuiz("defi");
          }}
        >
          💸 DeFi
        </button>
        <button
          className={`chip ${theme === "nft" ? "chip-active" : ""}`}
          onClick={() => {
            resetQuiz("nft");
          }}
        >
          🎨 NFTs
        </button>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="quiz-header-row">
        <h2>
          Question {currentIndex + 1} of {questions.length}
        </h2>
        <div className={`timer ${timeLeft <= 10 ? "timer-warning" : ""}`}>
          <span>{timeLeft}s</span>
        </div>
      </div>
      <p className="question-text">{current.question}</p>
      <div className="options-grid">
        {current.options.map((opt, idx) => (
          <button
            key={opt}
            className={`option ${selected === idx ? "option-selected" : ""}`}
            onClick={() => setSelected(idx)}
          >
            {opt}
          </button>
        ))}
      </div>
      <button className="primary next-button" disabled={selected === null} onClick={handleNext}>
        {currentIndex + 1 === questions.length ? "See results" : "Next"}
      </button>
    </section>
  );
};

