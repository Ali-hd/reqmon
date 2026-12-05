# ReqMon 1.0.0

Local tool to inspect, mock, redirect and modify HTTP requests. No account, no cloud.

## Install

1. Unzip into `~/Documents`, so you get `~/Documents/reqmon` (the commands below assume this path).
   Chrome loads the extension from that folder, so don't delete or move it.
2. In Chrome, open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select `reqmon/extension`.
4. Pin ReqMon from the puzzle-piece menu. Open DevTools on your app and pick the **ReqMon** tab.

## Update

Unzip the new version **into the same place**, replacing the `reqmon` folder, then click ↻ on ReqMon in
`chrome://extensions`.

Keep the same folder path. Chrome ties your saved rules to it, so a different folder means
starting with no rules. To be safe, export your rules first (**Settings & Import → Export**).

## Server-side requests (optional, Next.js / Node)

ReqMon sees requests made by your Next.js server (SSR, route handlers, server actions) when the dev
server runs with its agent. Set up a `reqmon-dev` command once:

1. Add this line to `~/.zshrc` (or `~/.bashrc`). For npm or yarn, end it with `npm run dev` or `yarn dev`:

   ```bash
   alias reqmon-dev='NODE_OPTIONS="--import=file://$HOME/Documents/reqmon/server-agent/register.mjs" pnpm dev'
   ```

   Unzipped somewhere else? Use that folder's absolute path instead of `$HOME/Documents/reqmon`.
2. Reload your shell: `source ~/.zshrc` (or open a new terminal).
3. In your app's folder, run `reqmon-dev` instead of `pnpm dev`. It prints
   `agent ready on ws://127.0.0.1:9234`.
4. Once, in ReqMon: **Settings & Import → Next.js server agent → Connect to the server agent**.
   Server requests then show in the DevTools panel under **Server**.

If your project already sets `NODE_OPTIONS`, add the `--import=…` flag to it rather than replacing it.
Without the alias, the same thing as a one-off:

```bash
NODE_OPTIONS="--import=file://$HOME/Documents/reqmon/server-agent/register.mjs" pnpm dev
```

The agent only listens on 127.0.0.1 and pairs with the first ReqMon install that connects. If you
reinstall from a different folder, delete `~/.reqmon/trusted-extension.json` to pair again.

Requires Chrome, Edge or Brave 123+, and Node 20+ for the server agent.
