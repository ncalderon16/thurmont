# Thurmont Education website

Public website for Thurmont Education LLC, live at https://thurmonteducation.com.
Dr. Reem Azhari founded the company after the sudden death of her youngest son, Adam.
It offers grief recovery work, leadership and employee development, and community
education and wellness in the Chicago area.

## Keeping this file current

Update this file as part of your work, without being asked, whenever you learn
something lasting about the project: a decision, a preference, a quirk, a changed
workflow or fact. Correct or remove outdated notes instead of only adding new ones,
keep it short, and tell the user what you changed.

**This repo is public.** Never put private or personal information here (about
Dr. Azhari, her family, clients, or the maintainer), or any credentials. Only record
what is already public on the site or purely technical. Leave out one-off task details.

## Content and tone

- Many visitors are grieving. Keep wording warm, plain and respectful: no jokes,
  hype or sales pressure.
- Don't reword anything about Adam, or Dr. Azhari's story and bio, unless asked.
- Don't invent facts, services, events, credentials, testimonials or contact details.
  Ask the user when something is missing.

## Structure

Jekyll site, styled with Tailwind 3 and daisyUI, with Alpine.js (from a CDN) for
interactivity.

- `pages/` - Home, Services, Resources, Events. URLs come from each `permalink`.
- `404.html` - not-found page. Its permalink must stay `/404.html`.
- `_layouts/layout.html` - shared page shell.
- `_includes/` - header, footer, meta tags, analytics, article grid.
  `header-old.html` is not used by the layout.
- `_data/articles.json` - articles on Resources. Leave `author` as `""` if unknown.
- The partner list is inline in `pages/resources.html`.
- Navigation links are listed twice in `_includes/header.html` (desktop and mobile).

## Build and preview

```sh
bundle exec jekyll serve     # preview at http://127.0.0.1:4000
bundle exec jekyll build     # build to _site/ (not committed)
npm run build:css            # regenerate assets/css/main.css
```

After using any new Tailwind class, run `jekyll build`, then `npm run build:css`, then
`jekyll build` again: Tailwind scans the HTML in `_site/`. Commit `main.css`, but never
edit it by hand.

Check changes at both desktop and phone widths.

## Publishing

- Put changes on a branch, push it, and open a pull request into `main` with
  `gh pr create`. Don't leave the user to open it by hand. Share the PR link; the user
  reviews and merges it.
- Pushing to `prod` publishes the live site through GitHub Pages. Keep `main` and
  `prod` in sync.
- Don't push to `prod` without the user's explicit go-ahead.
- GitHub Pages builds the site itself, using an older Jekyll than the local one.

## Quirks

- In `articles.json`, write apostrophes as `&#39;`. The data is placed inside a
  single-quoted HTML attribute, so a raw `'` breaks the whole article list.
- `exclude` in `_config.yml` replaces Jekyll's defaults on GitHub Pages. Keep
  `node_modules` in it, because that folder is committed to the repo.
- The footer year is set when the site is built, so it only changes on a new publish.
