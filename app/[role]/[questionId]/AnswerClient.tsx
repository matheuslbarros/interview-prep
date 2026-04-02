"use client";

import { useState, useCallback } from "react";
import VoiceRecorder from "@/components/VoiceRecorder";
import FeedbackDisplay from "@/components/FeedbackDisplay";
import type { Question, Role } from "@/lib/questions";

interface Props {
  question: Question;
  role: Role;
}

export type FeedbackResult = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  summary: string;
};

type EvaluationState = "idle" | "evaluating" | "done" | "error";

export default function AnswerClient({ question, role }: Props) {
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [evalState, setEvalState] = useState<EvaluationState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleTranscriptReady = useCallback((text: string) => {
    setTranscript(text);
    setFeedback(null);
    setEvalState("idle");
    setErrorMessage(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!transcript.trim()) return;

    setEvalState("evaluating");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: role.title,
          question: question.text,
          answer: transcript,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `Server error: ${res.status}`);
      }

      const data: FeedbackResult = await res.json();
      setFeedback(data);
      setEvalState("done");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setEvalState("error");
    }
  }, [transcript, question, role]);

  return (
    <div className="space-y-6">
      {/* Voice Recorder section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-base font-bold text-slate-800 mb-1">
          🎙️ Record Your Answer
        </h2>
        <p className="text-sm text-slate-400 mb-4">
          Speak clearly. Click &quot;Stop Recording&quot; when done, then submit for feedback.
        </p>
        <VoiceRecorder
          onTranscriptReady={handleTranscriptReady}
          disabled={evalState === "evaluating"}
        />

        {/* Submit button */}
        {transcript && evalState !== "done" && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <button
              onClick={handleSubmit}
              disabled={evalState === "evaluating"}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-full transition-colors"
            >
              {evalState === "evaluating" ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Evaluating your answer...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Get AI Feedback
                </>
              )}
            </button>
          </div>
        )}

        {/* Re-evaluate button after done */}
        {evalState === "done" && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setFeedback(null);
                setEvalState("idle");
                setTranscript("");
              }}
              className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
            >
              Try again with a new answer
            </button>
          </div>
        )}
      </div>

      {/* Error */}
      {evalState === "error" && errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 flex items-start gap-3">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <strong>Evaluation failed.</strong> {errorMessage}
          </div>
        </div>
      )}

      {/* Feedback */}
      {feedback && evalState === "done" && (
        <FeedbackDisplay feedback={feedback} />
      )}
    </div>
  );
}
