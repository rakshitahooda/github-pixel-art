# GitHub Pixel Art Studio

[![Checks](https://github.com/rakshitahooda/github-pixel-art/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/rakshitahooda/github-pixel-art/actions/workflows/checks.yml)

An interactive studio that previews pixel art on a 52 week by 7 day
contribution calendar grid.

Choose a design, generate it on the grid, click individual squares to
draw your own pattern, or clear the grid and start again.

This is a local design preview only. It does not create GitHub commits.

## Try it

Open `index.html` in a browser. The page is self contained and needs
no server, build step, or network access.

- Choose a design: Purple Heart, Star, Initials-style bars, or Random preview.
- Click **Generate design** to fill the grid.
- Click any square to toggle it on or off.
- Click **Clear grid** to empty the grid.

Serving the folder over localhost also works, for example:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000 in your browser.

## Console previews

Three small Node.js scripts print pixel patterns in the terminal.
They are standalone previews and do not affect the browser studio.

```sh
node calendar.js
node grid.js
node pattern.js
```

- `calendar.js` prints a heart pattern with its calendar dimensions.
- `grid.js` prints a heart placed on a 52 week by 7 day grid.
- `pattern.js` prints a small pixel pattern.

All three print a preview only and create no commits.

### Example terminal output

Running `node pattern.js` prints:

```text
My Pixel Art

⬛🟪🟪⬛⬛🟪🟪⬛
🟪🟪🟪🟪🟪🟪🟪🟪
🟪🟪🟪🟪🟪🟪🟪🟪
⬛🟪🟪🟪🟪🟪🟪⬛
⬛⬛🟪🟪🟪🟪⬛⬛
⬛⬛⬛🟪🟪⬛⬛⬛
⬛⬛⬛⬛⬛⬛⬛⬛
```

## Files

- `index.html` - the browser studio. All styles and script are inline.
- `calendar.js`, `grid.js`, `pattern.js` - terminal pixel previews.
- `package.json` - package metadata and the `npm test` check.
- `package-lock.json` - pinned dependency versions.

Running the page or the console scripts does not require installing
dependencies. The `node_modules` folder is generated locally and is
not part of this repository. The three console scripts are standalone
previews; `index.html` does not import them.

## Checks

No test suite is included. `npm test` syntax checks the three
console scripts and then runs each one to confirm it prints its
preview without errors:

```sh
npm test
```

On Windows PowerShell, the same commands work from the project folder:

```powershell
npm test
node calendar.js
node grid.js
node pattern.js
```

## Scope

Preview only. No GitHub commits are created, no network calls are made,
and no account or token is needed.

## License

This project is released under the MIT License. See [LICENSE](LICENSE) for details.
