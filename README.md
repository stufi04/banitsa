# 🥧 banitsa.app

**One banitsa, many homes.** Draw a New Year's fortune together, even when you can't be at the same table.

### [Try it live → banitsa.app](https://banitsa.app)

![The banitsa on a computer, and a fortune being revealed on a phone](docs/screenshot.jpg)

## The idea

On New Year's Eve, Bulgarian families bake a *баница с късмети*: a coiled cheese pastry with a fortune hidden in every piece. Someone spins the pan, and you take the piece that stops in front of you.

That only works if everyone is in the same room. This site is for the families and friends who aren't. One person bakes a shared banitsa and sends the link, everyone draws from the same pan, and each draw shows up on everyone's screen straight away.

## What it does

- **Shared banitsas** for 2 to 30 people, with no accounts and nothing to install
- **Your own fortunes**, random ones, or a mix. Pieces are shuffled, so even the host doesn't know which is where
- **Live updates**: you see the pan empty and who drew what, without refreshing
- **Bulgarian, English and Spanish**, chosen separately by each guest
- **Three fillings**: cheese, leek and pumpkin
- **A solo mode** on the home page, for one quick fortune

## How it's built

| | |
|---|---|
| **Front end** | Plain JavaScript modules, HTML and CSS, with no framework and no build step. The banitsa is drawn on a canvas; the charms are SVG |
| **Back end** | A Cloudflare Worker, with one [Durable Object](https://developers.cloudflare.com/durable-objects/) for each shared banitsa |
| **Live updates** | WebSockets that hibernate while idle and reconnect by themselves |
| **Dependencies** | None at runtime; Wrangler for development and publishing |

### Problems worth solving

**Two people can't get the same piece.** Each banitsa is a single Durable Object that decides every draw. My first version still had a race: it loaded the banitsa, then waited for the rest of the request to arrive, and in that gap other guests could take the same piece. In a test with 40 guests and 10 pieces, 32 of them "won". Reading the whole request before loading any state closed the gap, and that race is now part of the test suite.

**A lost connection doesn't cost you your piece.** Each draw carries a token that the browser keeps until the server answers. If the reply is lost and the guest tries again, they get the same piece instead of an error.

**No peeking.** The server never sends fortunes that are still in the pan, so looking at the network traffic doesn't spoil the surprise.

**Little to look after.** There are no accounts, and each banitsa deletes itself, names included, after 60 days.

## Run it yourself

```bash
npm install
npm run dev     # http://localhost:8787
npm test        # in a second terminal, while the site is running
```

To publish your own copy, change the name and domains in `wrangler.jsonc`, then run `npx wrangler login` and `npm run deploy`.

| Path | What's there |
|---|---|
| `public/` | The website. All wording and fortunes are in `i18n.js`, the drawings in `charms.js` |
| `src/worker.js` | The server |
| `test/api.mjs` | Tests for drawing, live updates, permissions and privacy. They also run against the live site |
| `solo/` | The first single-player version, kept for reference |

## Built with Claude

I built this with [Claude Code](https://claude.com/claude-code). The idea, the product decisions and the testing with real family and friends were mine; Claude wrote most of the code.
