// Promptfoo custom JavaScript provider.
// This provider deliberately simulates an LLM locally: no API key, network,
// or external model is used during evaluation.

import {
  extractDocument,
  summarizeWithMock
} from "../src/mock-llm.js";

export default class MockLLMProvider {

  id() {
    return "mock-llm";
  }

  async callApi(prompt, context, options) {
    const document = extractDocument(prompt);

    return {
      output: summarizeWithMock(document),
      tokenUsage: {
        total: 0,
        prompt: 0,
        completion: 0
      }
    };
  }
}
