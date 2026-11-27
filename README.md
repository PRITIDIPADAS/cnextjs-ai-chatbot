# Pritidipa Das

**A personal AI workspace for research, writing, learning and building.**

[Open the app](https://pritidipadas.github.io/cnextjs-ai-chatbot/) · [Source code](https://github.com/PRITIDIPADAS/cnextjs-ai-chatbot)

## Choose private AI first

1. Open the app using the link above.
2. On the home screen, the first card is **Private, on-device**. Select **Load & use private AI**.
3. Allow the model to download and initialise once. It is estimated to need about 376 MB of graphics memory; the first download may take a while.
4. The app switches to private mode when loading completes. Prompts are then processed in your browser on your device.

The **Private / Cloud** switch stays visible in the top bar, so visitors can change modes from any screen. A visitor's choice is remembered on that browser. If private mode was selected, the app loads the local model again on their next visit. The cloud route remains the default for new visitors, but it is always possible to choose private mode.

No API account, API key, paid credits or separate model-provider account is needed for the on-device option. It requires a WebGPU-compatible browser and device. Recent Chrome or Edge on a supported computer is recommended. If WebGPU is unavailable, the local model cannot run on that device.

The public site enables **Free cloud AI by default for every visitor**. Nobody has to add an API key or press an enable button. The setting can be turned off separately in each visitor's browser. It sends prompts to the public [llmfaucet gateway](https://github.com/llmfaucet/llmfaucet), which says it routes among several publicly available anonymous/keyless capacity sources. Select `auto:smart` for stronger-reasoning routes, `auto:coding` for coding, `auto:fast` for speed, or `auto` for balanced routing. The gateway's documentation currently lists 20 anonymous requests per day per IP address; this is a per-visitor-network limit, not a pooled allowance guaranteed by this website. The service is experimental, upstream capacity can change, and its API compatibility table still marks chat completions as in progress. Prompts and attached text are sent outside your browser to the gateway and selected upstream provider. Do not send sensitive or confidential information. The app falls back to the on-device model only when it has already been loaded. This mode uses no personal API key and is not guaranteed to be available.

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
