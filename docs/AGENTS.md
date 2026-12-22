# Instructions for coding agents

This directory is the source of a SaturnDocs site. SaturnDocs builds and publishes the site from Git: a push to the connected repository starts a build.

## Layout

- `docs.json`: site settings and navigation. Give every navigation group and page an icon: add `"icon"` to each group, and list each page as `{ "page": "quickstart", "icon": "zap" }`. Use a Lucide icon name.
- `pages/`: one `.md` or `.mdx` file per page. Each page needs a `title` in its frontmatter.
- `public/`: images and other files, served from the site root.
- `public/theme.css`: optional CSS to customize the renderer base. Read `../designs/README.md` before you change the design.
- `openapi/`: OpenAPI specifications.
- `components/`: optional React components that pages call by file name.
- `skills/<name>/SKILL.md`: optional agent skills.

Any other file in this directory stops the publish. This file and `CLAUDE.md` are the exceptions: SaturnDocs accepts them and never publishes them.

## Styling

Follow the [styling guide](https://docs.saturndocs.com/theming). Start with the base, settings, and tokens in `docs.json`.
If you need CSS, read the [public styling contract](https://docs.saturndocs.com/reference/styling-contract) before choosing a name.
Use its `.saturn-*` classes, `--saturn-*` properties, or `data-saturn-*` attributes in `public/theme.css`.
Keep rules outside `@layer` to override normal renderer styles without `!important`. Avoid internal `sdinternal-*` names.
Read the [styling changelog](https://docs.saturndocs.com/reference/styling-changelog) when updating an existing theme.
Run the check below from this directory before pushing.

## Before every commit

`npx saturndocs validate . --json` checks the files without a login. The full check below needs one. If `npx saturndocs auth status --json` reports no login, run `npx saturndocs login --no-wait --json`, give the person the link and the code, then run `npx saturndocs login --resume --json`.

Run the check from this directory and fix every error it reports. Each finding names a file, a line where one exists, a rule, and a fix.

```sh
npx saturndocs check . --json
```

An error fails the publish or shows readers a broken page. A warning is a heuristic: compare it with the page, correct the page if the warning is right, and leave a correct page as it is.
