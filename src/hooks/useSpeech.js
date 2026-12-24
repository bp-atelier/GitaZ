import { useCallback, useEffect, useRef, useState } from 'react';

export function useSpeech({ onError } = {}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakSource, setSpeakSource] = useState(null);
  const utteranceRef = useRef(null);
  const voicesRef = useRef([]);
  const speakTimerRef = useRef(null);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window;

  const stopSpeech = useCallback(() => {
    window.clearTimeout(speakTimerRef.current);
    if (!speechSupported) return;
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending || synth.paused) {
        synth.cancel();
      }
    } catch {
      // Ignore synthesis cancel errors on restricted browsers
    }
    utteranceRef.current = null;
    setIsSpeaking(false);
    setSpeakSource(null);
  }, [speechSupported]);

  // Preload installed system voices (Edge/Chrome populate them asynchronously)
  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      try {
        voicesRef.current = synth.getVoices() || [];
      } catch {
        voicesRef.current = [];
      }
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [speechSupported]);

  useEffect(() => () => stopSpeech(), [stopSpeech]);

  const toggleSpeak = useCallback(
    ({
      text,
      language = 'en',
      isDevanagari = false,
      speechLangs,
      fallbackLang,
      rate,
      source = 'default',
    }) => {
      if (!speechSupported) {
        onErrorRef.current?.('Read aloud is not supported on this browser');
        return;
      }

      if (isSpeaking && speakSource === source) {
        stopSpeech();
        return;
      }

      const trimmed = text?.trim();
      if (!trimmed) return;

      const synth = window.speechSynthesis;
      window.clearTimeout(speakTimerRef.current);

      const startSpeaking = () => {
        const utterance = new SpeechSynthesisUtterance(trimmed);

        // Keep a ref so Chromium/Edge don't garbage-collect the active utterance mid-read
        utteranceRef.current = utterance;
        utterance.volume = 1;
        utterance.pitch = 1;

        // Prefer a matching installed device voice; fall back to Hindi for Sanskrit Devanagari
        const voices =
          voicesRef.current.length > 0 ? voicesRef.current : synth.getVoices?.() || [];
        const findVoice = (prefixes) => {
          for (const prefix of prefixes) {
            const match = voices.find(
              (v) => v.lang && v.lang.toLowerCase().startsWith(prefix)
            );
            if (match) return match;
          }
          return null;
        };

        if (Array.isArray(speechLangs) && speechLangs.length > 0) {
          const chosen = findVoice(speechLangs);
          if (chosen) {
            utterance.voice = chosen;
            utterance.lang = chosen.lang;
          } else {
            utterance.lang = fallbackLang || language || 'en-US';
          }
          utterance.rate = rate ?? 0.9;
        } else if (isDevanagari) {
          const preferredPrefixes =
            language === 'sa'
              ? ['sa-in', 'sa', 'hi-in', 'hi']
              : ['hi-in', 'hi', 'sa-in', 'sa'];
          const chosen = findVoice(preferredPrefixes);
          if (chosen) {
            utterance.voice = chosen;
            utterance.lang = chosen.lang;
          } else {
            utterance.lang = 'hi-IN';
          }
          utterance.rate = rate ?? 0.88;
        } else {
          const chosen = findVoice(['en-in', 'en-gb', 'en-us', 'en']);
          if (chosen) {
            utterance.voice = chosen;
            utterance.lang = chosen.lang;
          } else {
            utterance.lang = 'en-US';
          }
          utterance.rate = rate ?? 0.94;
        }

        utterance.onstart = () => {
          setIsSpeaking(true);
          setSpeakSource(source);
        };
        utterance.onend = () => {
          utteranceRef.current = null;
          setIsSpeaking(false);
          setSpeakSource(null);
        };
        utterance.onerror = (event) => {
          utteranceRef.current = null;
          setIsSpeaking(false);
          setSpeakSource(null);
          const err = event?.error;
          if (err && err !== 'canceled' && err !== 'interrupted') {
            onErrorRef.current?.(`Audio unavailable (${err})`);
          }
        };

        try {
          if (synth.paused) synth.resume();
          synth.speak(utterance);
          setIsSpeaking(true);
          setSpeakSource(source);
        } catch {
          utteranceRef.current = null;
          setIsSpeaking(false);
          setSpeakSource(null);
          onErrorRef.current?.('Could not start read aloud');
        }
      };

      // Calling cancel() synchronously before speak() silently swallows speech in Chrome/Edge
      if (synth.speaking || synth.pending) {
        synth.cancel();
        speakTimerRef.current = window.setTimeout(startSpeaking, 60);
      } else {
        startSpeaking();
      }
    },
    [speechSupported, isSpeaking, speakSource, stopSpeech]
  );

  return {
    speechSupported,
    isSpeaking,
    speakSource,
    toggleSpeak,
    stopSpeech,
  };
}
