# Pritidipa Das

**A personal AI workspace for research, writing, learning and building.**

[Source code](https://github.com/PRITIDIPADAS/cnextjs-ai-chatbot)

## Features

- Six modes: General, Research, Writing, Study, Coding and Ideas.
- Local conversation history with search, switching and deletion.
- Optional OpenAI-compatible chat endpoint and custom model name.
- Utility commands: /help, /time, /date, /calc, /outline, /flashcards, /research and /focus.
- Research discovery links for Google Scholar, OpenAlex, Crossref, arXiv, PubMed and Semantic Scholar.
- Notes library with create, edit, search and save-response actions.
- Text, Markdown, CSV, JSON and source-code file context.
- Focus timer with 25-minute work, 5-minute break and 15-minute break.
- Browser voice input where supported.
- Markdown chat export and JSON workspace backup/restore.
- Dark/light theme, responsive layout and keyboard shortcuts.

## Publish with GitHub Pages

1. Open repository Settings → Pages.
2. Under Build and deployment, choose Deploy from a branch.
3. Select branch main and folder /(root), then save.
4. Open the Pages URL shown in Settings after publishing finishes.

Expected URL: https://pritidipadas.github.io/cnextjs-ai-chatbot/

## Connect a model

Open Settings & data. Enter an OpenAI-compatible API base URL, model identifier and your own API key, then select Connect model. The key is stored in browser session storage and cleared when the browser session ends.

The default endpoint is https://api.openai.com/v1 and the example model field is gpt-4o-mini.

**Security:** this is a static client-side app. A key entered in the browser may be visible to someone with access to its developer tools. Never embed a secret key in source code, commits or URLs. For shared/public use, configure a private server-side proxy with authentication, rate limits and spending limits. Some providers block browser requests through CORS.

## Privacy and limitations

Conversations and notes are stored in this browser's local storage and are not synced across devices. The app has no analytics, user accounts or hosted database. Local mode provides utility commands and workspace tools; open-ended language-model responses require a model connection. Attached files are read as text in the browser and added to the next model request. Always verify research sources and citations at the original publisher.

## Technology

Vanilla HTML, CSS and JavaScript · Web Storage · Fetch API · Service Worker · Web App Manifest.

Built for **Pritidipa Das** · [@PRITIDIPADAS](https://github.com/PRITIDIPADAS).
