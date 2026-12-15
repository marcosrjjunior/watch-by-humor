# Watch by Humor

Watch the best movies and TV series for your current mood.

This project was initially created in 2017 as a fun project, to learn a little about PWAs (Progressive Web Apps). It has since been updated to run on a modern stack.

## Stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/), with [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) for offline support
- [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/)
- [Bun](https://bun.com/) for packages and formatting, and [oxlint](https://oxc.rs/) for linting
- [The Movie Database (TMDB) API](https://developer.themoviedb.org/)

## Getting started

You need [Bun](https://bun.com/), Node.js 22.22.2 or later (a current LTS release is recommended) and a [TMDB API key](https://www.themoviedb.org/settings/api).

```sh
git clone https://github.com/marcosrjjunior/watch-by-humor.git
cd watch-by-humor
bun install
cp .env.example .env
```

Add your API key to `.env`:

```sh
VITE_MOVIEDB=your_api_key
```

Start the app:

```sh
bun start
```

Then open [http://localhost:3000/](http://localhost:3000/).

> Vite includes `VITE_` variables in the browser bundle, so the API key is visible to anyone using a deployed version of the app.

## Scripts

| Command                | Description                               |
| ---------------------- | ----------------------------------------- |
| `bun start`            | Start the development server on port 3000 |
| `bun run build`        | Build for production into `dist/`         |
| `bun run preview`      | Serve the production build on port 3000   |
| `bun run test`         | Run the tests with Vitest                 |
| `bun run format`       | Format the files with `bun fmt`           |
| `bun run format:check` | Check formatting without changing files   |
| `bun run lint`         | Lint with oxlint                          |
| `bun run lint:fix`     | Lint and apply automatic fixes            |
