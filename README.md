# Credence

A personal, systematic belief system — published as a static website.

Each belief is a claim held with an explicit **credence** (a degree of confidence), written
alongside the reasoning, its influences, the best objections, what would change my mind, and a
changelog of how the credence has moved over time. Beliefs are organized into ten chapters, from
the most foundational (what I can know) to the most downstream (where it is all headed).

## Philosophy of the repo

- **Static HTML, no build step.** Pages are plain `.html` files styled with
  [Tailwind](https://tailwindcss.com/) via the Play CDN. Edit the files directly.
- **No database, no markdown-to-HTML pipeline.** The HTML *is* the source of truth.
- **Relative paths everywhere**, so the site works unchanged when opened locally, served from a
  subpath (GitHub Pages project URL), or hosted at a domain root.
- **Agentic editing.** The boilerplate repetition between pages is intentional — it's cheap to
  maintain when an agent does the editing, and it keeps every page self-contained.

## Structure

```
credence/
├── index.html              # Home — the central axiom and the ten-chapter overview
├── creed.html              # The v0.1 creed: the whole system in one statement
├── method.html             # Epistemology (two-tier spiritual experience) + the credence scale
├── graph.html              # The belief-dependency graph (the load-bearing spine)
├── sources.html            # Influences / source map
├── beliefs/
│   ├── index.html          # The catalogue, grouped into the ten chapters, each claim badged
│   ├── _template.html      # Copy this to start a new belief
│   └── <slug>.html         # Individual belief pages
├── assets/
│   ├── css/site.css        # Small custom CSS, incl. the confidence-badge styles
│   └── js/
│       ├── tailwind-config.js   # Shared Tailwind theme (loaded on every page)
│       └── site.js              # Shared JS (placeholder; future analysis/tooling)
├── .nojekyll               # Serve files as-is on GitHub Pages (no Jekyll)
└── README.md
```

## The credence scale

| Band            | Approx. credence | Reading |
|-----------------|------------------|---------|
| Extremely high  | ≥ 98%            | I would be astonished to be wrong. |
| Very high       | 90–98%           | Confident, watching for surprises. |
| High            | 80–90%           | Lean strongly toward true. |
| Medium–high     | 65–80%           | Probably true; live disagreement is reasonable. |
| Medium          | 45–65%           | Genuinely unsure; could go either way. |
| Open            | —                | A serious question not yet resolved into a credence. |

Badge CSS classes: `badge-extreme`, `badge-very-high`, `badge-high`, `badge-medium-high`,
`badge-medium`, `badge-open` (see `assets/css/site.css`).

## Adding a new belief

1. Copy `beliefs/_template.html` to `beliefs/<slug>.html`.
2. Fill in the title, chapter, claim, confidence badge, date, and each section
   (why · what it rests on · best objections · what would change my mind · sources · implications · changelog).
3. Add a linked `<li>` to `beliefs/index.html` under the right chapter, with a matching badge.
4. Cross-link dependencies to and from related beliefs, and add it to `graph.html` if load-bearing.

When a belief's credence changes, update the badge **and** add a dated line to its changelog.

## Running locally

It's just static files, but the pages fetch Tailwind from a CDN, so you need a network
connection and are best served over HTTP:

```sh
python -m http.server 8000
# then open http://localhost:8000
```

## Publishing (GitHub Pages)

1. Create a repository on GitHub and push this folder to it (see below).
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch
   `main`, folder `/ (root)`.
3. The site goes live at `https://<user>.github.io/<repo>/`. Because all paths are relative and
   `.nojekyll` is present, it works at that project URL with no extra configuration. A custom
   domain or a `<user>.github.io` user-site repo works too.

```sh
git remote add origin https://github.com/<user>/credence.git
git push -u origin main
```

## Later

Likely next steps as the site grows: a calibration chart of past predictions, an interactive
belief-dependency graph, full-text search, and possibly a switch from the Tailwind Play CDN to a
small build step (Tailwind CLI) for smaller, offline-capable CSS.
