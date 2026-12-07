# kayto-me

Source of [me.kayto.dev](https://me.kayto.dev), my CV site in French and English, styled like a code editor: the home page is a `README.md` open in an IDE, the experience is a `git log`, the skills are a `.toml` file.

A single Python script turns TOML files into static HTML, and prints the CVs to PDF with headless Chrome. No framework, no dependency beyond the Python standard library.

## Requirements

- Python 3.11+ (uses `tomllib`)
- Google Chrome or Chromium, and `pdfinfo` (poppler-utils), for the PDFs only

## Usage

```bash
python3 build.py                      # builds dist/ (HTML + PDFs)
python3 build.py --no-pdf             # faster, without PDFs
python3 -m http.server -d dist 8000   # preview on http://localhost:8000
```

## Pages

Both languages have the same pages, under `/fr/` and `/en/`. The site root sends visitors to one of them from the browser language (French by default). `dist/_redirects` keeps older addresses working.

| URL | Content | Source |
|---|---|---|
| `/<lang>/` | home: profile card, key figures, roles, projects, method, contact | `site.toml`, `career.toml` |
| `/<lang>/experience/` | one branch per company, one node per role, expandable details, education | `career.toml` |
| `/<lang>/skills/` | skills, one block per area | `[[skill]]` in `career.toml` |
| `/<lang>/projects/` | every project as "Markdown source + preview" | `projects/*.toml` |
| `/<lang>/projects/<slug>/` | one case study per project file | `projects/<slug>.toml` |
| `/<lang>/cv/` | short CV, shown in a PDF viewer, plus the PDF | `summary` lines and `short` skills |
| `/<lang>/cv/full/` | full CV, same, plus the PDF | `group` lines and `detail` skills |

Sources are in `content/fr/` and `content/en/`.

The CVs and the site read the same files, so a change shows up everywhere. The short CV takes the largest font size (10.5 to 9.5 pt) that fits on two pages.

## Content

- `content/fr/` holds the French text, `content/en/` the English one: same files, same keys.
- Interface strings are written in French in `build.py` and translated in its `EN` table.
- `content/private.toml` (git-ignored) overrides values that must not be published, for example `cv_email`, the address printed on the CVs instead of `email`.

### Add a project

1. Copy `content/fr/projects/_template.toml` to `content/fr/projects/<slug>.toml` (the slug becomes the URL), and the same in `content/en/projects/`.
2. Fill in the fields. An empty field or a section without text is not shown.
3. Put screenshots in `assets/img/<slug>/`.
4. Run `python3 build.py`.

## Deploy

`dist/` is a plain static site. It is served by a Cloudflare Worker with static assets (`wrangler.jsonc`):

```bash
python3 build.py && npx wrangler deploy
```

## Credits

Fonts: [Instrument Sans](https://github.com/Instrument/instrument-sans) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License (see `assets/fonts/`).
