import Link from "next/link";
import { notFound } from "next/navigation";
import { getRoleById, difficultyColors } from "@/lib/questions";

interface PageProps {
  params: Promise<{ role: string }>;
}

export default async function RolePage({ params }: PageProps) {
  const { role: roleId } = await params;
  const role = getRoleById(roleId);

  if (!role) notFound();

  const easyCount = role.questions.filter((q) => q.difficulty === "Easy").length;
  const mediumCount = role.questions.filter((q) => q.difficulty === "Medium").length;
  const hardCount = role.questions.filter((q) => q.difficulty === "Hard").length;

  return (
    <div className="fade-in">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors mb-6"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        All roles
      </Link>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          <span className="text-5xl">{role.icon}</span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{role.title}</h1>
            <p className="text-slate-500 mt-0.5">{role.description}</p>
          </div>
        </div>
        <div className="flex gap-4 mt-4 pt-4 border-t border-slate-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-slate-800">{role.questions.length}</div>
            <div className="text-xs text-slate-400">Total</div>
          </div>
          <div className="w-px bg-slate-100" />
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">{easyCount}</div>
            <div className="text-xs text-slate-400">Easy</div>
          </div>
          <div className="w-px bg-slate-100" />
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-600">{mediumCount}</div>
            <div className="text-xs text-slate-400">Medium</div>
          </div>
          <div className="w-px bg-slate-100" />
          <div className="text-center">
            <div className="text-2xl font-bold text-red-500">{hardCount}</div>
            <div className="text-xs text-slate-400">Hard</div>
          </div>
        </div>
      </div>

      {/* Questions */}
      <h2 className="text-lg font-bold text-slate-800 mb-3">Select a Question</h2>
      <div className="space-y-3">
        {role.questions.map((question, index) => (
          <Link
            key={question.id}
            href={`/${role.id}/${question.id}`}
            className="group flex items-start gap-4 bg-white rounded-xl border border-slate-200 p-5 hover:border-slate-300 hover:shadow-md transition-all duration-200"
          >
            <span className="flex-shrink-0 w-8 h-8 bg-slate-100 group-hover:bg-slate-200 rounded-full flex items-center justify-center text-sm font-semibold text-slate-500 transition-colors mt-0.5">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-slate-800 font-medium leading-snug group-hover:text-slate-900">
                {question.text}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${difficultyColors[question.difficulty]}`}>
                  {question.difficulty}
                </span>
                <span className="text-xs text-slate-400">{question.category}</span>
              </div>
            </div>
            <svg
              className="flex-shrink-0 w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors mt-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
