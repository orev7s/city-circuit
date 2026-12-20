# City Circuit
A multilingual, mobile-first city trading board game. English, Turkish and right-to-left Arabic. New players choose their local language in the header. Open a room, share its invite link or six-character code, and start with 2–4 seats. For solo games, choose 1–3 local bots. Wait for the offline-ready message on first visit before disconnecting. The game can be added to the home screen on supported browsers.

## Rules
Start with 1,000 credits. Roll 2d6, collect 120 passing Departure, buy unowned cities and collect 20% base rent. On a subsequent lap, landing on your city lets you add one house per city per lap, up to three, at half the purchase price. Each house adds one base rent. The last solvent player wins; after round 16 surviving players compare net worth, sharing ties. Credits have no real-world value.

## Build
Node 24. Run `npm run build` then `npm test`. Icons are checked in as PNG and SVG; resizing the source SVG again requires Inkscape. Worker ESM exports fetch; the production DB binding is `DB`. SQLite migrations are in drizzle/. Sites applies them during deployment. Offline play and the server share a state machine. Authentication is per-seat; room tokens never go in share URLs or public state. Rooms expire after 72 hours without play. Online play requires a connection; reconnect on the same browser to keep your seat. Precached static visuals are separate from room data and include the generated cover and original SVG landmark stamps.

## Clone and run
Install Node 24 or later, clone the repository, then run:
```sh
npm run build
npm test
npm start
```
Open **http://localhost:5173**. There are no packages to install, API keys to supply, or databases to register. PNG icons and game art are included. The Node server stores rooms in `city-circuit.sqlite`; restart it without losing seats. Stop with Ctrl+C. Set `PORT`, `HOST` and `DB_FILE` to override defaults.

For your own online installation, expose the Node server via an HTTPS reverse proxy that preserves the public Host header; set `PUBLIC_ORIGIN=https://your-domain.example`. Example:
```sh
HOST=127.0.0.1 PORT=5173 DB_FILE=./city-circuit.sqlite PUBLIC_ORIGIN=https://your-domain.example npm start
```
Back up the SQLite database while the server is stopped. Expose the game only, not its checkout or its DB. HTTPS (or localhost) is needed for the installable offline mode. On an isolated network the browser game still works against the local server but a plain HTTP address on a phone will not enable service workers. Rooms are private by invitation, not an account-based private service. Anyone holding the invite can claim an available seat before the game starts; seat credentials are kept only on their own device. An online game waits on a disconnected player's turn so that they can rejoin from the same browser. Sessions expire after 72 hours without an action.

## Hosting split
Production uses the same fetch handler, with the provider's D1 binding instead of Node's SQLite adapter. Standalone Node hosting above is independent of ChatGPT Sites. When publishing a separate copy to Sites, register **your own** Site; do not reuse the upstream project identifier. Do not commit local DB files. To reproduce the build tests from a clean clone, run `npm run build && npm test`. No mobile application-store installation is needed.
