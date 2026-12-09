import { PERFIL_VOICE_COMMANDS } from "../../../constants/VoiceCommand/voiceCommands";
import { useVoiceNavigation } from "../../../hooks/VoiceNavigation/useVoiceNavigation";
import { useAudioLevel } from "../../../hooks/VoiceNavigation/useAudioLevel";
import "./VoiceControl.css";

export function VoiceControl({
  commands = PERFIL_VOICE_COMMANDS,
  onCommand,
  keepAlive = true,
  floating = true,
}) {
  const {
    isSupported,
    isListening,
    transcript,
    lastMatched,
    error,
    toggleListening,
  } = useVoiceNavigation({
    commands,
    onCommand,
    lang: "pt-BR",
    keepAlive,
  });

  const levels = useAudioLevel(isListening, 5);

  if (!isSupported) {
    return null;
  }

  const hasFeedback = Boolean(transcript || lastMatched || error);

  return (
    <section
      className={`voice-control ${floating ? "is-floating" : "is-inline"} ${
        isListening ? "is-listening" : ""
      }`}
      aria-label="Acessibilidade por comando de voz"
    >
      {hasFeedback && (
        <div className="voice-control__popover" aria-live="polite">
          {transcript && (
            <p className="voice-control__transcript">“{transcript}”</p>
          )}
          {lastMatched && (
            <p className="voice-control__matched">{lastMatched}</p>
          )}
          {error && (
            <p className="voice-control__error" role="alert">
              {error}
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        className={`voice-control__fab ${isListening ? "is-listening" : ""}`}
        onClick={toggleListening}
        aria-pressed={isListening}
        title={isListening ? "Desativar comando de voz" : "Ativar comando de voz"}
      >
        <span className="voice-control__bars" aria-hidden="true">
          {levels.map((level, index) => (
            <span
              key={index}
              className="voice-control__bar"
              style={{
                transform: `scaleY(${isListening ? level : 0.25})`,
              }}
            />
          ))}
        </span>

        <span className="voice-control__label">
          {isListening ? "Ouvindo" : "Voz"}
        </span>
      </button>
    </section>
  );
}