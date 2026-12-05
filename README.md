# AI Document Summary — Mock LLM + Promptfoo + Docker Compose

A small Node.js 22 example demonstrating a Promptfoo evaluation gate before Docker Hub publishing and Docker Compose deployment.

## What is mocked?

The LLM is deliberately simulated by `src/mock-llm.js`. It extracts the document from the rendered prompt and returns the first three sentences. Promptfoo uses the same deterministic provider through `promptfoo/mock-provider.js`.

- No OpenAI account or API key is required.
- No model API calls or network access are made by the mock.
- The mock demonstrates pipeline wiring and basic deterministic assertions; it does **not** measure real model quality, semantic accuracy, or hallucination resistance.

## Requirements

- Node.js 22
- Docker Engine and Docker Compose (for container execution)
- Promptfoo CLI (can be run using `npx`)

## Run locally without Docker

```bash
npm ci
npm test
npx promptfoo@latest eval -c promptfoo/promptfooconfig.yaml
npm start
```

Try the API:

```bash
curl http://localhost:3000/health

curl -X POST http://localhost:3000/api/summarize \
  -H "Content-Type: application/json" \
  -d '{"document":"Acme revenue increased by 25 percent. The company opened three offices. It hired 40 people."}'
```

## Run with Docker Compose

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f summary-api
```

Then call `http://localhost:3000/api/summarize`.

Stop:

```bash
docker compose down
```

## GitHub Actions and Docker Hub

Create a Docker Hub repository named `ai-document-summary`.

Add these GitHub repository **Actions secrets**:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

No `OPENAI_API_KEY` is needed because the evaluation uses the mock provider.

The workflow:
1. Runs Node.js unit tests.
2. Runs Promptfoo with the deterministic mock provider.
3. Builds and pushes a commit-SHA image and `latest` to Docker Hub.
4. Deploys the commit-SHA image with Docker Compose on a self-hosted runner.

The self-hosted runner must have Docker Engine and the Docker Compose plugin installed, access to the target Docker daemon, and permission to pull the Docker Hub repository. Configure a GitHub `production` environment if environment approvals are desired.

## Deployment image selection

The workflow exports `IMAGE` as `dockerhub-user/ai-document-summary:<commit-sha>`. Compose uses that value to pull and deploy the exact image that was built after the evaluation passed.

## Important production note

This is a CI/CD demonstration. The mock returns source sentences and does not behave like a language model. Replace it with a real model provider and representative evaluation dataset before treating Promptfoo results as an AI quality or safety signal.
