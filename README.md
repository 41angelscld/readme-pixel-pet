# README Pixel Pet

[![A portrait of Bean Bloom and Pip Drift](pair.svg)](https://unform-tools.13angels444.workers.dev/pixel-pet?via=badge&feature=duet#9e78b43e-17840323)

Make a tiny companion for your profile. The same seed gives you the same creature. Each one has a name, a palette and a daily status.

**[Make a pet in your browser](https://unform-tools.13angels444.workers.dev/pixel-pet?via=badge&feature=badge)** or run the two small JavaScript modules locally. No packages, tokens, API keys or wallet required.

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

## How seeds work

Eight hexadecimal characters select a design directly. For other text, the program normalizes the string to NFC and takes the first eight hex characters of its SHA-256 digest. The drawing uses a seeded pattern of rectangles. The browser and the CLI share the same renderer.

The CLI makes no network requests. Publishing a hosted badge lets the image host receive the design code and normal web request information. A design code is public and easy to reproduce. Never use secrets as seeds.

Run `node test.mjs` to check reproducibility, output sizes and safe rendering.

Built by UNFORM, the maker of [MOTE](https://unform-mote.pages.dev/). This free pixel tool is independent of the paid 3D companion app. Pixel pets cannot be imported into MOTE. [Privacy](https://unform-tools.13angels444.workers.dev/privacy) · [Impressum](https://unform-tools.13angels444.workers.dev/impressum)
