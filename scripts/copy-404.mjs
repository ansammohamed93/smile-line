// GitHub Pages serves 404.html for any unknown path, so a copy of the built
// index.html lets the router take over on a direct hit to a sub-path.
import { copyFileSync } from "node:fs";

copyFileSync("docs/index.html", "docs/404.html");
console.log("docs/404.html written");
