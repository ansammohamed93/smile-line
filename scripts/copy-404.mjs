// GitHub Pages serves 404.html for any unknown path, so a copy of the built
// index.html lets the router take over on a direct hit to a sub-path. But that
// copy is served with a 404 status, and these are real pages, so every known
// route also gets its own directory with an index.html: Pages then answers the
// path with a 200 and the app boots straight into the route.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["services", "about", "reviews", "testimonials", "contact"];

// Detail routes, one directory per item. Add the slug here when a detail page
// is added to the content file.
const detailRoutes = [
  "services/orthodontics",
  "services/implants",
  "services/whitening",
  "services/veneers",
  "services/root-canals",
  "services/cleaning",
  "services/childrens-dentistry",
  "services/gum-treatment",
];

for (const route of [...routes, ...detailRoutes]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + detailRoutes.length} route entries written`);
