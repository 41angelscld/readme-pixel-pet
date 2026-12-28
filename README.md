# README Pixel Pet

**[Meet MOTE — official product website](https://unform-mote.pages.dev/) · [See plans from 2.99 USDC](https://unform-mote.pages.dev/premium.html?uf=x900000007A)** — Turn a public Solana address into a 3D desktop companion. The free pixel pet below is separate.

[![A portrait of Bean Bloom and Pip Drift](pair.svg)](https://unform-mote.pages.dev/)

Make a tiny companion for your profile. The same seed gives you the same creature. Each one has a name, a palette and a daily status.

**[Make a pet in your browser](https://unform-tools.13angels444.workers.dev/pixel-pet?via=badge&feature=badge)** or run the two small JavaScript modules locally. No packages, tokens, API keys or wallet required.

**Try the three bugs from our Short.** Capitalization changes the design. Open [`bug` · Tofu Cloud](https://unform-tools.13angels444.workers.dev/pixel-pet?via=badge#ecb53f36), [`Bug` · Tofu Orbit](https://unform-tools.13angels444.workers.dev/pixel-pet?via=badge#703a5028) or [`BUG` · Nori Dust](https://unform-tools.13angels444.workers.dev/pixel-pet?via=badge#70a99aa3) to use one on your profile.

## See the 3D companion

[Watch MOTE in action (1:59)](https://unform-mote.pages.dev/#film) to see a creature move from its island to the desktop. You can watch without a wallet or license.

UNFORM also welcomes offers for the full MOTE app and its original IP. [See what’s included and contact UNFORM on Exit.so](https://exit.so/startups/mote).

## Use it offline

With Node.js 20 or newer, run these commands from the repository directory.

```sh
node pet.mjs avatar cactus > avatar.svg
node pet.mjs card orbit > pet.svg
node pet.mjs pair moon juniper > pair.svg
```

Commit the SVG next to your README. It is self-contained and keeps working offline. A card captures the mood for the current UTC day. Regenerate it to update the mood.

```md
![My tiny companion](pet.svg)
```

<img src="avatar.svg" width="128" height="128" alt="Nori Dew, a square pixel pet">

## Use a changing card

[![Lumi Cloud](https://unform-tools.13angels444.workers.dev/cards/19e05df6.svg)](https://unform-tools.13angels444.workers.dev/pixel-pet?via=badge#19e05df6)

Generate Markdown for a hosted badge. Paste the output into your profile README. Friends can click the badge to open your design. The status changes daily. GitHub's image cache may show an earlier status.

```sh
node pet.mjs markdown nova
node pet.mjs link moon juniper
```

The second command makes a two-pet link. Try swapping a friend's seed for one of yours.

## Put a playable challenge on your profile

[Play today’s six pairs](https://unform-tools.13angels444.workers.dev/pet-pairs?via=badge) or [try Bean’s fixed board](https://unform-tools.13angels444.workers.dev/pet-pairs?via=challenge#9e78b43e-6). Match the pets, then copy your move target to challenge a friend on the same board.

```sh
node pet.mjs challenge bean
node pet.mjs playable bean
```

The first command prints a fixed board link. The second prints a Markdown card that opens it. The seed sets the layout. The card’s mascot need not appear on the board. The status changes daily while the linked challenge stays the same. A web connection is needed to play.

## How seeds work

Eight hexadecimal characters select a design directly. For other text, the program normalizes the string to NFC and takes the first eight hex characters of its SHA-256 digest. The drawing uses a seeded pattern of rectangles. The browser and the CLI share the same renderer.

The CLI makes no network requests. Publishing a hosted badge lets the image host receive the design code and normal web request information. A design code is public and easy to reproduce. Never use secrets as seeds.

Run `node test.mjs` to check reproducibility, output sizes and safe rendering.

## For profile galleries and personal blogs

[Pixel pet tools RSS feed](https://unform-tools.13angels444.workers.dev/updates/mote.xml) · [Preview a rotating link](https://unform-tools.13angels444.workers.dev/place/mote)

Offer visitors a way to make their own pet or try the daily board. Paste this in a page you control that allows HTML frames. The selection updates automatically. The frame loads from UNFORM without scripts, cookies or event tracking. Opening a tool takes the reader to UNFORM in a new tab.

```html
<iframe title="Pixel pet tools by UNFORM" src="https://unform-tools.13angels444.workers.dev/place/mote"
  width="100%" height="190" loading="lazy" referrerpolicy="no-referrer"
  sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>
```

For a GitHub README, use a [plain Markdown link](https://unform-tools.13angels444.workers.dev/updates/mote.xml) to the feed instead.

Built by UNFORM, the maker of [MOTE](https://unform-mote.pages.dev/). This free pixel tool is independent of the paid 3D companion app. Pixel pets cannot be imported into MOTE. [Privacy](https://unform-tools.13angels444.workers.dev/privacy)
