export const screens = [
  ["slaims-dashboard", "Dashboard", 390, 844],
  ["slaims-inventory", "Inventory", 390, 844],
  ["slaims-asset", "Asset details", 390, 844],
  ["slaims-scan", "Scan a tag", 390, 844],
  ["slaims-transfer", "Transfer details", 390, 844],
  ["slaims-service", "Service calendar", 390, 844],
];

export const exodiaGroups = [
  { title: "First impression", description: "The live hero and mobile layout bring the event identity into a responsive web experience.", layout: "design-exodia", images: [
    ["exodia-live-hero", "Desktop hero & navigation", 1440, 1000],
    ["exodia-live-mobile", "Mobile hero", 390, 844],
  ] },
  { title: "Event overview", description: "An introduction to the gala, event statistics and organizing communities.", images: [
    ["exodia-live-about", "Event information, statistics & organizers", 1440, 1000],
  ] },
  { title: "The learning collection", description: "The interactive book presents the three technical tracks, with a page-turn transition.", images: [
    ["exodia-live-stacks-intro", "Agentic AI", 1440, 1000],
    ["exodia-live-embedded-stable", "Embedded Systems", 1440, 1000],
    ["exodia-live-game-stable", "Game Development", 1440, 1000],
    ["exodia-live-page-turn", "Page-turn animation", 1440, 1000],
  ] },
  { title: "Event information", description: "A newspaper-inspired schedule, brochure download, past-event gallery and FAQ.", images: [
    ["exodia-live-schedule", "Two-day event programme", 1440, 1000],
    ["exodia-live-glimpses", "Glimpses of EXODIA 3.0", 1440, 1000],
    ["exodia-live-faq", "FAQ accordion", 1440, 1000],
    ["exodia-live-brochure", "Student brochure download", 1120, 225],
  ] },
  { title: "Contact & ticket lookup", description: "The event footer connects visitors to registration, ticket lookup and team contacts; the ticket page shows an email verification entry point.", images: [
    ["exodia-live-footer-final", "Event footer", 1440, 300],
    ["exodia-live-ticket", "Find your ticket", 1440, 1000],
  ] },
  { title: "Responsive details", description: "Selected sections captured at a mobile viewport.", layout: "exodia-mobile-grid", images: [
    ["exodia-live-mobile-about", "Mobile event overview", 390, 844],
    ["exodia-live-mobile-stacks", "Mobile track presentation", 390, 844],
    ["exodia-live-mobile-schedule", "Mobile schedule", 390, 844],
    ["exodia-live-mobile-faq", "Mobile FAQ", 390, 844],
    ["exodia-live-mobile-contact", "Mobile contact & footer", 390, 844],
  ] },
];
const exodia = exodiaGroups.flatMap((group) => group.images);

const posters = [
  ["gdg-thank-you", "Thank you, team", 1152, 1440, "GDG on Campus CEC"],
  ["season-of-code-reveal", "Event reveal", 1080, 1350, "Season of Code"],
  ["season-of-code-launch", "Website launch", 1080, 1350, "Season of Code"],
  ["season-of-code-results", "Results & statistics", 1080, 1350, "Season of Code"],
  ["ayur-medha-skin-hair", "Skin & hair", 1080, 1440, "Ayur Medha"],
  ["ayur-medha-sciatica", "Sciatica", 1080, 1350, "Ayur Medha"],
];

export const asset = (name) => `/projects/design/${name}.webp`;

export const designWork = [
  { slug: "slaims", title: "SLAIMS", category: "UI/UX", description: "Laboratory asset and inventory management prototype.", cover: screens[0], images: screens, link: "https://github.com/sarin-ms/slaims", linkText: "View source" },
  { slug: "exodia-4-0", title: "EXODIA 4.0", category: "UI/UX", description: "Official EXODIA 4.0 website: responsive event experience, interactive track collection and ticket lookup.", cover: exodia[0], images: exodia, link: "https://www.exodiacec.live", linkText: "Visit event website" },
  { slug: "gdg-thank-you", title: "Thank you, team", category: "Graphic design", description: "Editorial team appreciation poster for GDG on Campus CEC.", cover: posters[0], images: [posters[0]] },
  { slug: "season-of-code", title: "Season of Code", category: "Graphic design", description: "Three designs from the event campaign.", cover: posters[1], images: posters.slice(1, 4) },
  { slug: "ayur-medha", title: "Ayur Medha", category: "Graphic design", description: "Two Malayalam healthcare awareness posters.", cover: posters[4], images: posters.slice(4) },
];
