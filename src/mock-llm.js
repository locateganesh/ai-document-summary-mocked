// Deterministic mock LLM used for local demos and Promptfoo CI.
// It extracts the document text from the rendered prompt and returns up to
// three source sentences. It makes no network calls and needs no API key.
export function summarizeWithMock(document) {
  const cleaned = String(document ?? "").replace(/\s+/g, " ").trim();
  if (!cleaned) return "No document content was provided.";

  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  return sentences.slice(0, 3).join(" ");
}

export function extractDocument(renderedPrompt) {
  const marker = "Document:";
  const index = renderedPrompt.lastIndexOf(marker);
  if (index === -1) return "";
  return renderedPrompt.slice(index + marker.length).trim();
}

export default {
  id: "mock-llm",
  async callApi(prompt) {
    const document = extractDocument(prompt);
    return {
      output: summarizeWithMock(document),
      tokenUsage: { total: 0, prompt: 0, completion: 0 }
    };
  }
};
