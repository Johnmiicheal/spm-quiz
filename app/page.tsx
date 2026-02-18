"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GraduationCap, Flame, Zap, ArrowRight } from "lucide-react";
import { getProgress } from "../lib/storage";
import { sections } from "../lib/questions";

export default function Home() {
  const [totalXP, setTotalXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completedSections, setCompletedSections] = useState(0);

  useEffect(() => {
    const progress = getProgress();
    setTotalXP(progress.totalXP);
    setStreak(progress.streak);
    const completed = Object.values(progress.sections).filter(
      (s) => s.bestScore > 0
    ).length;
    setCompletedSections(completed);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center animate-slide-up">
        <div className="w-20 h-20 bg-duo-green border-2 border-duo-green-dark border-b-4 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <GraduationCap className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-3xl font-extrabold text-text mb-2">SPM Quiz</h1>
        <p className="text-text-muted text-base mb-10">
          Software Project Management — ISYS 40261
        </p>

        <div className="flex justify-center gap-6 mb-10">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-duo-gold" />
            <span className="font-bold text-text">{totalXP}</span>
            <span className="text-text-muted text-sm">XP</span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-duo-orange" />
            <span className="font-bold text-text">{streak}</span>
            <span className="text-text-muted text-sm">streak</span>
          </div>
        </div>

        <Link
          href="/sections"
          className="inline-flex items-center gap-2 bg-duo-green hover:bg-duo-green-dark text-white font-bold text-lg px-10 py-4 rounded-2xl shadow-[0_4px_0_0_#4AA802] hover:shadow-[0_2px_0_0_#4AA802] hover:translate-y-[2px] transition-all active:shadow-none active:translate-y-[4px]"
        >
          Start Learning
          <ArrowRight className="w-5 h-5" />
        </Link>

        <p className="text-text-light text-sm mt-8">
          {completedSections} of {sections.length} sections attempted
        </p>
      </div>
    </div>
  );
}
