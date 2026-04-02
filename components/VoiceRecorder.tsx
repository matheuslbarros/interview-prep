"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Mic, Square, RotateCcw, Check } from "lucide-react";

interface VoiceRecorderProps {
  onTranscriptReady: (transcript: string) => void;
  disabled?: boolean;
}

type RecordingState = "idle" | "recording" | "done";


export default function VoiceRecorder({ onTranscriptReady, disabled }: VoiceRecorderProps) {
  const [state, setState] = useState<RecordingState>("idle");
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setIsSupported(false);
    }
  }, []);

  const startRecording = useCallback(() => {
    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setError("Speech recognition is not supported in your browser. Please use Chrome or Edge.");
      return;
    }

    setError(null);
    setTranscript("");
    setInterimTranscript("");

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    let finalTranscript = "";

    recognition.onstart = () => {
      setState("recording");
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript + " ";
        } else {
          interim += result[0].transcript;
        }
      }
      setTranscript(finalTranscript);
      setInterimTranscript(interim);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === "no-speech") return;
      if (event.error === "aborted") return;
      setError(`Recognition error: ${event.error}. Please try again.`);
      setState("idle");
    };

    recognition.onend = () => {
      setInterimTranscript("");
      const finalText = finalTranscript.trim();
      if (finalText) {
        setTranscript(finalText);
        setState("done");
        onTranscriptReady(finalText);
      } else {
        setState("idle");
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [onTranscriptReady]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  const reset = useCallback(() => {
    setTranscript("");
    setInterimTranscript("");
    setError(null);
    setState("idle");
    onTranscriptReady("");
  }, [onTranscriptReady]);

  if (!isSupported) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
        <strong>Browser not supported.</strong> The Web Speech API requires Chrome or Edge. Please open this app in one of those browsers.
      </div>
    );
  }

  const displayedText = transcript + interimTranscript;

  return (
    <div className="space-y-4">
      {/* Transcript area */}
      <div className="min-h-36 bg-white rounded-xl border border-slate-200 p-4 relative">
        {!displayedText && state === "idle" && (
          <p className="text-slate-400 text-sm">
            Your answer will appear here as you speak...
          </p>
        )}
        {!displayedText && state === "recording" && (
          <p className="text-slate-400 text-sm animate-pulse">
            Listening... start speaking.
          </p>
        )}
        {displayedText && (
          <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
            {transcript}
            {interimTranscript && (
              <span className="text-slate-400">{interimTranscript}</span>
            )}
          </p>
        )}
        {state === "recording" && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="recording-ring absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <span className="text-xs text-red-500 font-medium">REC</span>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-3">
        {state === "idle" && (
          <button
            onClick={startRecording}
            disabled={disabled}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <Mic className="w-4 h-4" />
            Start Recording
          </button>
        )}

        {state === "recording" && (
          <button
            onClick={stopRecording}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <Square className="w-4 h-4" />
            Stop Recording
          </button>
        )}

        {state === "done" && (
          <>
            <button
              onClick={reset}
              disabled={disabled}
              className="flex items-center gap-2 bg-white hover:bg-slate-50 disabled:opacity-50 border border-slate-300 text-slate-700 font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Record Again
            </button>
            <div className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
              <Check className="w-4 h-4" />
              Transcription ready
            </div>
          </>
        )}
      </div>

      {/* Word count */}
      {transcript && (
        <p className="text-xs text-slate-400">
          {transcript.trim().split(/\s+/).filter(Boolean).length} words transcribed
        </p>
      )}
    </div>
  );
}
