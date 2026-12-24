# World Pin

A 3D planet where you pin the places you have traveled to.

## Status

- **Working:** a globe you can rotate and zoom, a space background, country borders, state and province borders for Argentina, Brazil and the USA when zoomed in, pins added by double-clicking the globe, each with a random color, a name and color for each pin, changed by clicking it (the name shows on hover), pins saved in the browser, pin deletion with a confirmation, and an interface available in three languages.

The app runs entirely on the client. There is no backend, API or account.

## Getting started

Requires Node.js `^20.19.0` or `>=22.12.0`.

```sh
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server at `http://localhost:3000` |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Serve the production build |
| `npm run storybook` | Develop components at `http://localhost:6006` |
| `npm run build-storybook` | Build Storybook as static files |

## Stack

- React 19 with the React Compiler, TypeScript and Vite
- [`react-globe.gl`](https://github.com/vasturiano/react-globe.gl) for the globe, with [Three.js](https://threejs.org/) for the 3D pins
- [`react-i18next`](https://react.i18next.com/) for translations
- [Storybook](https://storybook.js.org/) for developing components
- Plain CSS
- [Zustand](https://zustand.docs.pmnd.rs/) for storing pins

## Project structure

```
src/
  features/
    globe/       the planet
    language/    language switcher
    pins/        pin store, colors and name dialog
  shared/
    i18n/        translation setup and locale files
    ui/          component library: atoms and organisms
  App.tsx        composes the features
public/
  textures/      Earth and night sky images
  borders/       country and state border lines
scripts/         builds the border data
```

## Running in a container

```sh
docker build -t world-pin .
docker run --rm -p 8080:8080 world-pin
```

See [docs/deployment.md](docs/deployment.md).

## Documentation

See [docs/](docs/README.md) for the architecture and translation guides.

Before finishing a change, run `npm run lint` and `npm run build`. There are no automated tests yet.
