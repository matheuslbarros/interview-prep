import type { Metadata } from "next";
import "./globals.css";
import { Target } from "lucide-react";

export const metadata: Metadata = {
  title: "Interview Prep",
  description: "Practice interview questions with AI-powered feedback",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 antialiased">
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 font-semibold text-slate-800 hover:text-slate-600 transition-colors">
              <Target className="w-5 h-5 text-blue-600" />
              <span>Interview Prep</span>
            </a>
            <span className="text-xs text-slate-400 font-medium">AI-Powered Practice</span>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
