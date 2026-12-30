# Collin Schupman

[Portfolio](https://collinschupman.github.io/) · [Featured work](https://collinschupman.github.io/#projects) · [Speaking and writing](https://collinschupman.github.io/#activities)

I build games, creative tools, and interactive experiences. This site brings together my work on Call of Duty, music software at Output, interactive public art, and independent open-source projects.

## Ear Tuner

My goal is to make hearing personalization and accessibility tools open source and available on as many platforms as possible. Ear Tuner lets you adjust your headphone audio independently for each ear across games, music, movies, and calls.

- [Shared C++ audio engine and desktop previews](https://github.com/collinschupman/ear-tuner)
- [Steam Deck plugin and setup guide](https://github.com/collinschupman/decky-ear-tuner-plugin)
- [Interactive engineering notes](./src/app/ear-tuner/engineering/page.tsx) on stereo cues, speech detection, and real-time processing

## Running the site

Use Node.js 20.9 or newer. Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

`npm run lint` checks the code. `npm run build` produces the static GitHub Pages site in `out/`. See [QUICKSTART.md](./QUICKSTART.md) for content and media conventions.
