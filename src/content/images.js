// Public images live under public/images/ and are served from the app's base
// path, so every image URL is built here and nowhere else.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const asset = (path) => `${base}${path}`;

export const images = {
  logo: asset("/images/be9f1820.svg"),
  hero: asset("/images/2c517d31.jpg"),
  about: asset("/images/6392bdab.jpg"),
  portrait: asset("/images/36e0432d.jpg"),
  before: asset("/images/2c517d31.jpg"),
  after: asset("/images/6392bdab.jpg"),
};
