import { useCallback, useEffect, useRef, useState } from "react";

function normalizeText(text = "") {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function useVoiceNavigation({
  commands = [],
  onCommand,
  lang = "pt-BR",
  keepAlive = true,
  feedbackDuration = 3000,
}) {
  const recognitionRef = useRef(null);
  const commandsRef = useRef(commands);
  const onCommandRef = useRef(onCommand);
  const shouldStayActiveRef = useRef(false);
  const restartTimerRef = useRef(null);
  const feedbackTimerRef = useRef(null);

  commandsRef.current = commands;
  onCommandRef.current = onCommand;

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [lastMatched, setLastMatched] = useState("");
  const [error, setError] = useState("");

  const SpeechRecognitionCtor =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const isSupported = Boolean(SpeechRecognitionCtor);

  const clearRestartTimer = useCallback(() => {
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  }, []);

  const scheduleFeedbackClear = useCallback(() => {
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    if (!feedbackDuration) return;

    feedbackTimerRef.current = setTimeout(() => {
      setTranscript("");
      setLastMatched("");
      setError("");
    }, feedbackDuration);
  }, [feedbackDuration]);

  const matchCommand = useCallback(
    (spokenText) => {
      const normalizedSpoken = normalizeText(spokenText);
      if (!normalizedSpoken) return null;

      //Comandos com prefixo (ex.: "alterar nome para Caíque")
      for (const cmd of commandsRef.current) {
        if (!cmd.prefixes?.length) continue;

        for (const prefix of cmd.prefixes) {
          const normalizedPrefix = normalizeText(prefix);
          if (normalizedSpoken.startsWith(normalizedPrefix)) {
            const rawValue = spokenText.trim().slice(prefix.length).trim();
            const friendlyLabel = cmd.label
              ? `${cmd.label}: ${rawValue}`
              : rawValue;

            setLastMatched(friendlyLabel);
            scheduleFeedbackClear();
            onCommandRef.current?.(cmd.action, rawValue, spokenText);
            return cmd.action;
          }
        }
      }

      // Comandos simples de navegação/ação
      for (const cmd of commandsRef.current) {
        if (!cmd.phrases?.length) continue;

        const found = cmd.phrases.some((phrase) =>
          normalizedSpoken.includes(normalizeText(phrase))
        );
        if (found) {
          setLastMatched(cmd.label || "");
          scheduleFeedbackClear();
          onCommandRef.current?.(cmd.action, null, spokenText);
          return cmd.action;
        }
      }

      // Se falou algo que não casou com nenhum comando, limpa depois do tempo
      scheduleFeedbackClear();
      return null;
    },
    [scheduleFeedbackClear]
  );

  useEffect(() => {
    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = lang;
    recognition.continuous = Boolean(keepAlive);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      clearRestartTimer();
      setError("");
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const result = event.results[event.resultIndex];
      if (!result?.isFinal && recognition.continuous) return;

      const spoken = result?.[0]?.transcript ?? "";
      setTranscript(spoken);
      matchCommand(spoken);
    };

    recognition.onerror = (event) => {
      if (event.error === "not-allowed") {
        shouldStayActiveRef.current = false;
        setError("Permissão de microfone negada no navegador.");
        setIsListening(false);
        scheduleFeedbackClear();
      } else if (event.error === "audio-capture") {
        shouldStayActiveRef.current = false;
        setError("Nenhum microfone disponível foi detectado.");
        setIsListening(false);
        scheduleFeedbackClear();
      } else if (event.error === "no-speech") {
        if (!shouldStayActiveRef.current) {
          setError("Nenhuma fala detectada.");
          setIsListening(false);
          scheduleFeedbackClear();
        }
      } else if (event.error !== "aborted") {
        setError(`Erro no reconhecimento de voz: ${event.error}`);
        setIsListening(false);
        scheduleFeedbackClear();
      }
    };

    recognition.onend = () => {
      setIsListening(false);

      if (keepAlive && shouldStayActiveRef.current) {
        clearRestartTimer();
        restartTimerRef.current = setTimeout(() => {
          if (!shouldStayActiveRef.current || !recognitionRef.current) return;
          try {
            recognitionRef.current.start();
          } catch {
            // Evita erro caso já tenha iniciado
          }
        }, 250);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      shouldStayActiveRef.current = false;
      clearRestartTimer();
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
      recognition.abort();
      recognitionRef.current = null;
    };
  }, [
    SpeechRecognitionCtor,
    lang,
    keepAlive,
    matchCommand,
    clearRestartTimer,
    scheduleFeedbackClear,
  ]);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) return;
    shouldStayActiveRef.current = true;
    clearRestartTimer();
    setError("");

    if (isListening) return;

    try {
      recognitionRef.current.start();
    } catch {
      // Evita erro se já estiver em execução
    }
  }, [isListening, clearRestartTimer]);

  const stopListening = useCallback(() => {
    shouldStayActiveRef.current = false;
    clearRestartTimer();
    setIsListening(false);

    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch {
      // Ignora se já estiver parado
    }
  }, [clearRestartTimer]);

  const toggleListening = useCallback(() => {
    if (shouldStayActiveRef.current || isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  return {
    isSupported,
    isListening,
    transcript,
    lastMatched,
    error,
    startListening,
    stopListening,
    toggleListening,
  };
}