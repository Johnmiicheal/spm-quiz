"use client";

import { useEffect, useState, startTransition } from "react";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  RefreshCw,
  Layers,
  Target,
  Clock,
  BriefcaseBusiness,
  ArrowLeft,
  Zap,
  Flame,
  Trophy,
  ChevronRight,
} from "lucide-react";
import { sections } from "../../lib/questions";
import { getProgress } from "../../lib/storage";
import type { UserProgress } from "../../lib/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Building2,
  RefreshCw,
  Layers,
  Target,
  Clock,
  BriefcaseBusiness,
};

export default function SectionsPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    startTransition(() => {
      setProgress(getProgress());
    });
  }, []);

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="flex items-center gap-1 text-text-muted hover:text-text transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Home</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-duo-gold" />
              <span className="font-bold text-sm text-text">
                {progress?.totalXP ?? 0}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-duo-orange" />
              <span className="font-bold text-sm text-text">
                {progress?.streak ?? 0}
              </span>
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-extrabold text-text mb-1">Sections</h1>
        <p className="text-text-muted text-sm mb-6">
          Pick a topic to practice. Each section has 20 questions.
        </p>

        <div className="flex flex-col gap-3">
          {sections.map((section) => {
            const Icon = iconMap[section.icon] || BookOpen;
            const sp = progress?.sections[section.id];
            const pct = sp
              ? Math.round((sp.bestScore / sp.totalQuestions) * 100)
              : 0;
            const isScenario = section.id === "practical-application";

            return (
              <Link
                key={section.id}
                href={`/quiz/${section.id}`}
                className="bg-card rounded-2xl border-2 border-border border-b-4 p-4 flex items-center gap-4 hover:border-b-(--section-color) hover:bg-surface transition-all group active:border-b-2 active:translate-y-[2px]"
                style={
                  { "--section-color": section.color } as React.CSSProperties
                }
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: section.color }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-text text-sm truncate">
                      {section.title}
                    </h2>
                    {isScenario && (
                      <span className="text-[10px] font-bold uppercase tracking-wide bg-duo-gold/15 text-duo-orange px-2 py-0.5 rounded-full shrink-0">
                        Scenario
                      </span>
                    )}
                  </div>
                  <p className="text-text-muted text-xs truncate">
                    {section.subtitle}
                  </p>

                  {sp && sp.attempts > 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: section.color,
                          }}
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <Trophy className="w-3 h-3 text-duo-gold" />
                        <span className="text-xs font-bold text-text-muted">
                          {pct}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <ChevronRight className="w-5 h-5 text-text-light group-hover:text-text-muted transition-colors shrink-0" />
              </Link>
            );
          })}
        </div>

        <p className="text-center text-text-light text-xs mt-8">
          {sections.reduce((acc, s) => acc + s.questions.length, 0)} questions
          across {sections.length} sections
        </p>
      </div>
    </div>
  );
}
