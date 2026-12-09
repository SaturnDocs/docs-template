# Site designs

The template starts with the Modern renderer base. Select a base with `theme.base` in `docs/docs.json`.

| Base | Layout | Default Ask AI button |
| --- | --- | --- |
| `modern` | Full-width page with sidebar and table of contents at the window edges. Header tabs have pill-shaped backgrounds. | Floating |
| `classic` | Centered page with the standard sidebar and table of contents. | Header |
| `tethys` | Full-width page with sidebar guide lines, framed code blocks, and a line beside the table of contents. Its grays take a trace of your primary color. | Header |

Each base uses your colors, fonts, logo, and dark mode settings. Each shows the SaturnDocs logo credit below the article. Set `footer.attribution` to `text` or `off` to change it. Give each navigation group and page an icon in `docs/docs.json`.

## Switch bases

Run the command from the repository root.

```sh
node designs/apply.mjs classic
```

Use `modern` to switch back. To apply a base to another docs folder, pass its path after the base name.

Each kit's `settings.json` selects the base and clears the previous assistant placement and attribution. The `tethys` kit also sets `background` to `none` for a flat page. Set `background` again after you switch to another base. A `null` value removes a setting. Set `ai.triggerPlacement` or `footer.attribution` after switching to override the base defaults.

The renderer supplies the base CSS. Add your own rules to `docs/public/theme.css`. The switch script removes unchanged stylesheets from earlier Modern kits. It stops if the stylesheet contains custom edits. To keep your stylesheet, edit `theme.base` directly. Use `--force` with the script only to remove the stylesheet and apply the kit settings.

Run the site check before pushing your changes.
