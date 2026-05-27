# Deno Solid Figma Plugin Template

A Solid and Vite template for building Figma plugins with Deno tasks.

The Figma plugin is named **Solid Figma Plugin Template** in
`manifest.json`. Deno is the default package manager and task runner for this
repo; the plugin manifest and source layout do not depend on Deno.

## Setup

Install dependencies:

```bash
deno install
```

## Commands

```bash
deno task dev
```

Run the Vite dev server for the Solid UI.

```bash
deno task build
```

Build both Figma plugin artifacts:

- `dist/main.js`
- `dist/index.html`

```bash
deno task build:plugin
```

Build only the Figma plugin sandbox entry.

```bash
deno task build:ui
```

Build only the Solid UI as a single-file HTML output.

```bash
deno task preview
```

Preview the built UI with Vite.

## Figma

Build the plugin before importing it:

```bash
deno task build
```

In Figma, import `manifest.json` as a development plugin. The manifest points
Figma to:

- `dist/main.js` for the plugin sandbox
- `dist/index.html` for the plugin UI

## Project Structure

- `src/main.ts` is the Figma plugin sandbox entry.
- `src/app` contains the Solid UI.
- `manifest.json` is the Figma plugin manifest.
- `vite.config.ts` defines separate plugin and UI builds.
- `tsconfig.plugin.json` type-checks only the plugin sandbox entry.

## Conventions

Figma globals are intentionally explicit. Plugin files that need `figma` or
`__html__` should use:

```ts
/// <reference types="@figma/plugin-typings" />
```

The starter app includes a minimal health check:

- the UI sends `ui:ready`
- the plugin responds with `plugin:ready`
- the UI displays a connected status

`src/app/index.css` is intentionally empty so template users can choose their
own styling approach.

## Changing Package Managers

Deno is used as the default package manager and task runner. To switch package
managers:

1. Delete `deno.lock`.
2. Install dependencies with the new tool.
3. Update scripts that call `deno task`.

For example, with npm:

```json
{
  "scripts": {
    "build": "npm run build:plugin && npm run build:ui"
  }
}
```

Use the equivalent `pnpm run` or `yarn` commands if you choose pnpm or Yarn.
The Figma manifest and source layout do not need to change.
