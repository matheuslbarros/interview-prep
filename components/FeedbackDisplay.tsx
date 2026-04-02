"use client";

import type { FeedbackResult } from "@/app/[role]/[questionId]/AnswerClient";

interface Props {
  feedback: FeedbackResult;
}

function ScoreRing({ score }: { score: number }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 10) * circumference;
  const gap = circumference - progress;

  const color =
    score >= 8
      ? "#10b981" // emerald
      : score >= 6
      ? "#3b82f6" // blue
      : score >= 4
      ? "#f59e0b" // amber
      : "#ef4444"; // red

  const label =
    score >= 8
      ? "Excellent"
      : score >= 6
      ? "Good"
      : score >= 4
      ? "Fair"
      : "Needs Work";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-28 h-28">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 100 100"
        >
          {/* Background ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="10"
          />
          {/* Progress ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={`${progress} ${gap}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-800">{score}</span>
          <span className="text-xs text-slate-400">/10</span>
        </div>
      </div>
      <span
        className="mt-2 text-sm font-semibold"
        style={{ color }}
      >
        {label}
      </span>
    </div>
  );
}

function FeedbackSection({
  title,
  items,
  icon,
  color,
}: {
  title: string;
  items: string[];
  icon: React.ReactNode;
  color: string;
}) {
  if (items.length === 0) return null;

  return (
    <div>
      <h3 className="flex items-center gap-2 font-bold text-slate-700 text-sm mb-3">
        {icon}
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li
            key={i}
            className={`flex items-start gap-3 text-sm p-3 rounded-lg ${color}`}
          >
            <span className="mt-0.5 flex-shrink-0">
              {title === "Strengths" && "✓"}
              {title === "Areas to Improve" && "✗"}
              {title === "Suggestions" && "→"}
            </span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FeedbackDisplay({ feedback }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 fade-in">
      <h2 className="text-base font-bold text-slate-800 mb-6">✨ AI Feedback</h2>

      {/* Score + Summary row */}
      <div className="flex items-center gap-6 mb-6 pb-6 border-b border-slate-100">
        <ScoreRing score={feedback.score} />
        <div className="flex-1">
          <p className="text-slate-600 text-sm leading-relaxed italic">
            &quot;{feedback.summary}&quot;
          </p>
        </div>
      </div>

      {/* Feedback sections */}
      <div className="space-y-5">
        <FeedbackSection
          title="Strengths"
          items={feedback.strengths}
          color="bg-emerald-50 text-emerald-800"
          icon={
            <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <FeedbackSection
          title="Areas to Improve"
          items={feedback.weaknesses}
          color="bg-red-50 text-red-800"
          icon={
            <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <FeedbackSection
          title="Suggestions"
          items={feedback.improvements}
          color="bg-blue-50 text-blue-800"
          icon={
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
        />
      </div>
    </div>
  );
}
