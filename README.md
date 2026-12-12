# From Project to Company

A Penn State Student's Guide to Forming a Pennsylvania LLC. Internet Resource Guide for ENGL 202C (Technical Writing), Assignment 5, by Edward Hu.

Live site: <https://dased955.github.io/IRG-Project-ENGL202C/>

The site is built with Jekyll, which GitHub Pages runs automatically on every push to `main`. There is no build step to run before publishing.

## Edit an abstract

Each resource is one Markdown file in `_resources/`:

| Step | File |
|---|---|
| 1 | `_resources/entrepreneur-assistance-clinic.md` |
| 2 | `_resources/pa-business-filing-services.md` |
| 3 | `_resources/irs-ein-online-application.md` |
| 4 | `_resources/penn-state-sbdc.md` |
| 5 | `_resources/happy-valley-launchbox.md` |
| 6 | `_resources/github-student-developer-pack.md` |

Everything below the second `---` line is the abstract. Replace those paragraphs with your new wording and save. Keep a blank line between paragraphs.

The headings "What it is", "What it covers", "Why it matters for you", and "Tips for using it" are added automatically when the abstract has exactly four paragraphs. If you change the number of paragraphs, the abstract shows as plain paragraphs. To rename the headings or turn them off, edit `abstract_headings` and `abstract_headings_on` in `_config.yml`.

## Edit identifying information

The lines between the two `---` markers at the top of each resource file (the front matter) fill the identifying information table:

| Field | What it controls |
|---|---|
| `step`, `section` | Step number (1 to 6) and section (1 or 2) |
| `title` | Full title shown as the page heading |
| `short_title` | Shorter name used in menus and tables |
| `website` | The resource URL. Jekyll reserves the name `url`, so this field is called `website`. |
| `link_text` | Descriptive text for the URL link |
| `publisher` | Publisher |
| `cost` | Cost row. Separate items with a semicolon; each shows on its own line. Items that mention `$`, `Free`, or `fee` are set in the copper cost color; other notes stay in black. |
| `last_verified` | Month and year you last checked the site, for example `"December 2026"`. While it is blank, the page shows "Not yet confirmed". |
| `cost_summary` | Cost shown on the section pages and Cost at a Glance |
| `cost_tag` | Very short cost shown in the home page diagram |
| `outcome` | "What you get" column on the section pages |
| `prev_page`, `next_page` | Previous and next links at the bottom of the page. Jekyll reserves `next`, so these use longer names. |
| `key_points` | The "Before you start" callouts. `type` is `cost`, `deadline`, or `warning`. |
| `screenshot` | Optional image (see below) |

## Add a screenshot

1. Save the image in `assets/images/` (create the folder the first time).
2. In the resource file, uncomment the `screenshot` block and set `src`, `alt`, and `caption`.
3. Write `alt` as what the image shows that matters to the reader, for example "The Business Entity Search page with a search box for a business name or entity number." Do not start with "Screenshot of".

The image appears as Figure 1 below the identifying information table.

## Other content

| Page | File |
|---|---|
| Landing page | `index.html` |
| Table of Contents | `contents.md` |
| About This Guide (front matter) | `about.md` |
| Section introductions | `get-set-up-legally.md`, `build-the-business.md` |
| Turn It Into Experience | `turn-it-into-experience.md` |
| Cost at a Glance | `cost-at-a-glance.md` |
| Glossary | `glossary.md` (terms are in `_data/glossary.yml`) |
| Header menu | `_data/nav.yml` |
| Footer text, disclaimer, author | `_config.yml` |

All page text is final. Before you submit, search the content files (`.md`, `.html`, `.yml`) for en or em dashes, and check that every resource has a `last_verified` date.

## Preview locally

You need Ruby with DevKit (on Windows, `winget install RubyInstallerTeam.RubyWithDevKit.3.3`). Then, from this folder:

```sh
bundle install
bundle exec jekyll serve
```

Open <http://127.0.0.1:4000/IRG-Project-ENGL202C/>. The page reloads with your changes when you refresh; restart the command after editing `_config.yml`.

## Writing rules for this guide

- No em dashes or en dashes; avoid hyphenated compounds ("one time fee", "out of state").
- Spell out acronyms on first use on each page; write dates in full (September 30).
- Use descriptive link text, never "click here".

## Design

`PRODUCT.md` records the audience and constraints. Styles live in one file, `assets/css/main.css`, with colors and type set as custom properties at the top; print styles are at the bottom of the same file. The only script, `assets/js/toc.js`, collapses the contents list on small screens and scrolls the phone menu to the current page; without it, the site still works.
