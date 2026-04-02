import Link from "next/link";
import { roles } from "@/lib/questions";
import {
  Mic,
  Target,
  Sparkles,
  Monitor,
  ClipboardList,
  BarChart2,
  Palette,
  Settings2,
  ChevronRight,
  LucideIcon,
} from "lucide-react";

const colorMap: Record<string, { card: string; badge: string; hover: string }> = {
  blue: {
    card: "border-blue-100 hover:border-blue-300 hover:shadow-blue-100",
    badge: "bg-blue-50 text-blue-600",
    hover: "group-hover:text-blue-600",
  },
  purple: {
    card: "border-purple-100 hover:border-purple-300 hover:shadow-purple-100",
    badge: "bg-purple-50 text-purple-600",
    hover: "group-hover:text-purple-600",
  },
  green: {
    card: "border-green-100 hover:border-green-300 hover:shadow-green-100",
    badge: "bg-green-50 text-green-600",
    hover: "group-hover:text-green-600",
  },
  orange: {
    card: "border-orange-100 hover:border-orange-300 hover:shadow-orange-100",
    badge: "bg-orange-50 text-orange-600",
    hover: "group-hover:text-orange-600",
  },
  slate: {
    card: "border-slate-200 hover:border-slate-400 hover:shadow-slate-100",
    badge: "bg-slate-100 text-slate-600",
    hover: "group-hover:text-slate-700",
  },
};

const roleIconMap: Record<string, LucideIcon> = {
  "monitor": Monitor,
  "clipboard-list": ClipboardList,
  "bar-chart-2": BarChart2,
  "palette": Palette,
  "settings-2": Settings2,
};

export default function HomePage() {
  return (
    <div className="fade-in">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
          <Mic className="w-4 h-4" /> Voice-powered interview practice
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          Ace Your Next Interview
        </h1>
        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          Choose a role, pick a question, answer it out loud, and get instant
          AI feedback on your performance.
        </p>
      </div>

      {/* How it works */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {[
          { step: "1", Icon: Target, label: "Pick a role", desc: "Choose the position you're preparing for" },
          { step: "2", Icon: Mic, label: "Record your answer", desc: "Speak naturally — we'll transcribe your voice" },
          { step: "3", Icon: Sparkles, label: "Get AI feedback", desc: "Receive structured tips and a score" },
        ].map(({ step, Icon, label, desc }) => (
          <div key={step} className="bg-white rounded-xl border border-slate-200 p-5 text-center">
            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-sm font-bold text-slate-500 mx-auto mb-3">
              {step}
            </div>
            <div className="flex justify-center mb-2">
              <Icon className="w-6 h-6 text-slate-500" />
            </div>
            <div className="font-semibold text-slate-800 text-sm">{label}</div>
            <div className="text-slate-400 text-xs mt-1">{desc}</div>
          </div>
        ))}
      </div>

      {/* Role cards */}
      <h2 className="text-xl font-bold text-slate-800 mb-4">Choose a Role</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((role) => {
          const colors = colorMap[role.color] ?? colorMap.slate;
          const RoleIcon = roleIconMap[role.icon] ?? Monitor;
          return (
            <Link
              key={role.id}
              href={`/${role.id}`}
              className={`group bg-white rounded-xl border-2 p-6 transition-all duration-200 hover:shadow-lg ${colors.card}`}
            >
              <div className="flex items-start justify-between mb-3">
                <RoleIcon className="w-8 h-8 text-slate-600" />
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${colors.badge}`}>
                  {role.questions.length} questions
                </span>
              </div>
              <h3 className={`font-bold text-slate-800 text-lg mb-1 transition-colors ${colors.hover}`}>
                {role.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {role.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-slate-400 group-hover:text-slate-600 transition-colors">
                Start practicing
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
