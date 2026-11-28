# Pritidipa Das

**A personal AI workspace for research, writing, learning and building.**

[Open the app](https://pritidipadas.github.io/cnextjs-ai-chatbot/) · [Source code](https://github.com/PRITIDIPADAS/cnextjs-ai-chatbot)

## Choose private AI first

1. Open the app using the link above.
2. New visitors start in **Private, on-device** mode. On the home screen, select **Load & use private AI** to begin the one-time model download.
3. The app checks the GPU's WebGPU features before choosing a compatible model. Supported GPUs use SmolLM2 360M q4f16 (about 376 MB of graphics memory); GPUs without `shader-f16` use the q4f32 compatibility variant (about 580 MB).
4. When loading completes, prompts are processed in the browser on your device. The browser caches model files where supported, so later visits can initialise from the cache.

The **Private / Cloud** switch stays visible in the top bar, so visitors can change modes from any screen. A visitor's choice is remembered in that browser. If private mode was selected, the app reloads the local model on their next visit. Cloud mode is optional and must be selected by the visitor; the shared gateway can be temporarily unavailable.

No API account, API key, paid credits or separate model-provider account is needed for the on-device option. It requires a WebGPU-compatible browser and device. Recent Chrome or Edge on a supported computer is recommended. If WebGPU is unavailable, the local model cannot run on that device.

Optional shared cloud AI uses the public [llmfaucet gateway](https://github.com/llmfaucet/llmfaucet). It requires no personal API key, but it is experimental and may be unavailable. The gateway repository currently lists `POST /v1/chat/completions` as in progress, and upstream capacity can change. Anonymous request limits are enforced per visitor IP by the gateway; they are not pooled or guaranteed by this website. Prompts and attached text are sent outside your browser to the gateway and selected upstream provider. Do not send sensitive or confidential information. If the gateway cannot be reached, the app reports that separately and can use the on-device model when it has already been loaded.

The built-in model is **SmolLM2 360M Instruct** through [WebLLM](https://github.com/mlc-ai/web-llm). It is deliberately small so it can run in a browser. Its answers are much less capable than large hosted models, and it may make mistakes. It is suitable for short general tasks, basic explanations and drafting, not high-stakes decisions or unsupervised research. Verify facts and citations independently.

The first run downloads model files from the model host and browser CDN. After that, WebLLM caches the model in browser storage where supported. Chat prompts and model inference stay in the browser when using the on-device model; do not confuse this with the optional remote API mode.

## Features

- Six modes: General, Research, Writing, Study, Coding and Ideas.
- Conversation history with search, switching and deletion.
- On-device AI model that requires no API key.
- Public-site cloud AI is enabled by default for every visitor; no one needs to enter a personal API key or turn it on manually. Visitors can opt out in their own browser.
- Optional experimental no-key cloud AI mode through the public llmfaucet gateway, with balanced, smart, coding and fast routing selectors plus local-model fallback.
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

- Conversations and notes are stored in this browser's local storage and are not synced across devices.
- The app has no analytics, user accounts or hosted database.
- In private mode, on-device model inference runs in the browser after model files have been downloaded. The Private / Cloud choice is remembered on that device.
- In cloud mode, prompts and any attached file text are sent to the shared third-party gateway and its selected upstream provider.
- Optional remote API mode sends prompts to the configured provider.
- Attached files are read as text in the browser and added to the next model request.
- Research links open external services. Verify publications, methods, data and citations at the original source.

## Technology

Vanilla HTML, CSS and JavaScript · WebLLM · WebGPU · Web Storage · Fetch API · Service Worker · Web App Manifest.

Built for **Pritidipa Das** · [@PRITIDIPADAS](https://github.com/PRITIDIPADAS).
