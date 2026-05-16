import { useCallback, useEffect, useRef, useState } from 'react';

type UseSpeechOptions = {
  language?: string;
  microphoneId?: string;
  onInterim?: (text: string) => void;
  onFinal?: (text: string) => void;
  onError?: (message: string) => void;
};

export function useSpeechRecognition({
  language = 'en-US',
  microphoneId,
  onInterim,
  onFinal,
  onError
}: UseSpeechOptions) {
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const shouldListenRef = useRef(false);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stopStream = useCallback(() => {
    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    mediaStreamRef.current = null;
  }, []);

  const buildRecognition = useCallback(() => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setSupported(false);
      return null;
    }

    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;
    recognition.onresult = (event) => {
      let interim = '';
      let finalText = '';

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const transcript = event.results[index][0]?.transcript || '';
        if (event.results[index].isFinal) {
          finalText += transcript;
        } else {
          interim += transcript;
        }
      }

      if (interim.trim()) onInterim?.(interim.trim());
      if (finalText.trim()) onFinal?.(finalText.trim());
    };
    recognition.onerror = (event) => {
      const message = event.message || `Speech recognition error: ${event.error}`;
      setError(message);
      onError?.(message);
    };
    recognition.onend = () => {
      setListening(false);
      if (shouldListenRef.current) {
        window.setTimeout(() => {
          try {
            recognition.start();
            setListening(true);
          } catch {
            setListening(false);
          }
        }, 250);
      }
    };

    return recognition;
  }, [language, onError, onFinal, onInterim]);

  const start = useCallback(async () => {
    setError(null);
    const recognition = buildRecognition();
    if (!recognition) return;

    try {
      if (navigator.mediaDevices?.getUserMedia) {
        mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({
          audio: microphoneId ? { deviceId: { exact: microphoneId } } : true
        });
      }
      recognitionRef.current = recognition;
      shouldListenRef.current = true;
      recognition.start();
      setListening(true);
    } catch (startError) {
      const message = startError instanceof Error ? startError.message : 'Microphone could not be started.';
      setError(message);
      onError?.(message);
      stopStream();
    }
  }, [buildRecognition, microphoneId, onError, stopStream]);

  const stop = useCallback(() => {
    shouldListenRef.current = false;
    recognitionRef.current?.stop();
    stopStream();
    setListening(false);
  }, [stopStream]);

  useEffect(() => {
    setSupported(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
    return () => stop();
  }, [stop]);

  return {
    supported,
    listening,
    error,
    start,
    stop
  };
}
