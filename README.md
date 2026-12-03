# Beyond the Bio

Beyond the Bio is a mobile-first prototype for the CHI 2027 Digital Experience Competition. Try a fictional researcher identity, find a reason to start a conversation, then use an in-person QR exchange to explore how explicitly shared details can make the suggestion more useful.

## Run

From the directory containing `index.html`, run `python -m http.server 8765` and open `http://localhost:8765/`. No build step, configuration, API key, or sign-in is required. For public deployment, serve this directory at the site root (or GitHub Pages project root). A QR code uses the current site URL; a localhost QR code cannot be used on a separate phone.

See [the walkthrough](walkthrough.html) for the captioned video and transcript.

## Try the guided example

1. Select **Try the guided example** to view Alex and Sam’s public-stage conversation card. Expand **Profile evidence** to see where a suggestion came from.
2. Select **Meet & request more**. The QR code and text link open a simulated request. Use **Switch to the owner’s view** to try the rest of the flow on the same device.
3. Select one or more fields and approve, or select **Not now**. Compare the updated card with the public-stage example.
4. Open **Your demo profile** to try another fictional identity or make temporary edits. Running the guided example again resets demo edits.

## What is functional

- Fictional directory, lookup by ID, temporary profile edits, field selection, live QR link creation, and an interactive approval or denial.
- Field visibility controls the demo’s public profile view and the other researcher’s fields cited in its suggestions. The QR link contains only fictional participant IDs.
- Public-stage and per-field post-confirmation LLM examples are prepared in advance for the unchanged guided pair. Other comparisons, including edited profiles, use labeled local text rules.

## What is simulated

The requester and owner are roles in one browser page, not authenticated accounts. Another device can open the request and run its own simulation; there is no shared state between devices. Fictional restricted fields ship with the demo and are not secrets. No live LLM, official CHI account, attendee directory, or programme data is used.

The app has no analytics, cookies, or profile backend. Temporary edits stay in page memory. QR codes are generated in the browser. The hosting provider may process ordinary web access logs.

## Dependencies and credit

Static HTML, CSS, and JavaScript. `vendor/qrcode.js` is [qrcode-generator v1.4.4](https://www.npmjs.com/package/qrcode-generator/v/1.4.4) by Kazuhiko Arase, licensed under MIT. OpenAI GPT-6.2 Sol through OpenCode assisted with prototype code, fictional content, and prepared example prompts. The app code is released under [MIT](LICENSE); the vendor retains its [own copyright and licence](vendor/LICENSE).
