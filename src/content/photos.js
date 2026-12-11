// كل الصور ملفات في الريبو، بنفس الدرجة (باردة، نضيفة) عشان تبان مجموعة واحدة.
const BASE = import.meta.env.BASE_URL;
export const photo = (p) => `${BASE}${p}`;

// الهيرو: تلات لقطات بتتبدل مع السكرول — الكرسي، ثم الإيد، ثم الأدوات.
export const HERO_SHOTS = ["img/hero-chair.jpg", "img/hero-hands.jpg", "img/hero-tools.jpg"].map(photo);

export const SCENES = {
  chair: photo("img/hero-chair.jpg"),
  hands: photo("img/hero-hands.jpg"),
  tools: photo("img/hero-tools.jpg"),
  room: photo("img/room.jpg"),
  xray: photo("img/xray.jpg"),
  clean: photo("img/clean.jpg"),
  braces: photo("img/braces.jpg"),
  implant: photo("img/implant.jpg"),
  white: photo("img/white.jpg"),
  map: photo("img/map.jpg"),
  reception: photo("img/reception.jpg"),
  light: photo("img/light.jpg"),
  microscope: photo("img/microscope.jpg"),
  align: photo("img/align.jpg"),
};
