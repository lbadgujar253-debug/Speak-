/* ==========================================================================
   LINGO AI Conversation Teacher — Safe Demo Mode + Optional Backend Proxy
   Never put API keys in frontend JS. Use backend/server.example.js with .env.
   ========================================================================== */

window.LINGO_AI = (function () {
  let lang = "english";
  let level = "Beginner";
  let scenario = "café";
  let messages = [];

  const SCENARIOS = {
    english: {
      café: "Hello! Welcome to LINGO Café. What would you like to order today?",
      intro: "Hi there! I'm your English teacher. Let's practise introducing yourself. What is your name and where are you from?",
      interview: "Good morning! Thanks for joining the interview. Tell me a little about yourself."
    },
    german: {
      café: "Hallo! Willkommen im LINGO Café. Was möchten Sie trinken?",
      intro: "Hallo! Ich bin dein Deutschlehrer. Wie heißt du und woher kommst du?",
      interview: "Guten Tag! Freut mich, Sie kennenzulernen. Warum lernen Sie Deutsch?"
    }
  };

  function getInitialPrompt() {
    const text = (SCENARIOS[lang] && SCENARIOS[lang][scenario]) || SCENARIOS.english.café;
    return {
      role: "ai",
      text,
      hindi:
        lang === "german"
          ? "जवाब जर्मन में लिखें या Mic से बोलें। गलती होने पर मैं प्यार से हिंदी में समझाकर सुधारूँगा!"
          : "अपना जवाब English में लिखें या Mic से बोलें। गलती होने पर मैं आसान हिंदी में समझाऊँगा!"
    };
  }

  function analyzeDemoResponse(userText) {
    const lower = userText.toLowerCase().trim();

    if (lang === "english") {
      if (lower.includes("i am agree")) {
        return {
          reply: "Great point! Let's keep going — what else do you think?",
          corrected: userText.replace(/i am agree/i, "I agree"),
          hindi: "'Agree' एक verb है, इसलिए 'I am agree' नहीं बल्कि 'I agree' बोलते हैं।"
        };
      }
      if (lower.includes("give me") && scenario === "café") {
        return {
          reply: "Sure! Coming right up. Anything else to eat?",
          corrected: userText.replace(/give me/i, "Could I have") + ", please?",
          hindi: "कैफ़े में 'Give me' थोड़ा सख्त लगता है। विनम्र तरीका है: 'Could I have ..., please?'"
        };
      }
      if (lower.includes("my self") || lower.includes("myself ")) {
        return {
          reply: "Nice to meet you! What do you enjoy doing in your free time?",
          corrected: userText.replace(/my\s?self/i, "My name is"),
          hindi: "परिचय देते समय 'Myself Rahul' गलत माना जाता है। सही तरीका है: 'My name is Rahul' या 'I am Rahul.'"
        };
      }
      return {
        reply: `Nice effort! "${userText}" — That sounds clear. Now try adding one more detail to continue our ${scenario} conversation.`,
        corrected: null,
        hindi: "बहुत अच्छा प्रयास! रोज़ 2-3 वाक्य इसी तरह बोलने से confidence तेज़ी से बढ़ता है।"
      };
    }

    // German Demo Coach
    if (lower.includes("ich bin") && lower.includes("jahre")) {
      return {
        reply: "Super! Und was machst du gern in deiner Freizeit?",
        corrected: null,
        hindi: "बढ़िया! जर्मन में उम्र बताने के लिए 'Ich bin ... Jahre alt' बिल्कुल सही structure है।"
      };
    }
    if (lower.includes("ich wollen") || lower.includes("ich mochte") || lower.includes("i want")) {
      return {
        reply: "Alles klar! Kommt sofort. Möchten Sie noch etwas?",
        corrected: "Ich möchte einen Tee, bitte.",
        hindi: "जर्मन में कुछ माँगने का सबसे विनम्र रूप है 'Ich möchte ... bitte' (इख़ म्यॉख़्टे ... बिटे)।"
      };
    }
    if (lower.includes("weil") && !lower.includes("möchte") && !lower.includes("bin") && !lower.includes("habe")) {
      return {
        reply: "Guter Satz! Kannst du das noch einmal mit dem Verb am Ende versuchen?",
        corrected: userText + " ... (verb ko end mein rakhein)",
        hindi: "याद रखें: 'weil' के बाद क्रिया (verb) वाक्य के आख़िर में जाती है।"
      };
    }
    return {
      reply: `Sehr gut! "${userText}" — Prima gemacht! Möchtest du noch einen Satz sagen?`,
      corrected: null,
      hindi: "शाबाश! 'Listen' बटन से उच्चारण सुनकर दोहराएँ।"
    };
  }

  async function callBackendIfConfigured(userText) {
    const endpoint = window.LINGO_PROGRESS.getState().aiBackendUrl;
    if (!endpoint) return null;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, level, scenario, message: userText })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  }

  function resetChat() {
    messages = [getInitialPrompt()];
  }

  function render(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!messages.length) resetChat();

    const backendUrl = window.LINGO_PROGRESS.getState().aiBackendUrl;
    const langCode = lang === "german" ? "de-DE" : "en-US";
    const levels =
      lang === "german"
        ? ["A1", "A2", "B1", "B2", "C1", "C2"]
        : ["Beginner", "Elementary", "Pre-Intermediate", "Intermediate", "Upper-Intermediate", "Advanced"];

    const msgHtml = messages
      .map(
        (m, idx) => `
        <div class="chat-bubble ${m.role}">
          <div>${m.text}</div>
          ${
            m.role === "ai"
              ? `<div class="chat-correction">
                   ${m.corrected ? `<div><strong>Better sentence:</strong> ${m.corrected} <button class="btn btn-soft btn-sm" style="margin-left:6px;" data-ai-retry="${m.corrected.replace(/"/g, "&quot;")}">Practise</button></div>` : ""}
                   ${m.hindi ? `<div class="mt-1 text-small"><strong>Hindi:</strong> ${m.hindi}</div>` : ""}
                   <div class="mt-1"><button class="btn btn-outline btn-sm" data-ai-speak="${m.text.replace(/"/g, "&quot;")}" data-idx="${idx}">🔊 Listen</button></div>
                 </div>`
              : ""
          }
        </div>`
      )
      .join("");

    container.innerHTML = `
      <div class="card mb-2">
        <div class="form-row">
          <div>
            <label class="text-small text-muted">Language</label>
            <select class="form-control" id="ai-lang-select">
              <option value="english" ${lang === "english" ? "selected" : ""}>English</option>
              <option value="german" ${lang === "german" ? "selected" : ""}>German (Deutsch)</option>
            </select>
          </div>
          <div>
            <label class="text-small text-muted">Level</label>
            <select class="form-control" id="ai-level-select">
              ${levels.map((l) => `<option value="${l}" ${level === l ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="flex-between">
          <div class="flex-wrap">
            <button class="level-chip ${scenario === "café" ? "active" : ""}" data-sc="café">Café</button>
            <button class="level-chip ${scenario === "intro" ? "active" : ""}" data-sc="intro">Intro</button>
            <button class="level-chip ${scenario === "interview" ? "active" : ""}" data-sc="interview">Interview</button>
          </div>
          <span class="badge ${backendUrl ? "badge-success" : "badge-secondary"}">
            ${backendUrl ? "Live Backend Connected" : "Demo Mode (Free / Offline)"}
          </span>
        </div>
      </div>

      <div class="chat-shell">
        <div class="chat-messages" id="ai-chat-messages">${msgHtml}</div>
        <div class="chat-input-bar">
          <button class="icon-btn" id="ai-mic-btn" type="button" title="Speak">🎤</button>
          <input id="ai-text-input" type="text" placeholder="Type in ${lang === "german" ? "German" : "English"}..." />
          <button class="btn btn-primary btn-sm" id="ai-send-btn" type="button">Send</button>
        </div>
      </div>

      <div class="card mt-2">
        <details>
          <summary style="cursor:pointer;font-weight:700;">Optional: Secure Backend AI API Setup</summary>
          <p class="text-small text-muted mt-1">
            Frontend mein kabhi bhi API key na daalein. Apna secure proxy endpoint (<code>backend/server.example.js</code>) deploy karke neeche URL save karein. Khaali rakhne par app free Demo Mode mein chalta hai.
          </p>
          <div class="flex-wrap mt-1">
            <input class="form-control" id="ai-backend-input" style="flex:1;min-width:200px;" placeholder="https://your-server.example.com/api/chat" value="${backendUrl}" />
            <button class="btn btn-outline btn-sm" id="ai-save-backend">Save URL</button>
          </div>
        </details>
      </div>
    `;

    const box = container.querySelector("#ai-chat-messages");
    if (box) box.scrollTop = box.scrollHeight;

    container.querySelector("#ai-lang-select").addEventListener("change", (e) => {
      lang = e.target.value;
      level = lang === "german" ? "A1" : "Beginner";
      resetChat();
      render(containerId);
    });

    container.querySelector("#ai-level-select").addEventListener("change", (e) => {
      level = e.target.value;
    });

    container.querySelectorAll("[data-sc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scenario = btn.getAttribute("data-sc");
        resetChat();
        render(containerId);
      });
    });

    const input = container.querySelector("#ai-text-input");
    const send = async () => {
      const text = (input.value || "").trim();
      if (!text) return;
      input.value = "";
      messages.push({ role: "user", text });
      window.LINGO_PROGRESS.addLearningMinutes(1);
      render(containerId);

      const live = await callBackendIfConfigured(text);
      if (live && live.reply) {
        messages.push({
          role: "ai",
          text: live.reply,
          corrected: live.corrected || null,
          hindi: live.hindi || ""
        });
      } else {
        const demo = analyzeDemoResponse(text);
        messages.push({
          role: "ai",
          text: demo.reply,
          corrected: demo.corrected,
          hindi: demo.hindi
        });
      }
      render(containerId);
    };

    container.querySelector("#ai-send-btn").addEventListener("click", send);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") send();
    });

    container.querySelector("#ai-mic-btn").addEventListener("click", () => {
      if (window.LINGO_APP) window.LINGO_APP.showToast("Sun raha hoon...");
      window.LINGO_SPEECH.listen(langCode, {
        onResult: (spoken) => {
          input.value = spoken;
        },
        onError: (msg) => window.LINGO_APP && window.LINGO_APP.showToast(msg),
        onUnsupported: (msg) => window.LINGO_APP && window.LINGO_APP.showToast(msg)
      });
    });

    container.querySelectorAll("[data-ai-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.LINGO_SPEECH.speak(btn.getAttribute("data-ai-speak"), langCode, 0.9);
      });
    });

    container.querySelectorAll("[data-ai-retry]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.getAttribute("data-ai-retry");
        input.focus();
      });
    });

    container.querySelector("#ai-save-backend").addEventListener("click", () => {
      const url = container.querySelector("#ai-backend-input").value;
      window.LINGO_PROGRESS.setAiBackendUrl(url);
      if (window.LINGO_APP) {
        window.LINGO_APP.showToast(url ? "Backend URL saved!" : "Switched to Demo Mode.");
      }
      render(containerId);
    });
  }

  return { render, resetChat };
})();
