import http from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { summarizeWithMock } from "./mock-llm.js";

const port = Number(process.env.PORT || 3000);
const promptPath = new URL("./prompts/summary.txt", import.meta.url);
const promptTemplate = await readFile(promptPath, "utf8");

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);
    return res.end(JSON.stringify({ status: "UP", llm: "mock" }));
  }

  if (req.method === "POST" && req.url === "/api/summarize") {
    let body = "";
    for await (const chunk of req) body += chunk;

    try {
      const parsed = JSON.parse(body || "{}");
      const document = typeof parsed.document === "string" ? parsed.document : "";

      if (!document.trim()) {
        res.writeHead(400);
        return res.end(JSON.stringify({ error: "Document is required" }));
      }

      const summary = summarizeWithMock(document);
      res.writeHead(200);
      return res.end(JSON.stringify({
        summary,
        provider: "mock-llm",
        promptTemplate
      }));
    } catch {
      res.writeHead(400);
      return res.end(JSON.stringify({ error: "Invalid JSON request body" }));
    }
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Summary API listening on port ${port} (mock LLM)`);
});
