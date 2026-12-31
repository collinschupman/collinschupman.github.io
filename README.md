# Collin Schupman

[Portfolio](https://collinschupman.com/) · [Featured work](https://collinschupman.com/#projects) · [Speaking and writing](https://collinschupman.com/#activities)

I build games, creative tools, and interactive experiences. This site brings together my work on Call of Duty, music software at Output, interactive public art, and independent open-source projects.

## Ear Tuner

My goal is to make hearing personalization and accessibility tools open source and available on as many platforms as possible. Ear Tuner is an early project for adjusting headphone audio independently for each ear; available builds and audio routing vary by platform.

- [Shared C++ audio engine and desktop previews](https://github.com/collinschupman/ear-tuner)
- [Steam Deck plugin and setup guide](https://github.com/collinschupman/decky-ear-tuner-plugin)
- [Engineering notes](./src/app/ear-tuner/engineering/page.tsx) on the audio engine and release status

## Running the site

Use Node.js 20.9 or newer. Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

`npm run lint` checks the code. `npm run build` produces the static GitHub Pages site in `out/`. See [QUICKSTART.md](./QUICKSTART.md) for content and media conventions.
