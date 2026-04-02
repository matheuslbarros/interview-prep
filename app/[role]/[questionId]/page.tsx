import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Monitor, ClipboardList, BarChart2, Palette, Settings2, LucideIcon } from "lucide-react";
import { getRoleById, getQuestionById, difficultyColors } from "@/lib/questions";
import AnswerClient from "./AnswerClient";

const roleIconMap: Record<string, LucideIcon> = {
  "monitor": Monitor,
  "clipboard-list": ClipboardList,
  "bar-chart-2": BarChart2,
  "palette": Palette,
  "settings-2": Settings2,
};

interface PageProps {
  params: Promise<{ role: string; questionId: string }>;
}

export default async function QuestionPage({ params }: PageProps) {
  const { role: roleId, questionId } = await params;
  const role = getRoleById(roleId);
  const question = getQuestionById(roleId, questionId);

  if (!role || !question) notFound();

  const currentIndex = role.questions.findIndex((q) => q.id === questionId);
  const prevQuestion = currentIndex > 0 ? role.questions[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex < role.questions.length - 1
      ? role.questions[currentIndex + 1]
      : null;
  const RoleIcon = roleIconMap[role.icon] ?? Monitor;

  return (
    <div className="fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
        <Link href="/" className="hover:text-slate-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href={`/${role.id}`} className="hover:text-slate-600 transition-colors">
          {role.title}
        </Link>
        <span>/</span>
        <span className="text-slate-600">Question {currentIndex + 1}</span>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <RoleIcon className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-400">
              {role.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-full ${difficultyColors[question.difficulty]}`}
            >
              {question.difficulty}
            </span>
            <span className="text-xs text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full">
              {question.category}
            </span>
          </div>
        </div>
        <h1 className="text-xl font-bold text-slate-900 leading-snug">
          {question.text}
        </h1>
      </div>

      {/* Interactive answer + feedback */}
      <AnswerClient question={question} role={role} />

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
        {prevQuestion ? (
          <Link
            href={`/${role.id}/${prevQuestion.id}`}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous question
          </Link>
        ) : (
          <div />
        )}
        {nextQuestion ? (
          <Link
            href={`/${role.id}/${nextQuestion.id}`}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            Next question
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            href={`/${role.id}`}
            className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Back to questions
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
