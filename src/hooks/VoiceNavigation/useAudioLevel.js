import { useEffect, useState } from "react";

export function useAudioLevel(isActive, barCount = 5) {
  const [levels, setLevels] = useState(() => Array(barCount).fill(0.2));

  useEffect(() => {
    if (!isActive || typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setLevels(Array(barCount).fill(0.2));
      return;
    }

    let audioContext;
    let animationId;
    let mediaStream;
    let cancelled = false;

    async function startMeter() {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
          },
        });

        if (cancelled) {
          mediaStream.getTracks().forEach((track) => track.stop());
          return;
        }

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;

        audioContext = new AudioCtx();
        const source = audioContext.createMediaStreamSource(mediaStream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.72;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          if (cancelled) return;
          analyser.getByteFrequencyData(dataArray);

          const nextLevels = Array.from({ length: barCount }, (_, idx) => {
            const binIndex = Math.min(dataArray.length - 1, idx * 2 + 1);
            const normalized = dataArray[binIndex] / 255;
            return Math.max(0.18, Math.min(1, normalized * 1.45));
          });

          setLevels(nextLevels);
          animationId = requestAnimationFrame(tick);
        };

        animationId = requestAnimationFrame(tick);
      } catch {
        // Se o usuário já concedeu permissão ao SpeechRecognition, o medidor cai graciosamente no visual padrão
        setLevels(Array(barCount).fill(0.2));
      }
    }

    startMeter();

    return () => {
      cancelled = true;
      if (animationId) cancelAnimationFrame(animationId);
      if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop());
      }
      if (audioContext && audioContext.state !== "closed") {
        audioContext.close().catch(() => {});
      }
    };
  }, [isActive, barCount]);

  return levels;
}