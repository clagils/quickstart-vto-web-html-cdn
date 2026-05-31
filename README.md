# Vitraun VTO Quickstart — HTML + CDN

Sample repository to integrate Virtual Try-On in **plain HTML** (Shopify, VTEX, WooCommerce themes, landing pages) using `@vitraun/webar` via **jsDelivr**.

Each folder under `vto-quickstart/` is an independent repository — publish this directory as its own repo.

## Prerequisites

- **merchant-id** and **widget-id** from the Vitraun panel
- Page served over **HTTPS** in production
- Domain on the channel allowlist (when applicable)

## Setup

```bash
cp .env.example .env
# Edit .env with your keys
npm install
```

**Do not** commit `.env`.

## Run locally

```bash
npm run dev
```

Open `http://localhost:3005`.

Leave `VITE_TRYON_ENV` empty to use the **production** Vitraun API. Optional `env` / port variables are for a private local stack only — see Vitraun deployment docs.

## Structure

| File | Purpose |
|------|---------|
| `.env` | Credentials and runtime options (not versioned) |
| `.env.example` | Template for `.env` |
| `index.html` | Sample PDP with `<vitraun-vto>` |
| `src/main.js` | Loads CDN script, widget attributes, and `open()` |
| `src/cart-handlers.js` | `addToCart` / checkout handlers |
| `src/config/vitraun-config.js` | Reads `VITE_*` from `.env` via Vite |

## Flow

1. Vite serves the page and injects `import.meta.env` from `.env`.
2. `src/main.js` loads `@vitraun/webar` from jsDelivr and registers `<vitraun-vto>`.
3. The user clicks **Try on** → `widget.open()`.
4. The widget calls **embed-init** and loads `vtoUrl` inside Shadow DOM.
5. Cart events arrive as `CustomEvent` on the element.

## Next steps

- Connect `src/cart-handlers.js` to your store backend
- Pin `VITE_TRYON_WEBAR_VERSION` in `.env` — do not use `@latest` in production
- Docs: [HTML integration](https://docs.vitraun.com)
