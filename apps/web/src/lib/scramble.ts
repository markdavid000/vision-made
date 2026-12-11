const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const SCRAMBLES = /[A-Za-z0-9]/;

export function scrambleText(target: string, progress: number, random: () => number): string {
  const settled = Math.floor(Math.min(Math.max(progress, 0), 1) * target.length);
  return Array.from(target, (character, index) => {
    if (index < settled || !SCRAMBLES.test(character)) return character;
    return GLYPHS[Math.floor(random() * GLYPHS.length) % GLYPHS.length];
  }).join("");
}
