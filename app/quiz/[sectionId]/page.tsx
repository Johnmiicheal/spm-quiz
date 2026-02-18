"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Heart,
  X,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Home,
  Zap,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { sections } from "../../../lib/questions";
import { saveQuizResult } from "../../../lib/storage";
import type { Question } from "../../../lib/types";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const sectionId = params.sectionId as string;

  const section = useMemo(
    () => sections.find((s) => s.id === sectionId),
    [sectionId]
  );

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<
    { question: Question; userAnswer: string }[]
  >([]);
  const [scenarioExpanded, setScenarioExpanded] = useState(true);

  useEffect(() => {
    if (!section) return;
    const isScenario = section.id === "practical-application";
    setQuestions(isScenario ? section.questions : shuffle(section.questions));
  }, [section]);

  const currentQ = questions[currentIdx];
  const totalQ = questions.length;
  const progress = totalQ > 0 ? ((currentIdx) / totalQ) * 100 : 0;
  const isScenarioSection = section?.id === "practical-application";

  const handleAnswer = useCallback(
    (answerIdx: number) => {
      if (answered || !currentQ) return;

      setSelected(answerIdx);
      setAnswered(true);

      let correct = false;
      if (currentQ.type === "true-false") {
        correct = (answerIdx === 0) === currentQ.answer;
      } else {
        correct = answerIdx === currentQ.correctIndex;
      }

      setIsCorrect(correct);

      if (correct) {
        setScore((s) => s + 1);
        setXp((x) => x + 10);
      } else {
        setHearts((h) => h - 1);
        const userAns =
          currentQ.type === "true-false"
            ? answerIdx === 0
              ? "True"
              : "False"
            : currentQ.options[answerIdx];
        setWrongAnswers((w) => [
          ...w,
          { question: currentQ, userAnswer: userAns },
        ]);
      }
    },
    [answered, currentQ]
  );

  const handleNext = useCallback(() => {
    if (hearts <= 0 && !isCorrect) {
      const bonusXP = score === totalQ ? 20 : 0;
      const finalXP = xp + bonusXP;
      if (section) saveQuizResult(section.id, score, totalQ, finalXP);
      setXp(finalXP);
      setFinished(true);
      return;
    }

    if (currentIdx + 1 >= totalQ) {
      const bonusXP = score === totalQ ? 20 : 0;
      const finalXP = xp + bonusXP;
      if (section) saveQuizResult(section.id, score, totalQ, finalXP);
      setXp(finalXP);
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setAnswered(false);
      setIsCorrect(false);
    }
  }, [hearts, isCorrect, currentIdx, totalQ, score, xp, section]);

  const handleRestart = () => {
    setQuestions(
      isScenarioSection ? section!.questions : shuffle(section!.questions)
    );
    setCurrentIdx(0);
    setHearts(3);
    setScore(0);
    setXp(0);
    setSelected(null);
    setAnswered(false);
    setIsCorrect(false);
    setFinished(false);
    setWrongAnswers([]);
    setScenarioExpanded(true);
  };

  if (!section) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-text-muted">Section not found.</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-duo-green border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ==================== RESULTS SCREEN ====================
  if (finished) {
    const pct = Math.round((score / totalQ) * 100);
    const perfect = score === totalQ;

    return (
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-lg mx-auto animate-slide-up">
          <div className="text-center mb-8">
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                perfect ? "bg-duo-green" : pct >= 50 ? "bg-duo-blue" : "bg-duo-red"
              }`}
            >
              {perfect ? (
                <Zap className="w-10 h-10 text-white" />
              ) : (
                <span className="text-3xl font-extrabold text-white">
                  {pct}%
                </span>
              )}
            </div>
            <h1 className="text-2xl font-extrabold text-text mb-1">
              {perfect
                ? "Perfect Score!"
                : pct >= 70
                ? "Great Job!"
                : pct >= 50
                ? "Good Effort!"
                : "Keep Practicing!"}
            </h1>
            <p className="text-text-muted text-sm">{section.title}</p>
          </div>

          <div className="bg-card rounded-2xl border-2 border-border border-b-4 p-6 mb-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-extrabold text-text">
                  {score}/{totalQ}
                </p>
                <p className="text-xs text-text-muted">Correct</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-duo-gold">{xp}</p>
                <p className="text-xs text-text-muted">XP Earned</p>
              </div>
              <div>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Heart
                      key={i}
                      className={`w-5 h-5 ${
                        i < hearts
                          ? "text-duo-red fill-duo-red"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-text-muted mt-1">Hearts</p>
              </div>
            </div>
          </div>

          {wrongAnswers.length > 0 && (
            <div className="bg-card rounded-2xl border-2 border-border border-b-4 p-4 mb-4">
              <h3 className="font-bold text-sm text-text mb-3">
                Review Mistakes
              </h3>
              <div className="flex flex-col gap-3">
                {wrongAnswers.map(({ question: q, userAnswer }, i) => (
                  <div
                    key={i}
                    className="text-xs border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <p className="text-text font-medium mb-1">
                      {q.type === "scenario"
                        ? q.question
                        : q.question}
                    </p>
                    <p className="text-duo-red">Your answer: {userAnswer}</p>
                    <p className="text-duo-green mt-0.5">{q.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleRestart}
              className="flex-1 flex items-center justify-center gap-2 bg-duo-blue hover:bg-duo-blue-dark text-white font-bold py-3.5 rounded-2xl shadow-[0_4px_0_0_#1899D6] hover:shadow-[0_2px_0_0_#1899D6] hover:translate-y-[2px] transition-all active:shadow-none active:translate-y-[4px]"
            >
              <RotateCcw className="w-4 h-4" />
              Try Again
            </button>
            <button
              onClick={() => router.push("/sections")}
              className="flex-1 flex items-center justify-center gap-2 bg-card border-2 border-border border-b-4 text-text font-bold py-3.5 rounded-2xl hover:bg-surface transition-all active:border-b-2 active:translate-y-[2px]"
            >
              <Home className="w-4 h-4" />
              Sections
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== QUIZ SCREEN ====================
  const getCorrectAnswer = () => {
    if (currentQ.type === "true-false") {
      return currentQ.answer ? "True" : "False";
    }
    return currentQ.options[currentQ.correctIndex];
  };

  return (
    <div className="min-h-screen px-4 py-6 flex flex-col">
      <div className="max-w-lg mx-auto w-full flex flex-col flex-1">
        {/* Top bar */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => router.push("/sections")}
            className="text-text-muted hover:text-text transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex-1 h-3 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-duo-green rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 transition-all ${
                  i < hearts
                    ? "text-duo-red fill-duo-red"
                    : "text-border"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scenario text (collapsible for scenario section) */}
        {isScenarioSection && section.scenarioText && (
          <div className="bg-card rounded-2xl border-2 border-border border-b-4 mb-4 overflow-hidden">
            <button
              onClick={() => setScenarioExpanded(!scenarioExpanded)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-bold text-sm text-text">
                Project Scenario
              </span>
              {scenarioExpanded ? (
                <ChevronUp className="w-4 h-4 text-text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-muted" />
              )}
            </button>
            {scenarioExpanded && (
              <div className="px-4 pb-4">
                <p className="text-xs text-text-muted leading-relaxed whitespace-pre-line">
                  {section.scenarioText}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Question */}
        <div
          className={`animate-fade-in ${
            answered && !isCorrect ? "animate-shake" : ""
          }`}
          key={currentQ.id}
        >
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xs font-bold text-text-light uppercase tracking-wide">
              Question {currentIdx + 1} of {totalQ}
            </span>
            <span
              className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                currentQ.difficulty === "easy"
                  ? "bg-duo-green/10 text-duo-green"
                  : currentQ.difficulty === "medium"
                  ? "bg-duo-gold/15 text-duo-orange"
                  : "bg-duo-red/10 text-duo-red"
              }`}
            >
              {currentQ.difficulty}
            </span>
          </div>

          <p className="text-base font-bold text-text leading-snug mb-6">
            {currentQ.type === "scenario"
              ? currentQ.question
              : currentQ.question}
          </p>

          {/* Answer options */}
          <div className="flex flex-col gap-2.5">
            {currentQ.type === "true-false" ? (
              <>
                {["True", "False"].map((label, idx) => {
                  const isSelected = selected === idx;
                  const isAnswer =
                    (idx === 0) === currentQ.answer;

                  let btnClass =
                    "w-full text-left px-5 py-4 rounded-2xl border-2 border-b-4 font-bold text-sm transition-all active:border-b-2 active:translate-y-[2px] ";

                  if (!answered) {
                    btnClass += isSelected
                      ? "border-duo-blue bg-duo-blue/5 text-duo-blue"
                      : "border-border bg-card text-text hover:border-text-light hover:bg-surface";
                  } else if (isAnswer) {
                    btnClass +=
                      "border-duo-green bg-duo-green/5 text-duo-green";
                  } else if (isSelected && !isAnswer) {
                    btnClass += "border-duo-red bg-duo-red/5 text-duo-red";
                  } else {
                    btnClass += "border-border bg-card text-text-light";
                  }

                  return (
                    <button
                      key={label}
                      onClick={() => handleAnswer(idx)}
                      disabled={answered}
                      className={btnClass}
                    >
                      {label}
                    </button>
                  );
                })}
              </>
            ) : (
              currentQ.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const isAnswer = idx === currentQ.correctIndex;

                let btnClass =
                  "w-full text-left px-5 py-4 rounded-2xl border-2 border-b-4 font-medium text-sm transition-all active:border-b-2 active:translate-y-[2px] ";

                if (!answered) {
                  btnClass += isSelected
                    ? "border-duo-blue bg-duo-blue/5 text-duo-blue"
                    : "border-border bg-card text-text hover:border-text-light hover:bg-surface";
                } else if (isAnswer) {
                  btnClass +=
                    "border-duo-green bg-duo-green/5 text-duo-green font-bold";
                } else if (isSelected && !isAnswer) {
                  btnClass += "border-duo-red bg-duo-red/5 text-duo-red";
                } else {
                  btnClass += "border-border bg-card text-text-light";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={answered}
                    className={btnClass}
                  >
                    {opt}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Feedback + Continue */}
        {answered && (
          <div className="mt-auto pt-6 animate-slide-up">
            <div
              className={`rounded-2xl border-2 border-b-4 p-4 mb-4 ${
                isCorrect ? "bg-duo-green/10 border-duo-green/30" : "bg-duo-red/10 border-duo-red/30"
              }`}
            >
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-duo-green shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-duo-red shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={`font-bold text-sm mb-1 ${
                      isCorrect ? "text-duo-green-dark" : "text-duo-red-dark"
                    }`}
                  >
                    {isCorrect ? "Correct!" : `Incorrect — ${getCorrectAnswer()}`}
                  </p>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleNext}
              className={`w-full flex items-center justify-center gap-2 font-bold py-3.5 rounded-2xl transition-all text-white ${
                isCorrect
                  ? "bg-duo-green hover:bg-duo-green-dark shadow-[0_4px_0_0_#4AA802] hover:shadow-[0_2px_0_0_#4AA802]"
                  : "bg-duo-red hover:bg-duo-red-dark shadow-[0_4px_0_0_#EA2B2B] hover:shadow-[0_2px_0_0_#EA2B2B]"
              } hover:translate-y-[2px] active:shadow-none active:translate-y-[4px]`}
            >
              {currentIdx + 1 >= totalQ || (hearts <= 0 && !isCorrect)
                ? "See Results"
                : "Continue"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
