# SEO notes

Every address has its own HTML file, written at build time by `scripts/prerender.mjs`. Titles and descriptions are in `src/routes-meta.json`, structured data is built in `scripts/routes.mjs` from the same JSON the pages show.

| Address | Phrase | Structured data |
| --- | --- | --- |
| `/` | workout planner, timer, gym classes | WebSite |
| `/workouts/` | workout builder with a timer | WebApplication, FAQPage, BreadcrumbList |
| `/one-rep-max/` | one-rep max calculator | WebApplication, FAQPage, BreadcrumbList |
| `/calories/` | calorie calculator, Mifflin-St Jeor | WebApplication, FAQPage, BreadcrumbList |
| `/timetable/` | gym class timetable | BreadcrumbList |
| `/about/` | training hall, trainers, memberships | BreadcrumbList |
| `/blog/`, `/blog/1/` to `/blog/6/` | one question per text | BreadcrumbList, BlogPosting |
| `/faq/` | gym questions for beginners | FAQPage, BreadcrumbList |
| `/shop/`, `/contact/` | example shop, contact the author | BreadcrumbList |
| `/cart/` | none, `noindex` and not in the sitemap | BreadcrumbList |

## Rules

- One h1 per page, title under 60 characters, description from 90 to 154. `src/site.test.js` checks this.
- Internal links end with a slash and must exist in the route table, also checked by the tests.
- No LocalBusiness, Offer for memberships or Product data: the gym and the shop do not exist, so there is nothing true to declare. The `Offer` with price 0 belongs to the free tools.
- When a page changes, update `LASTMOD` in `scripts/routes.mjs` and the date of the article in `src/data/posts.json`.
- After a visible change run `npm run build`, `npm run og` and `npm run build` again, so shared links show the current page.
