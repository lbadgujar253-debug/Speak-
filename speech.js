/* ==========================================================================
   LINGO Speech Engine — Text-to-Speech (TTS) & Voice Recognition (STT)
   ========================================================================== */

window.LINGO_SPEECH = (function () {
  const hasTTS = typeof window !== "undefined" && "speechSynthesis" in window;
  const SpeechRecognitionCtor =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition || null
      : null;

  let currentRecognition = null;
  let voicesCache = [];

  function loadVoices() {
    if (!hasTTS) return [];
    voicesCache = window.speechSynthesis.getVoices() || [];
    return voicesCache;
  }

  if (hasTTS) {
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function pickVoice(langCode) {
    const voices = voicesCache.length ? voicesCache : loadVoices();
    const prefix = langCode.split("-")[0].toLowerCase();
    return (
      voices.find((v) => v.lang.toLowerCase() === langCode.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function speak(text, langCode, rate) {
    if (!text) return false;
    if (!hasTTS) {
      if (window.LINGO_APP && window.LINGO_APP.showToast) {
        window.LINGO_APP.showToast(
          "Is browser mein audio pronunciation supported nahi hai. Android Chrome ya modern browser use karein."
        );
      }
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langCode || "en-US";
      utter.rate = typeof rate === "number" ? rate : 0.92;
      utter.pitch = 1.0;
      const chosen = pickVoice(utter.lang);
      if (chosen) utter.voice = chosen;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (err) {
      console.warn("TTS failed:", err);
      return false;
    }
  }

  function stopSpeaking() {
    if (hasTTS) {
      window.speechSynthesis.cancel();
    }
  }

  function listen(langCode, callbacks) {
    const cb = callbacks || {};
    if (!SpeechRecognitionCtor) {
      if (cb.onUnsupported) {
        cb.onUnsupported(
          "Aapka browser/device voice input support nahi karta. Kripya Android Chrome use karein ya neeche typing se practice karein."
        );
      }
      return false;
    }

    stopListening();

    try {
      const rec = new SpeechRecognitionCtor();
      currentRecognition = rec;
      rec.lang = langCode || "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onstart = () => {
        if (cb.onStart) cb.onStart();
      };
      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (cb.onResult) cb.onResult(transcript);
      };
      rec.onerror = (event) => {
        if (cb.onError) {
          const msg =
            event.error === "not-allowed"
              ? "Microphone permission allow karein, phir dobara try karein."
              : "Awaaz clear nahi mili. Shant jagah se dobara bolein ya type karke practice karein.";
          cb.onError(msg);
        }
      };
      rec.onend = () => {
        currentRecognition = null;
        if (cb.onEnd) cb.onEnd();
      };
      rec.start();
      return true;
    } catch (err) {
      if (cb.onError) cb.onError("Voice recognition start nahi ho paya.");
      return false;
    }
  }

  function stopListening() {
    if (currentRecognition) {
      try {
        currentRecognition.stop();
      } catch (e) {
        // ignore stop errors
      }
      currentRecognition = null;
    }
  }

  function similarityScore(expected, spoken) {
    const clean = (s) =>
      String(s || "")
        .toLowerCase()
        .replace(/[^a-zäöüß0-9\s]/gi, "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    const a = clean(expected);
    const b = clean(spoken);
    if (!a.length || !b.length) return 0;
    let matched = 0;
    const bSet = new Set(b);
    a.forEach((word) => {
      if (bSet.has(word)) matched += 1;
    });
    return Math.round((matched / a.length) * 100);
  }

  return {
    isTTSSupported: () => hasTTS,
    isSTTSupported: () => Boolean(SpeechRecognitionCtor),
    speak,
    stopSpeaking,
    listen,
    stopListening,
    similarityScore
  };
})();
