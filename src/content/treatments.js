// العلاج: المفتاح واحد، والاسم والوصف في ملفات اللغة.
export const TREATMENTS = [
  { id: "hygiene", photo: "clean", from: 400, minutes: 45, section: "prevent" },
  { id: "whitening", photo: "white", from: 1800, minutes: 60, section: "cosmetic" },
  { id: "filling", photo: "tools", from: 600, minutes: 40, section: "restore" },
  { id: "root", photo: "microscope", from: 1500, minutes: 90, section: "restore" },
  { id: "braces", photo: "align", from: 12000, minutes: 45, section: "align" },
  { id: "implant", photo: "implant", from: 9000, minutes: 120, section: "restore" },
  { id: "veneer", photo: "map", from: 3500, minutes: 90, section: "cosmetic" },
  { id: "kids", photo: "room", from: 350, minutes: 30, section: "prevent" },
];

export const SECTIONS = ["prevent", "restore", "cosmetic", "align"];

export const treatmentById = (id) => TREATMENTS.find((t) => t.id === id) || null;
