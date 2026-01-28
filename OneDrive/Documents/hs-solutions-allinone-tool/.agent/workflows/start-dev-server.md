---
description: How to start the dev server for a Next.js app and tell the user the correct URL.
---
# Starting the Development Server

When the user asks to "view the app", "run the app", "start the server", or similar, follow these steps:

## Steps

1. **Identify the project directory** containing `package.json` with a `dev` script (e.g., `npm run dev`).
2. **Check for running servers**:
   - Look for an existing `npm run dev` process in the terminal.
   - If running, note the port (usually found near a "Ready" or "Listening on" message).
// turbo
3. **If not running, start it**:
   ```powershell
   npm run dev
   ```
4. **Report the correct URL** to the user:
   - Default is `http://localhost:3000`.
   - **IMPORTANT**: If the terminal shows "Port 3000 is in use", report the **alternate port** shown (usually `http://localhost:3001`).
5. **Advise the user** to open that specific URL in their browser.

## Troubleshooting

- **"Site can't be reached" or "Connection Refused"**: The server is NOT running. Start it with `npm run dev`.
- **Blank page or console errors**: Check the VS Code terminal for build/compile errors.
- **Wrong port**: Always check the terminal output; the actual port is logged there.

## Key Reminder
> Always check the terminal output after `npm run dev`. It shows the exact URL!
