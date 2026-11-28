# Pritidipa Das

**A personal AI workspace for research, writing, learning and building.**

[Open the app](https://pritidipadas.github.io/cnextjs-ai-chatbot/) · [Source code](https://github.com/PRITIDIPADAS/cnextjs-ai-chatbot)

## Choose private AI first

1. Open the app using the link above.
2. New visitors start in **Private, on-device** mode. On the home screen, select **Load & use private AI** to begin the one-time model download.
3. The app checks the GPU's WebGPU features before choosing a compatible model. It tries SmolLM2 360M q4f16 (about 376 MB) when supported, otherwise q4f32 (about 580 MB). On GPUs that support `shader-f16`, it can fall back to SmolLM2 135M q0f16 (about 360 MB). It also retries model initialization through a second CDN.
4. When loading completes, prompts are processed in the browser on your device. The browser caches model files where supported, so later visits can initialise from the cache.

The **Private / Cloud** switch stays visible in the top bar, so visitors can change modes from any screen. A visitor's choice is remembered in that browser. If private mode was selected, the app reloads the local model on their next visit. Cloud mode is optional and must be selected by the visitor; the shared gateway can be temporarily unavailable.

No API account, API key, paid credits or separate model-provider account is needed for the on-device option. It requires a WebGPU-compatible browser and device. Recent Chrome or Edge on a supported computer is recommended. If WebGPU is unavailable, the local model cannot run on that device.

Optional shared cloud AI uses automatic provider fallback. It first tries **OVHcloud AI Endpoints' Olala-v1.0-mini-7A1B** model. It then tries the official [Kilo AI Gateway](https://kilo.ai/docs/gateway), first with Kilo's dynamic **Auto Free** route (`kilo-auto/free`) and then with the live-catalogue free model **Baidu ERNIE-5.5-Flash-Preview** (`baidu/ernie-5.5-flash-preview:free`). Kilo documents anonymous access for free models, with IP-based rate limits; its free route can select upstream providers that log prompts or use them to improve their services. The app then tries [llmfaucet](https://github.com/llmfaucet/llmfaucet), an experimental shared gateway, followed by [AI Horde](https://haidra-org.github.io/AI-Horde/), a free volunteer-run service with an OpenAI-compatible browser endpoint and anonymous access. AI Horde checks its live worker catalogue and fails fast when the queue is predicted to be unavailable, but anonymous requests have the lowest priority and may be slower. None of the services is guaranteed to be online, and free model catalogues can change. Prompts and attached text are sent outside your browser to whichever provider answers. Do not send sensitive or confidential information. If all cloud routes fail, the app can use the on-device model if it has already been loaded.

The built-in model is **SmolLM2 Instruct** through [WebLLM](https://github.com/mlc-ai/web-llm): normally the 360M model, with a smaller 135M q0f16 fallback on GPUs that support `shader-f16`. It is deliberately small so it can run in a browser. Its answers are much less capable than large hosted models, and it may make mistakes. It is suitable for short general tasks, basic explanations and drafting, not high-stakes decisions or unsupervised research. Verify facts and citations independently.

The first run downloads model files from the model host and browser CDN. After that, WebLLM caches the model in browser storage where supported. Chat prompts and model inference stay in the browser when using the on-device model; do not confuse this with the optional remote API mode.

## Features

- Six modes: General, Research, Writing, Study, Coding and Ideas.
- Conversation history with search, switching and deletion.
- On-device AI model that requires no API key.
- Private mode is selected by default for new visitors. The model download starts only after they choose to load it.
- Optional no-key cloud AI with automatic fallback: OVHcloud Olala Mini, experimental llmfaucet, then anonymous AI Horde community workers. The llmfaucet routing selector applies to its route only; availability and queue speed are not guaranteed.
- Optional OpenAI-compatible chat endpoint for users who already have one.
- Utility commands: /help, /time, /date, /calc, /outline, /flashcards, /research and /focus.
- Research desk with live no-key searches of Crossref and Europe PMC, plus discovery links to Google Scholar, OpenAlex, arXiv, PubMed and Semantic Scholar.
- Notes library with create, edit, search and save-response actions.
- Text, Markdown, CSV, JSON and source-code file context.
- Focus timer with 25-minute work, 5-minute break and 15-minute break.
- Browser voice input where supported.
- Markdown chat export and JSON workspace backup/restore.
- Dark/light theme, responsive layout and keyboard shortcuts.

## Free research API search (no key)

The Research desk can search Crossref and Europe PMC directly from the browser. These public scholarly metadata APIs do not require an API key or payment. They return publication records and links; they are not hosted AI chat models and do not generate assistant responses. Search availability depends on each service and your network.

## Optional remote API mode

The app retains a generic OpenAI-compatible endpoint for users who are eligible under the provider's terms. This is optional and is not needed for the on-device model or the no-key literature search. Some hosted AI API services require account holders to be at least 18, so check the current provider terms and do not create or use an account unless you meet its eligibility requirements. Never paste API keys into GitHub, commits, URLs or public files. Browser-side keys can be exposed to anyone with access to browser developer tools. A public/shared deployment should use a protected server-side proxy. Free quotas, where offered, can change or be unavailable; no shared or borrowed keys are included in this repository.

## Publish with GitHub Pages

This repository is published through GitHub Pages from the main branch. If publishing needs to be reconfigured, open Settings → Pages, choose Deploy from a branch, select main and /(root), then save.

App URL: https://pritidipadas.github.io/cnextjs-ai-chatbot/

## Privacy and limitations

- Conversations and notes are stored in this browser profile’s local storage, are not synced across devices, and are not encrypted by this app.
- The app has no analytics, user accounts or hosted database.
- In private mode, on-device model inference runs in the browser after model files have been downloaded. The Private / Cloud choice is remembered on that device.
- In cloud mode, prompts and attached file text are sent to OVHcloud, llmfaucet or AI Horde, whichever provider answers.
- Optional remote API mode sends prompts to the configured provider.
- Attached files are read as text in the browser and added to the next model request.
- Research links open external services. Verify publications, methods, data and citations at the original source.

## Technology

Vanilla HTML, CSS and JavaScript · WebLLM · WebGPU · Web Storage · Fetch API · Service Worker · Web App Manifest.

Run `node scripts/validate.mjs` with Node.js 22 or newer to check the inline JavaScript syntax, web app manifest, service-worker assets and configured Kilo routes. The script has no third-party dependencies.

Built for **Pritidipa Das** · [@PRITIDIPADAS](https://github.com/PRITIDIPADAS).
