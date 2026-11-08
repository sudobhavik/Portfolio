const ICONS = {
  github:
    '<path d="M15.6 21.6v-3.5c0-.9-.3-1.6-.8-2.2 2.75-.3 5.53-1.3 5.53-5.9a4.6 4.6 0 0 0-1.3-3.2 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.3 1.3a11.5 11.5 0 0 0-6 0C7.3 3.2 6.3 3.5 6.3 3.5a4.4 4.4 0 0 0-.1 3.3 4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.78 5.6 5.53 5.9-.5.6-.8 1.3-.8 2.2v3.5"/>'
    + '<path d="M9.4 20.6c-2.2.7-4.7.2-6-1.3-.7-.8-1.2-1.9-1.3-3"/>',
  linkedin:
    '<path d="M5 9.5v10"/>'
    + '<path d="M5 5.4v.2"/>'
    + '<path d="M10 19.5v-10"/>'
    + '<path d="M10 13.2c.8-2.3 2.4-3.7 4.6-3.7 2.7 0 4.4 1.8 4.4 4.8v5.2"/>',
  mail:
    '<path d="M3.5 5h17a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/>'
    + '<path d="m3 7.5 9 6 9-6"/>',
  "arrow-right":
    '<path d="M4 12h15.5"/>'
    + '<path d="m13.5 6 6 6-6 6"/>',
  "arrow-up-right":
    '<path d="M6.5 17.5 17.5 6.5"/>'
    + '<path d="M8.5 6.5h9v9"/>',
  download:
    '<path d="M12 3.5V15"/>'
    + '<path d="m7 10.5 5 5 5-5"/>'
    + '<path d="M4.5 20.5h15"/>',
  menu:
    '<path d="M4 6.5h16"/>'
    + '<path d="M4 12h16"/>'
    + '<path d="M4 17.5h16"/>',
  close:
    '<path d="m5.5 5.5 13 13"/>'
    + '<path d="m18.5 5.5-13 13"/>',
  "chevrons-down":
    '<path d="m5.5 5.5 6.5 6.5 6.5-6.5"/>'
    + '<path d="m5.5 12.5 6.5 6.5 6.5-6.5"/>',
  server:
    '<path d="M3.5 3.5h17a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z"/>'
    + '<path d="M3.5 13.5h17a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z"/>'
    + '<path d="M7 7h.01"/>'
    + '<path d="M7 17h.01"/>',
  code:
    '<path d="m8.5 8-4.5 4 4.5 4"/>'
    + '<path d="m15.5 8 4.5 4-4.5 4"/>'
    + '<path d="m13.5 5.5-3 13"/>',
  container:
    '<path d="M12 2.8 20.8 7.6v8.8L12 21.2 3.2 16.4V7.6Z"/>'
    + '<path d="M3.2 7.6 12 12.4l8.8-4.8"/>'
    + '<path d="M12 12.4v8.8"/>',
  users:
    '<path d="M9 4.4a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8Z"/>'
    + '<path d="M2.8 20.2a6.4 6.4 0 0 1 12.4 0"/>'
    + '<path d="M16 5a3.4 3.4 0 0 1 0 6.2"/>'
    + '<path d="M18 14.8a6.4 6.4 0 0 1 3.2 5.4"/>',
  trophy:
    '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/>'
    + '<path d="M7 5.5H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4"/>'
    + '<path d="M17 5.5h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4"/>'
    + '<path d="M12 14v3.5"/>'
    + '<path d="M8.5 20.5h7"/>'
    + '<path d="M9.5 20.5v-1a2.5 2.5 0 0 1 5 0v1"/>',
  briefcase:
    '<path d="M4 7.5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z"/>'
    + '<path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/>'
    + '<path d="M3 12h18"/>',
  palette:
    '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 2-.9 2-2 0-1.2-1-1.7-1-3a1.8 1.8 0 0 1 1.8-1.8H17a4 4 0 0 0 4-4.2C20.8 6 16.9 3 12 3Z"/>'
    + '<path d="M7.5 11.5h.01"/>'
    + '<path d="M10.5 7h.01"/>'
    + '<path d="M15 7.5h.01"/>'
    + '<path d="M6.8 15.2h.01"/>',
  terminal:
    '<path d="m5.5 7.5 4.5 4.5-4.5 4.5"/>'
    + '<path d="M12.5 16.5h6"/>',
  database:
    '<path d="M21 5c0-1.66-4.03-3-9-3S3 3.34 3 5s4.03 3 9 3 9-1.34 9-3Z"/>'
    + '<path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>'
    + '<path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>',
  "map-pin":
    '<path d="M12 21.5S4.5 15 4.5 9.75A7.5 7.5 0 0 1 12 2.5a7.5 7.5 0 0 1 7.5 7.25C19.5 15 12 21.5 12 21.5Z"/>'
    + '<circle cx="12" cy="9.5" r="2.5"/>'
};

/**
 * Map social names (content.js) to icon names.
 */
export const SOCIAL_ICONS = {
  GitHub: "github",
  LinkedIn: "linkedin",
  Email: "mail"
};

/**
 * Inline pixel-clean SVG icon.

 * Uses currentColor with a 2px stroke; fill only where a shape
 * requires it (none at the moment). Always aria-hidden.
 */
export function icon(name, size = 20) {
  const body = ICONS[name];
  if (!body) return "";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"` +
    ` viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"` +
    ` stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
  );
}
