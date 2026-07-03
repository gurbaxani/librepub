# LibrePub

**LibrePub** is a free and open source platform where authors can freely create, publish, and distribute their books in **mobi**, **epub**, and **PDF** formats — and let their readers **pay what they want**.

> Empowering authors with full control over their work. No gatekeepers, no locked formats, no predatory pricing.

## Philosophy

Publishing should be accessible to everyone. LibrePub puts authors first:

- **Freedom** — Publish your work without platform lock-in. Your books, your rights.
- **Open formats** — Generate mobi (Kindle), epub (universal), and PDF (print-ready) from a single source.
- **Pay what you want** — Let readers decide the value. Set a suggested price, or let them name their own.
- **Open source** — The entire platform is transparent, forkable, and community-driven.

## Features

- 📖 Author dashboard — manage your books, track downloads and contributions
- 📚 Multi-format generation — mobi, epub, PDF from a single manuscript
- 💰 Pay-what-you-want pricing — minimums, suggested prices, or completely free
- 🏗️ Built with [SvelteKit](https://svelte.dev/) — fast, modern, and accessible
- 🎨 Customizable storefronts for authors
- 🔗 Permanent links — your books stay accessible, always
- 🗄️ [PocketBase](https://pocketbase.io/) backend — real-time database, authentication, file storage

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/) (recommended) or npm/yarn

### Development

```sh
# Install dependencies
pnpm install

# Start the development server
pnpm dev

# Open in your browser
pnpm dev -- --open
```

### Building for Production

```sh
pnpm build
pnpm preview
```

## Tech Stack

| Layer             | Technology                                 |
| ----------------- | ------------------------------------------ |
| Framework         | [SvelteKit](https://svelte.dev/)           |
| Language          | TypeScript                                 |
| Styling           | Tailwind CSS                               |
| Backend & DB      | [PocketBase](https://pocketbase.io/)       |
| Markdown          | MDsveX                                     |
| Adapter           | Static (can deploy anywhere)               |
| Formats           | mobi, epub, PDF (via Calibre / pandoc)     |

## Roadmap

- [ ] Manuscript upload and management
- [ ] Multi-format export pipeline (mobi, epub, PDF)
- [ ] Pay-what-you-want payment integration
- [ ] Author dashboard with analytics
- [ ] Reader storefront / browsing
- [ ] DRM-free download links
- [ ] Federation / ActivityPub integration

## Contributing

LibrePub is in early development. Contributions of all kinds are welcome — code, design, documentation, ideas.

1. Fork the repo
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

*Built with ❤️ for authors, readers, and the open web.*
