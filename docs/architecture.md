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

## Features

### Globe (`src/features/globe/`)

- `Globe` renders `react-globe.gl` with the Earth and night sky textures from `public/textures/`.
- `GlobeContainer` supplies the translated accessible label and the size.
- `useElementSize` tracks the container size, so the canvas resizes with the window.

### Language (`src/features/language/`)

- `LanguageSwitcher` is the dropdown.
- `LanguageSwitcherContainer` connects it to the current language.
- `useLanguage` changes the language and saves the choice.
