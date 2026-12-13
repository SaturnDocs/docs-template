# Site designs

The template starts with the Rhea renderer base. Select a base with `theme.base` in `docs/docs.json`. The bases have the names of moons of Saturn.

| Base | Layout | Default Ask AI button |
| --- | --- | --- |
| `rhea` | Full-width page with a header that spans the window. A slash follows the logo, header tabs have pill-shaped backgrounds, and the current sidebar page has a filled row. Only top-level sidebar rows show icons. On phones, a bar under the header holds the navigation button and the group and title of the current page. | Floating |
| `phoebe` | Centered page with the standard sidebar and table of contents. | Header |
| `tethys` | Full-width page without a logo row in the header. The logo, the search field, and the theme toggle are at the top of the sidebar. The sidebar has guide lines, and code blocks have frames. In light mode, its grays take a trace of your primary color. | Header |
| `mimas` | One-row header on a page up to 1920px wide. The search field and the Ask AI button form one control in the middle of the header, the tabs are at the top of the sidebar, and each page has an "Ask a question" bar at the bottom. The light-mode page is white, the current sidebar page has a tinted row in light mode and a gray row in dark mode, the theme toggle is a small filled button, the page actions are beside the title, and code blocks have frames. | Header |
| `dione` | A centered page with thin borders, a compact sidebar, and Cal Sans page titles. | Header |
| `enceladus` | Frosted panels over a mountain lake in light mode and a starry mountain landscape in dark mode. | Floating |
| `iapetus` | Full-width page modeled on the SaturnDocs dashboard. The sidebar is a floating panel with the logo and the search field, the header tabs form a pill group, and the page background has a star pattern. Page titles and `h2` headings use the heading font, and other text uses the body font. Content tabs are a segmented control. The current sidebar page has a tinted row in the text color. | Floating |

Dione and Enceladus include a question bar below each article. Both designs illustrate a linked `Card` when it comes first on the homepage. Move the card below the opening paragraph to use its regular layout.

`rhea` replaces the former `modern` base, and `phoebe` replaces the former `classic` base. The former names still work.

Each base is a preset of style settings, such as `theme.mobileMenu: "bar"` in `rhea` and `theme.toggle: "filled"` in `mimas`. A setting in `theme` replaces the value of the base. For example, set `theme.mobileMenu` to `floating` for a round navigation button on phones in `rhea`. Each base uses your colors, fonts, logo, and dark mode settings. Dione uses charcoal surfaces in dark mode. Enceladus uses shades of blue. Iapetus uses the navy grays of the dashboard in dark mode and a warm white page in light mode. The other bases use neutral grays. Each shows the SaturnDocs logo credit below the article. Set `footer.attribution` to `text` or `off` to change it. Give each navigation group and page an icon in `docs/docs.json`. In `rhea`, pages inside a group do not show their icon.

## Switch bases

Run the command from the repository root.

```sh
node designs/apply.mjs phoebe
```

Use `rhea` to switch back. To apply a base to another docs folder, pass its path after the base name.

Each kit's `settings.json` selects the base, the fonts, and the page background. It also clears the previous assistant placement and attribution. Set your own fonts and `background` again after you switch. A `null` value removes a setting. Set `ai.triggerPlacement` or `footer.attribution` after switching to override the base defaults.

The renderer supplies the base CSS. Add your own rules to `docs/public/theme.css`. The switch script removes unchanged stylesheets from earlier Modern kits. It stops if the stylesheet contains custom edits. To keep your stylesheet, edit `theme.base` directly. Use `--force` with the script only to remove the stylesheet and apply the kit settings.

Run the site check before pushing your changes.
