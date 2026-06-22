export const siteConfig = {
  name: "layercraftlog",
  domain: "layercraftlog.com",
  title: "LayerCraftLog — Your 3D Printing Resource Hub",
  shortTitle: "LayerCraftLog",
  description: "Expert guides, reviews, and tutorials for FDM, resin, and industrial 3D printing. From filament choices to slicer tips.",
  tagline: "Print Smarter, Build Better",
  url: "https://layercraftlog.com",
  ogImage: "", // set after homepage hero upload
  colors: {
    primary: "#f97316",
    primaryDark: "#c2410c",
    secondary: "#1e293b",
    accent: "#06b6d4",
  },
  categories: [
    { key: "fdm-printing", label: "FDM Printing", description: "Guides and tips for fused deposition modeling — the most popular 3D printing method." },
    { key: "resin-printing", label: "Resin Printing", description: "SLA, MSLA, and DLP resin printing tutorials, troubleshooting, and reviews." },
    { key: "filaments", label: "Filaments & Materials", description: "Deep dives into PLA, PETG, ABS, TPU, and specialty filaments for every application." },
    { key: "slicer-software", label: "Slicer & Software", description: "Master Cura, PrusaSlicer, Bambu Studio, and other slicing tools." },
    { key: "3d-modeling", label: "3D Modeling & Design", description: "CAD tutorials, Fusion 360, Blender, and design-for-print tips." },
    { key: "printer-reviews", label: "Printer Reviews", description: "In-depth reviews of FDM and resin printers across all price points." },
  ] as { key: string; label: string; description: string }[],
};
