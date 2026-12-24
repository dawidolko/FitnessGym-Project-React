/*
  The route table the prerender step works from. Titles and descriptions live in
  src/routes-meta.json, because the application needs them for client navigation too.
  Structured data is made from the same JSON the pages show.
*/
import fs from "node:fs";

const read = (file) => JSON.parse(fs.readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8"));
const meta = read("routes-meta.json");
const faq = read("data/faq.json");
const posts = read("data/posts.json");

const origin = "https://fitnessgym.dawidolko.pl";
const author = { "@type": "Person", name: "Dawid Olko", url: "https://dawidolko.pl" };
export const LASTMOD = "2026-12-24";

export const site = {
  origin,
  name: "FitnessGym",
  locale: "en_US",
  outDir: "build",
  rootId: "root",
};

const FAQ = { "/workouts/": faq.workouts, "/one-rep-max/": faq.max, "/calories/": faq.calories, "/faq/": faq.gym };
const TOOLS = { "/workouts/": "Workout builder with a timer", "/one-rep-max/": "One-rep max calculator", "/calories/": "Calorie calculator" };

const thing = (type, fields) => ({ "@context": "https://schema.org", "@type": type, ...fields });

function crumbs(route) {
  const items = [["Home", "/"]];
  if (route.path.startsWith("/blog/") && route.path !== "/blog/") items.push(["Blog", "/blog/"]);
  if (route.path === "/cart/") items.push(["Example shop", "/shop/"]);
  items.push([route.name, route.path]);
  return thing("BreadcrumbList", {
    itemListElement: items.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: origin + path })),
  });
}

function structuredData(route) {
  if (route.path === "/") return [thing("WebSite", { name: "FitnessGym", url: `${origin}/`, description: route.description, inLanguage: "en", author })];
  const out = [crumbs(route)];
  if (TOOLS[route.path])
    out.push(
      thing("WebApplication", {
        name: TOOLS[route.path],
        url: origin + route.path,
        description: route.description,
        applicationCategory: "HealthApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author,
      }),
    );
  if (FAQ[route.path])
    out.push(thing("FAQPage", { mainEntity: FAQ[route.path].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) }));
  const post = posts.find((item) => route.path === `/blog/${item.id}/`);
  if (post)
    out.push(
      thing("BlogPosting", {
        headline: post.title,
        description: route.description,
        url: origin + route.path,
        image: `${origin}/og/${route.og}.jpg`,
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: "en",
        author,
      }),
    );
  return out;
}

export const routes = meta.map((route) => ({ ...route, image: `/og/${route.og}.jpg`, jsonLd: structuredData(route) }));

export const notFound = {
  probe: "/this-page-does-not-exist/",
  path: "/404.html",
  image: "/og/home.jpg",
  title: "Page not found | FitnessGym",
  description: "This address does not match any FitnessGym page. Go back to the home page to find the workout builder, the calculators and the timetable.",
};
