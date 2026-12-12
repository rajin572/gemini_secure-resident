import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface ISpeechResultEvent {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

interface ISpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: ISpeechResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => ISpeechRecognition;

const PREFERRED_LANG = "en-JM";
const FALLBACK_LANG = "en-US";

const ERROR_MESSAGES: Record<string, string> = {
  "not-allowed": "Microphone access was blocked. Allow it in the browser's site settings.",
  "service-not-allowed": "Microphone access was blocked. Allow it in the browser's site settings.",
  "audio-capture": "No microphone was found.",
  network: "Speech-to-text needs an internet connection.",
  "no-speech": "No speech was heard. Try again.",
};

const getRecognitionConstructor = () => {
  const speechWindow = window as Window & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
};

// Browser speech recognition (Chrome / Edge / Safari); each final phrase is passed to onText.
const useSpeechToText = (onText: (text: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<ISpeechRecognition | null>(null);
  const onTextRef = useRef(onText);
  onTextRef.current = onText;

  useEffect(() => () => recognitionRef.current?.abort(), []);

  const start = (lang: string) => {
    const Recognition = getRecognitionConstructor();
    if (!Recognition) {
      toast.error("Speech-to-text is not supported in this browser. Use Chrome or Edge.");
      return;
    }

    const recognition = new Recognition();
    recognition.lang = lang;
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) onTextRef.current(result[0].transcript.trim());
      }
    };
    recognition.onerror = (event) => {
      // Not every browser ships a Jamaican English model.
      if (event.error === "language-not-supported" && lang !== FALLBACK_LANG) {
        recognition.onend = null;
        start(FALLBACK_LANG);
        return;
      }
      if (event.error !== "aborted") {
        toast.error(ERROR_MESSAGES[event.error] ?? "Speech-to-text stopped unexpectedly.");
      }
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const toggle = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }
    start(PREFERRED_LANG);
  };

  return { isListening, toggle };
};

export default useSpeechToText;
