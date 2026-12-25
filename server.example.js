/**
 * Optional Secure AI Backend Proxy Example (Node.js)
 * -------------------------------------------------------------------------
 * Keeps your AI API key safely on the server using environment variables.
 * NEVER expose API keys inside frontend JavaScript or public GitHub repos!
 *
 * Run locally:
 *   cp .env.example .env
 *   AI_API_KEY=your_key_here node server.example.js
 */

const http = require("http");

const PORT = process.env.PORT || 3001;
const AI_API_KEY = process.env.AI_API_KEY || "";

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "POST" && req.url === "/api/chat") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      try {
        const { lang, level, scenario, message } = JSON.parse(body || "{}");
        if (!AI_API_KEY) {
          res.writeHead(503, { "Content-Type": "application/json" });
          return res.end(
            JSON.stringify({
              error: "AI_API_KEY not configured on server. Frontend will use Demo Mode."
            })
          );
        }

        // Plug in your preferred LLM provider REST call here using AI_API_KEY.
        // Example response shape expected by js/ai-teacher.js:
        const payload = {
          reply: `[Server connected for ${lang} ${level} (${scenario})] Great reply: "${message}". Keep going!`,
          corrected: null,
          hindi: "Server environment variable ke saath surakshit roop se connect ho gaya hai."
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(payload));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid request JSON" }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`LINGO optional AI backend running on http://localhost:${PORT}`);
});
