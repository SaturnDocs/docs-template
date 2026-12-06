# Site designs

This folder holds two designs for the site in `docs/`. The site starts on the modern design.

| Design | Look |
| --- | --- |
| `modern` | The default. A full-width layout with the sidebar and the "On this page" list at the window edges. Pill-shaped header tabs, an icon on every navigation entry, and a floating Ask AI button. The SaturnDocs credit is at the bottom of each page. |
| `classic` | The standard SaturnDocs layout, with no stylesheet. A centered page with the Ask AI button in the header. The SaturnDocs credit is at the bottom of the sidebar. |

Both designs use the colors, fonts, logo, and dark mode settings in `docs/docs.json`.

## Files in a design

- `settings.json`: the `docs/docs.json` settings that the design sets. A `null` value removes the setting.
- `theme.css`: the stylesheet of the design. Applying the design copies it to `docs/public/theme.css`. Applying a design without this file removes `docs/public/theme.css`.

## Apply a design

1. Commit your changes.
2. Run the script from the repository root with the name of the design:

   ```sh
   node designs/apply.mjs classic
   ```

3. Run the check, then push.

The script changes only `docs/docs.json` and `docs/public/theme.css`. It keeps the navigation, colors, fonts, and pages.

The script stops when `docs/public/theme.css` has changes that no design contains. Copy the changes that you want to keep, then run the script again with `--force`.

To apply a design to a docs folder at another path, give the path after the name: `node designs/apply.mjs modern site`.

## Navigation icons

Give every navigation group and page an icon in `docs/docs.json`. The modern design expects an icon on each entry. The classic design shows the icons too, so a change of design needs no change to the navigation.

## Change a design

To change the look of this site, edit `docs/public/theme.css` and `docs/docs.json`. The designs in this folder stay as they are, so you can return to a design later.

In `SaturnDocs/docs-template`, change a design in its folder, then apply it, so that `docs/` always matches the modern design.
