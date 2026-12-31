# Collin Schupman

[Portfolio](https://collinschupman.com/) · [Featured work](https://collinschupman.com/#projects) · [Speaking and writing](https://collinschupman.com/#activities)

I build games, creative tools, and interactive experiences. This site brings together my work on Call of Duty, music software at Output, interactive public art, and independent open-source projects.

## Ear Tuner

I’m building Ear Tuner to give people a simple, open-source way to adjust headphone audio for each ear across platforms.

- [Shared C++ audio engine and desktop previews](https://github.com/collinschupman/ear-tuner)
- [Steam Deck plugin and setup guide](https://github.com/collinschupman/decky-ear-tuner-plugin)
- [Engineering notes](./src/app/ear-tuner/engineering/page.tsx) on four-band compression, bypass, and SIMD. Releases and setup instructions live on GitHub.

## Running the site

Use Node.js 20.9 or newer. Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

`npm run lint` checks the code. `npm run build` produces the static GitHub Pages site in `out/`. See [QUICKSTART.md](./QUICKSTART.md) for content and media conventions.
