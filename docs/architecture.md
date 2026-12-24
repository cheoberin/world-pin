# Architecture

The app runs entirely on the client.

## Feature-based structure

```
src/
  features/<feature>/
    components/   UI
    hooks/        state and logic
    index.ts      public API of the feature
  shared/         code used by two or more features
  App.tsx         composes the features
```

Import a feature from outside only through its `index.ts`. Create subfolders only when a feature needs them.

## Patterns

- **Composition over inheritance:** combine small components and custom hooks.
- **Presentational pattern:** presentational components render what they receive as props. Containers and custom hooks own state and logic.
- **Simplicity:** add abstractions only when a current need calls for them.

## Component library

Reusable components live in `src/shared/ui/`, organized by Atomic Design. It has the `Button`, `Input` and `Select` atoms the `ColorSwatch` atom, the `ColorPicker` molecule and the `Modal` and `ConfirmDialog` organisms.

| Level | Contains | Examples | May import |
| --- | --- | --- | --- |
| `atoms/` | Single elements | Button, Input, Select | No other level |
| `molecules/` | Small groups of atoms | Labeled field, button row | Atoms |
| `organisms/` | Larger blocks | Modal, ConfirmDialog | Atoms, molecules and other organisms |

- Features use the library, never the reverse. Components that know about a feature stay in that feature.
- Library components receive text, data and callbacks through props. They don't use stores or translations.
- Each component keeps its styles and stories next to it.
- There are no templates or pages levels, because the app has a single screen.

Components are developed on their own in Storybook before they are used on a screen. Every presentational component has stories for its states.

Storybook is set up in `.storybook/`, with telemetry turned off. Run it with `npm run storybook`. The library components and `LanguageSwitcher` have stories.

## Features

### Globe (`src/features/globe/`)

- `Globe` renders `react-globe.gl` with the Earth and night sky textures from `public/textures/`.
- `GlobeContainer` supplies the translated accessible label and the size.
- The globe draws the `pins` it receives and reports double-clicked positions through `onPositionDoubleClick` and clicked pins through `onPinClick`. It knows nothing about how pins are stored; `App` connects the two features.
- `createPinLabel` builds the hover tooltip with the pin name as plain text.
- `createPinObject` builds each pin as a 3D needle pin with Three.js. The needle is partly sunk into the globe and leans by a small angle derived from the pin id.
- `useBorders` loads the border lines from `public/borders/`. Country borders load at start. State and province borders for Argentina, Brazil and the USA load the first time the camera goes below an altitude of 1.5 globe radii.
- The border data comes from [Natural Earth](https://www.naturalearthdata.com/) 5.1.2 (public domain). `node scripts/build-borders.mjs` downloads it, verifies its checksums, simplifies it and writes `public/borders/`. Natural Earth draws disputed borders according to who controls the territory.
- `useElementSize` tracks the container size, so the canvas resizes with the window.

### Pins (`src/features/pins/`)

- The Zustand store holds the pins and saves them in `localStorage` under `world-pin:pins`.
- `readStoredPins` loads only well-formed pins from storage.
- `usePins` returns the pins, `addPin` and `editPin`.
- `PinNameDialog` is the modal for naming, recoloring or deleting the clicked pin, built from the `Modal` and `ConfirmDialog` organisms.
- `colors.ts` defines the available colors. Each new pin gets one at random.

### Language (`src/features/language/`)

- `LanguageSwitcher` is the dropdown.
- `LanguageSwitcherContainer` connects it to the current language.
- `useLanguage` changes the language and saves the choice.
