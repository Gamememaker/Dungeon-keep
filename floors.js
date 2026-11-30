/* FLOOR BACKGROUNDS: one picture per dungeon floor (floor 1, 2, 3, 4).
 * Each entry is a file name, or {sheet:'file.webp',fw:505,fh:335,frames:9} for an animated background (frames side by side).
 * Picture size: 4:3 ratio, e.g. 720x540 or 960x720, .webp or .png. Leave the list empty to keep the original background.
 * A lord can override these with its own `bg` list in lords.js (lord backgrounds win over floor backgrounds).
 * Example: const FLOOR_BG=['img-bg-floor1.webp','img-bg-floor2.webp','img-bg-floor3.webp','img-bg-floor4.webp']; */
const FLOOR_BG=[];
