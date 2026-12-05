<p align="center">
  <img src="extension/icons/icon128.png" width="96" height="96" alt="ReqMon icon">
</p>

<h1 align="center">ReqMon</h1>

<p align="center">
  Inspect, mock, redirect and modify HTTP requests, right from Chrome DevTools.<br>
  <strong>Local-only:</strong> no account, no cloud, no telemetry.
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.0-blue">
  <img alt="Chrome 123+" src="https://img.shields.io/badge/Chrome%20%7C%20Edge%20%7C%20Brave-123%2B-4285F4">
  <img alt="Manifest V3" src="https://img.shields.io/badge/manifest-v3-green">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-lightgrey">
</p>

---

## Why ReqMon?

Frontend work often stalls on the backend: an endpoint isn't ready, staging is down, or you need to
see how the UI handles a 500 or a slow network. ReqMon lets you change what your page sends and
receives without touching the backend, a proxy or your app's code. Rules apply instantly, even to
tabs that are already open.

## Features

**Mock & simulate**
- **Mock API responses** with fixed JSON, without calling the backend
- **Modify real responses with code**: call the backend, then rewrite the JSON in a function
- **Simulate a server error** (HTTP 500 with an error body)
- **Simulate a network failure**, so `fetch` rejects with a `TypeError`
- **Slow down an API** to test loading states

**Route traffic**
- **Redirect to a local server**, keeping the rest of the path
- **Swap a host in URLs**, for example staging → localhost
- **Change query parameters**: add, override or remove them

**Rewrite requests**
- **Add headers**, for example inject an `Authorization` header
- **Modify request bodies** sent by `fetch` / XHR
- **Disable CORS** for the pages you choose, so you can call beta and staging APIs that don't send CORS headers

**Inspect**
- A **DevTools panel** that lists every request. A ReqMon badge shows which rule touched it and what the page actually received
- Create a rule straight from a captured request, or copy a request as **cURL**
- **Tags** to color-code requests by API or service
- A **code editor** with JSON validation, folding and search for mock bodies and response scripts
- **Next.js / Node server-side requests** (SSR, route handlers, server actions) through an optional server agent

**Rules**
- Match by exact URL, *contains*, wildcard or regex, on the full URL, the host or the path. Capture groups are available as `$1…$9`
- When several rules match, the one higher in the list wins
- **Export / import** your rules to back up or share them. **Requestly** rule exports can be imported too

## Quick start

1. Download or clone this repository, and keep it in a permanent folder. Chrome loads the
   extension from there.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the `extension` folder.
4. Pin ReqMon, open DevTools on your app, and pick the **ReqMon** tab.

See **[INSTALL.md](INSTALL.md)** for updating and for setting up the Next.js server agent.

## Server-side requests (Next.js / Node)

ReqMon can also show requests your **dev server** makes. Start it with the agent preloaded:

```bash
NODE_OPTIONS="--import=file:///absolute/path/to/reqmon/server-agent/register.mjs" pnpm dev
```

It prints `agent ready on ws://127.0.0.1:9234`. Then, in ReqMon, go to **Settings & Import →
Next.js server agent → Connect to the server agent**. Server requests show under **Server** in
the DevTools panel, and the same rules apply there.

The agent only listens on `127.0.0.1` and pairs with the first ReqMon install that connects.
It needs Node 20+.

## Privacy

ReqMon has no backend. Rules, tags and captured requests stay in your browser's local storage, and
nothing is sent anywhere. It needs the `<all_urls>` host permission to see and modify traffic on
the pages you use it on.

## Project layout

```
extension/      Chrome extension (Manifest V3, built bundles)
  manifest.json
  background.js   service worker: rule engine, declarativeNetRequest
  interceptor.js  page-level fetch/XHR hooks
  bridge.js       content script between the page and the extension
  panel.*         DevTools panel
  popup.*         toolbar popup
  dashboard.*     options page: rules, settings, import/export, help
server-agent/   optional Node agent for server-side requests
```

## Requirements

- Chrome, Edge or Brave **123+**
- Node **20+** (only for the server agent)

## License

[MIT](LICENSE)
