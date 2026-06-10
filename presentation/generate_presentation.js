const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const {
  FaShoppingCart, FaRobot, FaLock, FaUsers, FaDatabase, FaCode,
  FaCheckCircle, FaArrowRight, FaLayerGroup, FaServer, FaCreditCard,
  FaChartBar, FaBoxOpen, FaSearch, FaShieldAlt, FaBrain, FaGlobe,
  FaListAlt, FaProjectDiagram, FaCog, FaTasks, FaRocket, FaLightbulb,
  FaUserCog, FaStore, FaClipboardList, FaStar
} = require("react-icons/fa");
const { MdEmail, MdPayment, MdDashboard, MdSecurity } = require("react-icons/md");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Bessem and Mokhtar";
pptx.company = "Sofflex / ISET Sfax";
pptx.subject = "Final Year Project Presentation";
pptx.title = "Design and Development of a Smart E-commerce Platform";
pptx.lang = "en-US";

// ====================================================
// PALETTE & CONSTANTS
// ====================================================
const C = {
  BG: "E6E6E6",
  RED: "DD201F",
  WHITE: "FFFFFF",
  BLACK: "000000",
  CARD: "FFFFFF",
  BORDER: "D0D0D0",
  GRAY: "888888",
  LIGHTGRAY: "F5F5F5",
  DARKGRAY: "444444",
  DARKBG: "1A1A2E",
  ACCENT: "DD201F",
};

const W = 13.3; // slide width (LAYOUT_WIDE)
const H = 7.5;  // slide height

// ====================================================
// ICON HELPERS
// ====================================================
async function iconToBase64Png(IconComponent, color = "#FFFFFF", size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

// ====================================================
// HELPER FUNCTIONS
// ====================================================

/** Shared slide background */
function setBg(slide) {
  slide.background = { color: C.BG };
}

/** Footer on every slide */
function addFooter(slide, slideNum) {
  // Footer bar
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: H - 0.32, w: W, h: 0.32,
    fill: { color: "2A2A2A" },
    line: { color: "2A2A2A" },
  });
  // Left text
  slide.addText("Design and Development of a Smart E-commerce Platform  •  ISET Sfax  •  Sofflex  •  2025-2026", {
    x: 0.2, y: H - 0.3, w: W - 1.0, h: 0.28,
    fontSize: 7.5, color: "AAAAAA", fontFace: "Segoe UI", valign: "middle", margin: 0,
  });
  // Slide number
  if (slideNum) {
    slide.addText(String(slideNum), {
      x: W - 0.5, y: H - 0.3, w: 0.38, h: 0.28,
      fontSize: 8, color: "FFFFFF", bold: true, fontFace: "Segoe UI",
      align: "right", valign: "middle", margin: 0,
    });
  }
}

/** Main title text */
function addTitle(slide, text, opts = {}) {
  slide.addText(text, {
    x: opts.x ?? 0.5, y: opts.y ?? 0.22,
    w: opts.w ?? W - 1.0, h: opts.h ?? 0.7,
    fontSize: opts.fontSize ?? 32, bold: true,
    color: C.RED, fontFace: "Montserrat",
    align: opts.align ?? "left", valign: "middle", margin: 0,
    ...opts.extra,
  });
}

/** Subtitle text */
function addSubtitle(slide, text, opts = {}) {
  slide.addText(text, {
    x: opts.x ?? 0.5, y: opts.y ?? 0.9,
    w: opts.w ?? W - 1.0, h: opts.h ?? 0.35,
    fontSize: opts.fontSize ?? 14, bold: false,
    color: C.DARKGRAY, fontFace: "Segoe UI",
    align: opts.align ?? "left", valign: "middle", margin: 0,
    ...opts.extra,
  });
}

/** White card with shadow */
function addCard(slide, x, y, w, h, opts = {}) {
  slide.addShape(pptx.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: opts.bg ?? C.CARD },
    line: { color: opts.border ?? C.BORDER, width: 0.75 },
    shadow: { type: "outer", blur: 8, offset: 2, angle: 135, color: "000000", opacity: 0.10 },
  });
}

/** KPI card: icon + big number + label */
function addKpiCard(slide, x, y, w, h, value, label, opts = {}) {
  addCard(slide, x, y, w, h);
  // Top accent stripe
  slide.addShape(pptx.shapes.RECTANGLE, {
    x, y, w, h: 0.07,
    fill: { color: opts.accent ?? C.RED },
    line: { color: opts.accent ?? C.RED },
  });
  slide.addText(value, {
    x: x + 0.1, y: y + 0.15, w: w - 0.2, h: 0.55,
    fontSize: opts.valueFontSize ?? 34, bold: true,
    color: opts.accent ?? C.RED, fontFace: "Montserrat",
    align: "center", margin: 0,
  });
  slide.addText(label, {
    x: x + 0.1, y: y + 0.68, w: w - 0.2, h: 0.35,
    fontSize: 11, color: C.DARKGRAY, fontFace: "Segoe UI",
    align: "center", margin: 0,
  });
}

/** Feature card: title + description */
function addFeatureCard(slide, x, y, w, h, title, desc, opts = {}) {
  addCard(slide, x, y, w, h, { bg: opts.bg });
  // Top accent left bar
  slide.addShape(pptx.shapes.RECTANGLE, {
    x, y, w: 0.06, h,
    fill: { color: opts.accent ?? C.RED },
    line: { color: opts.accent ?? C.RED },
  });
  slide.addText(title, {
    x: x + 0.18, y: y + 0.12, w: w - 0.28, h: 0.35,
    fontSize: opts.titleSize ?? 13, bold: true, color: C.BLACK,
    fontFace: "Montserrat", margin: 0,
  });
  slide.addText(desc, {
    x: x + 0.18, y: y + 0.46, w: w - 0.28, h: h - 0.6,
    fontSize: opts.descSize ?? 11, color: C.DARKGRAY,
    fontFace: "Segoe UI", margin: 0,
  });
}

/** Section divider line */
function addDivider(slide, y) {
  slide.addShape(pptx.shapes.LINE, {
    x: 0.5, y, w: W - 1.0, h: 0,
    line: { color: C.RED, width: 2 },
  });
}

/** Section number badge */
function addSectionBadge(slide, num, label) {
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 0.22, w: 0.42, h: 0.42,
    fill: { color: C.RED }, line: { color: C.RED },
  });
  slide.addText(num, {
    x: 0.5, y: 0.22, w: 0.42, h: 0.42,
    fontSize: 18, bold: true, color: C.WHITE,
    fontFace: "Montserrat", align: "center", valign: "middle", margin: 0,
  });
  slide.addText(label, {
    x: 1.05, y: 0.22, w: 5, h: 0.42,
    fontSize: 12, color: C.GRAY, fontFace: "Segoe UI",
    valign: "middle", margin: 0,
  });
}

// ====================================================
// SLIDE 1 — TITLE PAGE
// ====================================================
async function slide1() {
  const slide = pptx.addSlide();

  // Dark left panel
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: 5.8, h: H,
    fill: { color: "1A1A2E" }, line: { color: "1A1A2E" },
  });

  // Red accent stripe
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 5.8, y: 0, w: 0.12, h: H,
    fill: { color: C.RED }, line: { color: C.RED },
  });

  // Right side background
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 5.92, y: 0, w: W - 5.92, h: H,
    fill: { color: C.BG }, line: { color: C.BG },
  });

  // Left panel content
  slide.addText("DESIGN AND DEVELOPMENT OF A", {
    x: 0.5, y: 1.6, w: 5.0, h: 0.5,
    fontSize: 11, color: "AAAAAA", fontFace: "Montserrat",
    bold: true, charSpacing: 2, margin: 0,
  });
  slide.addText("Smart\nE-commerce\nPlatform", {
    x: 0.5, y: 2.1, w: 5.0, h: 2.5,
    fontSize: 38, bold: true, color: C.WHITE,
    fontFace: "Montserrat", margin: 0,
  });
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 4.65, w: 1.5, h: 0.06,
    fill: { color: C.RED }, line: { color: C.RED },
  });

  slide.addText("Final Year Project  •  PFE 2025-2026", {
    x: 0.5, y: 4.85, w: 5.0, h: 0.3,
    fontSize: 11, color: "CCCCCC", fontFace: "Segoe UI", margin: 0,
  });
  slide.addText("Bessem & Mokhtar", {
    x: 0.5, y: 5.3, w: 5.0, h: 0.4,
    fontSize: 15, bold: true, color: C.WHITE, fontFace: "Montserrat", margin: 0,
  });

  // Right panel info cards
  const rightX = 6.3;

  // Company card
  addCard(slide, rightX, 1.2, 6.5, 1.0);
  slide.addText("HOST COMPANY", {
    x: rightX + 0.2, y: 1.3, w: 6.1, h: 0.25,
    fontSize: 9, bold: true, color: C.RED, fontFace: "Montserrat",
    charSpacing: 2, margin: 0,
  });
  slide.addText("Sofflex  —  Sfax, Tunisia  •  Founded 2019", {
    x: rightX + 0.2, y: 1.55, w: 6.1, h: 0.25,
    fontSize: 13, bold: true, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
  });
  slide.addText("Web & Mobile  •  UI/UX  •  AI Services  •  Digital Engineering", {
    x: rightX + 0.2, y: 1.82, w: 6.1, h: 0.22,
    fontSize: 10, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
  });

  // Academic card
  addCard(slide, rightX, 2.4, 6.5, 0.9);
  slide.addText("ACADEMIC INSTITUTION", {
    x: rightX + 0.2, y: 2.5, w: 6.1, h: 0.25,
    fontSize: 9, bold: true, color: C.RED, fontFace: "Montserrat",
    charSpacing: 2, margin: 0,
  });
  slide.addText("ISET Sfax  —  Institut Supérieur des Études Technologiques", {
    x: rightX + 0.2, y: 2.76, w: 6.1, h: 0.3,
    fontSize: 12, bold: true, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
  });

  // Project type card
  addCard(slide, rightX, 3.5, 6.5, 0.9);
  slide.addText("PROJECT TYPE", {
    x: rightX + 0.2, y: 3.6, w: 6.1, h: 0.25,
    fontSize: 9, bold: true, color: C.RED, fontFace: "Montserrat",
    charSpacing: 2, margin: 0,
  });
  slide.addText("Full-Stack Web Application  •  AI-Enhanced  •  Scrum / 3 Sprints", {
    x: rightX + 0.2, y: 3.86, w: 6.1, h: 0.3,
    fontSize: 12, bold: true, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
  });

  // Tech stack badges
  const techs = ["Next.js", "Express.js", "PostgreSQL", "Prisma", "Stripe", "AI"];
  techs.forEach((t, i) => {
    const bx = rightX + i * 1.08;
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: bx, y: 4.65, w: 0.95, h: 0.32,
      fill: { color: "2A2A2A" }, line: { color: "2A2A2A" },
    });
    slide.addText(t, {
      x: bx, y: 4.65, w: 0.95, h: 0.32,
      fontSize: 9, bold: true, color: C.WHITE,
      fontFace: "Segoe UI", align: "center", valign: "middle", margin: 0,
    });
  });

  // Footer
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: H - 0.32, w: W, h: 0.32,
    fill: { color: "111111" }, line: { color: "111111" },
  });
  slide.addText("Design and Development of a Smart E-commerce Platform  •  ISET Sfax  •  Sofflex  •  2025-2026", {
    x: 0.2, y: H - 0.3, w: W - 0.8, h: 0.28,
    fontSize: 7.5, color: "888888", fontFace: "Segoe UI", valign: "middle", margin: 0,
  });
  slide.addText("1", {
    x: W - 0.5, y: H - 0.3, w: 0.38, h: 0.28,
    fontSize: 8, color: C.WHITE, bold: true, fontFace: "Segoe UI",
    align: "right", valign: "middle", margin: 0,
  });
}

// ====================================================
// SLIDE 2 — PRESENTATION PLAN
// ====================================================
async function slide2() {
  const slide = pptx.addSlide();
  setBg(slide);
  addTitle(slide, "Presentation Plan", { y: 0.22 });
  addDivider(slide, 0.98);
  addFooter(slide, 2);

  const sections = [
    { num: "01", title: "Introduction", desc: "Context, Problem Statement & Proposed Solution", icon: FaLightbulb },
    { num: "02", title: "Analysis & Specification", desc: "Actors Identification & Use Cases", icon: FaListAlt },
    { num: "03", title: "Conception", desc: "Architecture, Class Diagram, Security & AI Design", icon: FaProjectDiagram },
    { num: "04", title: "Realization", desc: "Live Demo — Features across 3 Sprints", icon: FaCode },
    { num: "05", title: "Conclusion", desc: "Achievements, Skills Gained & Future Perspectives", icon: FaRocket },
  ];

  const itemH = 1.05;
  const startY = 1.1;
  const gapY = 0.1;

  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    const y = startY + i * (itemH + gapY);

    // Row background
    const isEven = i % 2 === 0;
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: 0.5, y, w: W - 1.0, h: itemH,
      fill: { color: isEven ? C.WHITE : "F0F0F0" },
      line: { color: C.BORDER, width: 0.5 },
      shadow: { type: "outer", blur: 4, offset: 1, angle: 135, color: "000000", opacity: 0.06 },
    });

    // Number badge
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: 0.5, y, w: 0.9, h: itemH,
      fill: { color: C.RED }, line: { color: C.RED },
    });
    slide.addText(s.num, {
      x: 0.5, y, w: 0.9, h: itemH,
      fontSize: 24, bold: true, color: C.WHITE,
      fontFace: "Montserrat", align: "center", valign: "middle", margin: 0,
    });

    // Icon
    const iconData = await iconToBase64Png(s.icon, C.RED, 256);
    slide.addImage({ data: iconData, x: 1.55, y: y + 0.28, w: 0.5, h: 0.5 });

    // Title
    slide.addText(s.title, {
      x: 2.25, y: y + 0.12, w: 5.0, h: 0.38,
      fontSize: 17, bold: true, color: C.BLACK,
      fontFace: "Montserrat", valign: "middle", margin: 0,
    });
    // Desc
    slide.addText(s.desc, {
      x: 2.25, y: y + 0.52, w: W - 3.5, h: 0.32,
      fontSize: 11, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
    });
  }
}

// ====================================================
// SLIDE 3 — PROJECT CONTEXT
// ====================================================
async function slide3() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "1", "Introduction");
  addTitle(slide, "Project Context", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 3);

  // Left: Company info
  addCard(slide, 0.5, 0.85, 5.6, 3.2);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 0.85, w: 5.6, h: 0.06,
    fill: { color: C.RED }, line: { color: C.RED },
  });
  slide.addText("SOFFLEX", {
    x: 0.7, y: 0.95, w: 5.2, h: 0.4,
    fontSize: 22, bold: true, color: C.RED, fontFace: "Montserrat", margin: 0,
  });
  slide.addText("Tunisian IT Company  •  Sfax  •  Est. 2019", {
    x: 0.7, y: 1.35, w: 5.2, h: 0.28,
    fontSize: 11, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
  });

  const services = [
    { icon: FaCode, label: "Web & Mobile Development" },
    { icon: FaGlobe, label: "UX/UI Design" },
    { icon: FaBrain, label: "Artificial Intelligence Services" },
    { icon: FaCog, label: "Desktop Applications" },
    { icon: FaLightbulb, label: "Digital Solution Engineering" },
  ];
  services.forEach((svc, i) => {
    slide.addText(`• ${svc.label}`, {
      x: 0.9, y: 1.75 + i * 0.38, w: 5.0, h: 0.35,
      fontSize: 12, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
    });
  });

  // Right: Mission card
  addCard(slide, 6.4, 0.85, 6.4, 3.2);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 6.4, y: 0.85, w: 6.4, h: 0.06,
    fill: { color: C.RED }, line: { color: C.RED },
  });
  slide.addText("OUR MISSION", {
    x: 6.6, y: 0.95, w: 6.0, h: 0.4,
    fontSize: 14, bold: true, color: C.RED, fontFace: "Montserrat",
    charSpacing: 2, margin: 0,
  });
  slide.addText("Design and develop a Smart\nE-commerce Platform\nfrom scratch", {
    x: 6.6, y: 1.4, w: 5.8, h: 1.0,
    fontSize: 22, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
  });
  slide.addText("Complete  •  Modern  •  Scalable  •  AI-Powered", {
    x: 6.6, y: 2.5, w: 5.8, h: 0.3,
    fontSize: 12, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
  });

  const cartIcon = await iconToBase64Png(FaShoppingCart, C.RED, 256);
  slide.addImage({ data: cartIcon, x: 10.5, y: 2.88, w: 1.6, h: 1.6 });

  // Bottom KPIs
  const kpis = [
    { v: "2019", l: "Founded" },
    { v: "3", l: "Sprints" },
    { v: "5+", l: "Tech Stack" },
    { v: "1", l: "AI Assistant" },
  ];
  kpis.forEach((k, i) => {
    addKpiCard(slide, 0.5 + i * 3.2, 4.22, 3.0, 1.0, k.v, k.l, { valueFontSize: 28 });
  });
}

// ====================================================
// SLIDE 4 — PROBLEM STATEMENT
// ====================================================
async function slide4() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "1", "Introduction");
  addTitle(slide, "Problem Statement", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 4);

  // Center large problem statement
  slide.addText("Have you ever spent too much time comparing\nproducts online — without knowing the best choice?", {
    x: 0.5, y: 0.85, w: W - 1.0, h: 1.0,
    fontSize: 18, bold: true, color: C.BLACK, fontFace: "Montserrat",
    align: "center", margin: 0,
  });

  // 4 problem cards
  const problems = [
    {
      icon: FaSearch,
      title: "Poor Product Discovery",
      desc: "Navigation is confusing, product search is slow, and filtering options are limited or unclear.",
    },
    {
      icon: FaChartBar,
      title: "Difficult Comparison",
      desc: "Comparing products across specs, prices, brands, and reviews is time-consuming and inconsistent.",
    },
    {
      icon: FaDatabase,
      title: "Outdated AI Information",
      desc: "AI shows wrong prices, unavailable items, or outdated offers due to poor sync with real-time data.",
    },
    {
      icon: FaRobot,
      title: "No Explainability",
      desc: "AI recommends without explaining why — reducing trust and making decisions harder for users.",
    },
  ];

  const cardW = 2.85;
  const cardH = 2.35;
  const startX = 0.5;
  const gap = 0.28;

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];
    const x = startX + i * (cardW + gap);
    const y = 1.98;

    addCard(slide, x, y, cardW, cardH);

    // Red top accent
    slide.addShape(pptx.shapes.RECTANGLE, {
      x, y, w: cardW, h: 0.07,
      fill: { color: C.RED }, line: { color: C.RED },
    });

    // Icon circle
    slide.addShape(pptx.shapes.OVAL, {
      x: x + (cardW / 2) - 0.35, y: y + 0.18, w: 0.7, h: 0.7,
      fill: { color: "FFE5E5" }, line: { color: "FFB3B3", width: 1 },
    });
    const iconData = await iconToBase64Png(p.icon, C.RED, 256);
    slide.addImage({ data: iconData, x: x + (cardW / 2) - 0.22, y: y + 0.31, w: 0.44, h: 0.44 });

    // Title
    slide.addText(p.title, {
      x: x + 0.12, y: y + 1.0, w: cardW - 0.24, h: 0.45,
      fontSize: 12, bold: true, color: C.BLACK,
      fontFace: "Montserrat", align: "center", margin: 0,
    });

    // Desc
    slide.addText(p.desc, {
      x: x + 0.12, y: y + 1.45, w: cardW - 0.24, h: 0.8,
      fontSize: 10, color: C.DARKGRAY, fontFace: "Segoe UI",
      align: "center", margin: 0,
    });
  }
}

// ====================================================
// SLIDE 5 — PROPOSED SOLUTION
// ====================================================
async function slide5() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "1", "Introduction");
  addTitle(slide, "Proposed Solution", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 5);

  const solutions = [
    {
      icon: FaStore,
      title: "Intuitive User Interface",
      desc: "Clear, user-friendly storefront with easy navigation and seamless product discovery.",
    },
    {
      icon: FaChartBar,
      title: "Smart Product Comparison",
      desc: "Compare products by price, specs, brand, and reviews to accelerate purchasing decisions.",
    },
    {
      icon: FaRobot,
      title: "AI-Powered Assistant (Oggy)",
      desc: "Recommends products, compares alternatives, and explains differences to guide users.",
    },
    {
      icon: FaDatabase,
      title: "Verified Data Only",
      desc: "AI uses exclusively internal database — prices, availability, specs — ensuring accurate responses.",
    },
  ];

  const cardW = 5.9;
  const cardH = 1.6;
  const gapX = 0.4;
  const gapY = 0.22;
  const positions = [
    { x: 0.5, y: 0.85 },
    { x: 0.5 + cardW + gapX, y: 0.85 },
    { x: 0.5, y: 0.85 + cardH + gapY },
    { x: 0.5 + cardW + gapX, y: 0.85 + cardH + gapY },
  ];

  for (let i = 0; i < solutions.length; i++) {
    const s = solutions[i];
    const { x, y } = positions[i];

    addCard(slide, x, y, cardW, cardH);
    slide.addShape(pptx.shapes.RECTANGLE, {
      x, y, w: 0.07, h: cardH,
      fill: { color: C.RED }, line: { color: C.RED },
    });

    // Icon circle
    slide.addShape(pptx.shapes.OVAL, {
      x: x + 0.2, y: y + (cardH / 2) - 0.35, w: 0.7, h: 0.7,
      fill: { color: "FFE5E5" }, line: { color: "FFB3B3", width: 1 },
    });
    const iconData = await iconToBase64Png(s.icon, C.RED, 256);
    slide.addImage({ data: iconData, x: x + 0.33, y: y + (cardH / 2) - 0.22, w: 0.44, h: 0.44 });

    slide.addText(s.title, {
      x: x + 1.1, y: y + 0.2, w: cardW - 1.25, h: 0.38,
      fontSize: 14, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    slide.addText(s.desc, {
      x: x + 1.1, y: y + 0.6, w: cardW - 1.25, h: 0.85,
      fontSize: 11, color: C.DARKGRAY, fontFace: "Segoe UI", margin: 0,
    });
  }

  // Bottom highlight
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 4.45, w: W - 1.0, h: 0.7,
    fill: { color: C.RED }, line: { color: C.RED },
  });
  slide.addText("🔒  The AI assistant never uses internet data — only verified internal catalog information", {
    x: 0.7, y: 4.48, w: W - 1.4, h: 0.64,
    fontSize: 13, bold: true, color: C.WHITE, fontFace: "Segoe UI",
    align: "center", valign: "middle", margin: 0,
  });
}

// ====================================================
// SLIDE 6 — SPRINT PLANNING (TIMELINE)
// ====================================================
async function slide6() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "1", "Introduction");
  addTitle(slide, "Sprint Planning  —  Scrum Methodology", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 6);

  // Scrum badge
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: W - 2.4, y: 0.22, w: 1.9, h: 0.38,
    fill: { color: "1A1A2E" }, line: { color: "1A1A2E" },
  });
  slide.addText("SCRUM  •  3 SPRINTS", {
    x: W - 2.4, y: 0.22, w: 1.9, h: 0.38,
    fontSize: 8.5, bold: true, color: C.WHITE, fontFace: "Montserrat",
    align: "center", valign: "middle", margin: 0,
  });

  // Timeline connector line
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 2.1, y: 2.15, w: W - 3.0, h: 0.06,
    fill: { color: C.RED }, line: { color: C.RED },
  });

  const sprints = [
    {
      num: "Sprint 1",
      theme: "Foundation",
      duration: "~1 Month",
      items: ["Environment Setup", "Authentication & Profiles", "Catalog Browsing", "Search & Filters"],
      icon: FaCog,
    },
    {
      num: "Sprint 2",
      theme: "Transactions",
      duration: "~1 Month",
      items: ["Shopping Cart", "Checkout (Stripe + COD)", "Coupon System", "Order Tracking", "Admin Back-Office"],
      icon: FaCreditCard,
    },
    {
      num: "Sprint 3",
      theme: "Intelligence",
      duration: "~1 Month",
      items: ["Oggy AI Assistant", "AI Product Comparison", "AI Descriptions", "Reviews & Analytics Dashboard"],
      icon: FaBrain,
    },
  ];

  const cardW = 3.8;
  const cardH = 3.8;
  const gapX = 0.45;
  const startX = 0.5;

  for (let i = 0; i < sprints.length; i++) {
    const s = sprints[i];
    const x = startX + i * (cardW + gapX);
    const y = 0.95;

    addCard(slide, x, y, cardW, cardH);
    // Top accent
    slide.addShape(pptx.shapes.RECTANGLE, {
      x, y, w: cardW, h: 0.07,
      fill: { color: C.RED }, line: { color: C.RED },
    });

    // Sprint label
    slide.addText(s.num.toUpperCase(), {
      x: x + 0.15, y: y + 0.1, w: cardW - 0.3, h: 0.3,
      fontSize: 10, bold: true, color: C.RED, fontFace: "Montserrat",
      charSpacing: 1, margin: 0,
    });

    // Theme
    slide.addText(s.theme, {
      x: x + 0.15, y: y + 0.38, w: cardW - 1.0, h: 0.45,
      fontSize: 20, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });

    // Icon
    const iconData = await iconToBase64Png(s.icon, C.RED, 256);
    slide.addImage({ data: iconData, x: x + cardW - 0.75, y: y + 0.32, w: 0.55, h: 0.55 });

    // Duration badge
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: x + 0.15, y: y + 0.88, w: 1.0, h: 0.26,
      fill: { color: "FFE5E5" }, line: { color: "FFB3B3", width: 0.5 },
    });
    slide.addText(s.duration, {
      x: x + 0.15, y: y + 0.88, w: 1.0, h: 0.26,
      fontSize: 9, bold: true, color: C.RED, fontFace: "Segoe UI",
      align: "center", valign: "middle", margin: 0,
    });

    // Divider
    slide.addShape(pptx.shapes.LINE, {
      x: x + 0.15, y: y + 1.24, w: cardW - 0.3, h: 0,
      line: { color: C.BORDER, width: 0.75 },
    });

    // Items
    s.items.forEach((item, j) => {
      const checkData_static = "image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
      slide.addText(`✓  ${item}`, {
        x: x + 0.2, y: y + 1.33 + j * 0.5, w: cardW - 0.35, h: 0.42,
        fontSize: 11, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
      });
    });

    // Timeline dot
    slide.addShape(pptx.shapes.OVAL, {
      x: x + cardW / 2 - 0.15, y: 2.08, w: 0.3, h: 0.3,
      fill: { color: C.WHITE }, line: { color: C.RED, width: 2.5 },
    });
  }
}

// ====================================================
// SLIDE 7 — ACTORS IDENTIFICATION
// ====================================================
async function slide7() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "2", "Analysis & Specification");
  addTitle(slide, "Identification of Actors", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 7);

  const actors = [
    {
      icon: FaUsers,
      name: "Visitor",
      color: "4A90D9",
      desc: "Anonymous user browsing the platform",
      actions: ["Browse Catalog", "View Products", "Search & Filter", "Register"],
    },
    {
      icon: FaShoppingCart,
      name: "Customer",
      color: "27AE60",
      desc: "Registered and authenticated user",
      actions: ["Manage Cart", "Place Orders", "Track Orders", "Write Reviews", "Use AI Assistant"],
    },
    {
      icon: FaUserCog,
      name: "Administrator",
      color: C.RED,
      desc: "Full back-office access",
      actions: ["Manage Catalog", "Manage Orders", "Manage Customers", "Analytics Dashboard"],
    },
  ];

  const extServices = [
    { icon: FaCreditCard, name: "Stripe", desc: "Online payment processing" },
    { icon: MdEmail, name: "Email Service", desc: "Order & auth notifications" },
    { icon: FaBrain, name: "AI Service", desc: "Chatbot, comparison, descriptions" },
  ];

  const cardW = 3.8;
  const cardH = 3.5;
  const startX = 0.5;
  const gapX = 0.35;

  for (let i = 0; i < actors.length; i++) {
    const a = actors[i];
    const x = startX + i * (cardW + gapX);
    const y = 0.85;

    addCard(slide, x, y, cardW, cardH);
    slide.addShape(pptx.shapes.RECTANGLE, {
      x, y, w: cardW, h: 0.07,
      fill: { color: a.color }, line: { color: a.color },
    });

    // Icon circle
    slide.addShape(pptx.shapes.OVAL, {
      x: x + cardW / 2 - 0.45, y: y + 0.15, w: 0.9, h: 0.9,
      fill: { color: "F5F5F5" }, line: { color: a.color, width: 2 },
    });
    const iconData = await iconToBase64Png(a.icon, `#${a.color}`, 256);
    slide.addImage({ data: iconData, x: x + cardW / 2 - 0.28, y: y + 0.32, w: 0.56, h: 0.56 });

    slide.addText(a.name, {
      x: x + 0.1, y: y + 1.12, w: cardW - 0.2, h: 0.38,
      fontSize: 17, bold: true, color: C.BLACK,
      fontFace: "Montserrat", align: "center", margin: 0,
    });
    slide.addText(a.desc, {
      x: x + 0.1, y: y + 1.5, w: cardW - 0.2, h: 0.3,
      fontSize: 10, color: C.GRAY, fontFace: "Segoe UI", align: "center", margin: 0,
    });

    slide.addShape(pptx.shapes.LINE, {
      x: x + 0.2, y: y + 1.86, w: cardW - 0.4, h: 0,
      line: { color: C.BORDER, width: 0.75 },
    });

    a.actions.forEach((action, j) => {
      slide.addText(`• ${action}`, {
        x: x + 0.2, y: y + 1.95 + j * 0.38, w: cardW - 0.4, h: 0.34,
        fontSize: 11, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
      });
    });
  }

  // External services row
  slide.addText("EXTERNAL SERVICES", {
    x: 0.5, y: 4.5, w: 3, h: 0.3,
    fontSize: 9, bold: true, color: C.RED, fontFace: "Montserrat",
    charSpacing: 2, margin: 0,
  });

  for (let i = 0; i < extServices.length; i++) {
    const svc = extServices[i];
    const sx = 0.5 + i * 4.15;
    addCard(slide, sx, 4.82, 3.9, 0.78);
    const iconData2 = await iconToBase64Png(svc.icon, C.RED, 256);
    slide.addImage({ data: iconData2, x: sx + 0.15, y: 4.92, w: 0.45, h: 0.45 });
    slide.addText(svc.name, {
      x: sx + 0.7, y: 4.86, w: 2.9, h: 0.3,
      fontSize: 13, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    slide.addText(svc.desc, {
      x: sx + 0.7, y: 5.17, w: 2.9, h: 0.28,
      fontSize: 10, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
    });
  }
}

// ====================================================
// SLIDE 8 — USE CASE DIAGRAM (VISUAL)
// ====================================================
async function slide8() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "2", "Analysis & Specification");
  addTitle(slide, "Main Use Cases", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 8);

  // Customer use cases (left column)
  const cuCases = [
    "Browse & Search Catalog",
    "View Product Details",
    "Manage Cart & Checkout",
    "Stripe / Cash on Delivery",
    "Order History & Tracking",
    "Write Product Reviews",
    "Interact with AI Assistant",
  ];

  // Admin use cases (right column)
  const adminCases = [
    "Manage Catalog & Categories",
    "Manage Brands & Promotions",
    "Homepage Content Management",
    "Customer & Order Management",
    "Review Moderation",
    "Analytics Dashboard",
  ];

  // External services
  const extCases = [
    { name: "Stripe", action: "Process Online Payments" },
    { name: "Email Service", action: "Order Confirmation • Password Reset" },
    { name: "AI Service", action: "Chatbot • Comparison • Descriptions" },
  ];

  // Customer column
  addCard(slide, 0.5, 0.85, 4.1, 5.5);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 0.85, w: 4.1, h: 0.06,
    fill: { color: "27AE60" }, line: { color: "27AE60" },
  });
  slide.addText("VISITOR / CUSTOMER", {
    x: 0.65, y: 0.93, w: 3.8, h: 0.35,
    fontSize: 11, bold: true, color: "27AE60", fontFace: "Montserrat",
    charSpacing: 1, margin: 0,
  });
  cuCases.forEach((uc, i) => {
    const uy = 1.37 + i * 0.62;
    slide.addShape(pptx.shapes.OVAL, {
      x: 0.65, y: uy, w: 3.8, h: 0.44,
      fill: { color: "F0FFF0" }, line: { color: "27AE60", width: 1 },
    });
    slide.addText(uc, {
      x: 0.65, y: uy, w: 3.8, h: 0.44,
      fontSize: 10, color: C.BLACK, fontFace: "Segoe UI",
      align: "center", valign: "middle", margin: 0,
    });
  });

  // Actors in center
  // Visitor actor
  slide.addShape(pptx.shapes.OVAL, {
    x: 4.75, y: 1.05, w: 0.6, h: 0.6,
    fill: { color: "4A90D9" }, line: { color: "4A90D9" },
  });
  slide.addText("V", {
    x: 4.75, y: 1.05, w: 0.6, h: 0.6,
    fontSize: 16, bold: true, color: C.WHITE, fontFace: "Montserrat",
    align: "center", valign: "middle", margin: 0,
  });
  slide.addText("Visitor", { x: 4.65, y: 1.68, w: 0.8, h: 0.25, fontSize: 8, color: C.GRAY, fontFace: "Segoe UI", align: "center", margin: 0 });

  // Customer actor
  slide.addShape(pptx.shapes.OVAL, {
    x: 4.75, y: 2.3, w: 0.6, h: 0.6,
    fill: { color: "27AE60" }, line: { color: "27AE60" },
  });
  slide.addText("C", {
    x: 4.75, y: 2.3, w: 0.6, h: 0.6,
    fontSize: 16, bold: true, color: C.WHITE, fontFace: "Montserrat",
    align: "center", valign: "middle", margin: 0,
  });
  slide.addText("Customer", { x: 4.62, y: 2.93, w: 0.86, h: 0.25, fontSize: 8, color: C.GRAY, fontFace: "Segoe UI", align: "center", margin: 0 });

  // Admin actor
  slide.addShape(pptx.shapes.OVAL, {
    x: 7.7, y: 1.6, w: 0.6, h: 0.6,
    fill: { color: C.RED }, line: { color: C.RED },
  });
  slide.addText("A", {
    x: 7.7, y: 1.6, w: 0.6, h: 0.6,
    fontSize: 16, bold: true, color: C.WHITE, fontFace: "Montserrat",
    align: "center", valign: "middle", margin: 0,
  });
  slide.addText("Admin", { x: 7.62, y: 2.23, w: 0.76, h: 0.25, fontSize: 8, color: C.GRAY, fontFace: "Segoe UI", align: "center", margin: 0 });

  // Admin column
  addCard(slide, 8.7, 0.85, 4.1, 4.1);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 8.7, y: 0.85, w: 4.1, h: 0.06,
    fill: { color: C.RED }, line: { color: C.RED },
  });
  slide.addText("ADMINISTRATOR", {
    x: 8.85, y: 0.93, w: 3.8, h: 0.35,
    fontSize: 11, bold: true, color: C.RED, fontFace: "Montserrat",
    charSpacing: 1, margin: 0,
  });
  adminCases.forEach((uc, i) => {
    const uy = 1.37 + i * 0.56;
    slide.addShape(pptx.shapes.OVAL, {
      x: 8.85, y: uy, w: 3.8, h: 0.4,
      fill: { color: "FFF0F0" }, line: { color: C.RED, width: 1 },
    });
    slide.addText(uc, {
      x: 8.85, y: uy, w: 3.8, h: 0.4,
      fontSize: 10, color: C.BLACK, fontFace: "Segoe UI",
      align: "center", valign: "middle", margin: 0,
    });
  });

  // External services at bottom
  extCases.forEach((svc, i) => {
    const sx = 0.5 + i * 4.15;
    addCard(slide, sx, 5.0, 3.9, 0.68);
    slide.addText(`⚡ ${svc.name}`, {
      x: sx + 0.12, y: 5.04, w: 3.7, h: 0.26,
      fontSize: 11, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    slide.addText(svc.action, {
      x: sx + 0.12, y: 5.32, w: 3.7, h: 0.24,
      fontSize: 9.5, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
    });
  });
}

// ====================================================
// SLIDE 9 — PROJECT ARCHITECTURE
// ====================================================
async function slide9() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "3", "Conception");
  addTitle(slide, "Project Architecture", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 9);

  const layers = [
    {
      label: "FRONTEND LAYER",
      tech: "Next.js",
      desc: "Customer Storefront  +  Admin Dashboard",
      color: "4A90D9",
      icon: FaGlobe,
      x: 0.5, y: 0.9,
    },
    {
      label: "BACKEND LAYER",
      tech: "Express.js",
      desc: "REST APIs  +  Business Logic",
      color: "27AE60",
      icon: FaServer,
      x: 0.5, y: 2.35,
    },
    {
      label: "DATABASE LAYER",
      tech: "PostgreSQL + Prisma ORM",
      desc: "Data Models  •  Relations  •  Migrations  •  Queries",
      color: C.RED,
      icon: FaDatabase,
      x: 0.5, y: 3.8,
    },
  ];

  for (let i = 0; i < layers.length; i++) { const layer = layers[i];
    addCard(slide, layer.x, layer.y, 8.2, 1.25);
    // Color left sidebar
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: layer.x, y: layer.y, w: 0.08, h: 1.25,
      fill: { color: layer.color }, line: { color: layer.color },
    });
    slide.addText(layer.label, {
      x: layer.x + 0.2, y: layer.y + 0.1, w: 3.0, h: 0.3,
      fontSize: 9, bold: true, color: layer.color, fontFace: "Montserrat",
      charSpacing: 1, margin: 0,
    });
    slide.addText(layer.tech, {
      x: layer.x + 0.2, y: layer.y + 0.38, w: 5.0, h: 0.4,
      fontSize: 20, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    slide.addText(layer.desc, {
      x: layer.x + 0.2, y: layer.y + 0.8, w: 6.5, h: 0.3,
      fontSize: 11, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
    });

    // Arrow down
    if (layer.y < 3.5) {
      slide.addShape(pptx.shapes.LINE, {
        x: 0.5 + 8.2 / 2, y: layer.y + 1.25, w: 0, h: 0.25,
        line: { color: C.RED, width: 2 },
      });
      slide.addText("▼", {
        x: 0.5 + 8.2 / 2 - 0.15, y: layer.y + 1.48, w: 0.3, h: 0.2,
        fontSize: 10, color: C.RED, align: "center", margin: 0,
      });
    }
  }

  // External services — right panel
  addCard(slide, 9.0, 0.9, 3.8, 4.15);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 9.0, y: 0.9, w: 3.8, h: 0.07,
    fill: { color: "FF8C00" }, line: { color: "FF8C00" },
  });
  slide.addText("EXTERNAL SERVICES", {
    x: 9.1, y: 0.98, w: 3.6, h: 0.3,
    fontSize: 10, bold: true, color: "FF8C00", fontFace: "Montserrat",
    charSpacing: 1, margin: 0,
  });

  const extServices = [
    { icon: FaCreditCard, name: "Stripe", desc: "Payment Processing", color: "6772E5" },
    { icon: MdEmail, name: "Email Service", desc: "Notifications", color: "EA4335" },
    { icon: FaBrain, name: "AI Service", desc: "Intelligent Features", color: C.RED },
  ];

  for (let i = 0; i < extServices.length; i++) { const svc = extServices[i];
    const sy = 1.36 + i * 1.2;
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: 9.15, y: sy, w: 3.5, h: 0.98,
      fill: { color: "F8F8F8" }, line: { color: C.BORDER, width: 0.5 },
    });
    const iconData = await iconToBase64Png(svc.icon, `#${svc.color}`, 256);
    slide.addImage({ data: iconData, x: 9.28, y: sy + 0.2, w: 0.5, h: 0.5 });
    slide.addText(svc.name, {
      x: 9.88, y: sy + 0.1, w: 2.6, h: 0.32,
      fontSize: 13, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    slide.addText(svc.desc, {
      x: 9.88, y: sy + 0.46, w: 2.6, h: 0.28,
      fontSize: 10, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
    });
  }

  // Connecting arrow from backend to external
  slide.addShape(pptx.shapes.LINE, {
    x: 8.7, y: 3.0, w: 0.3, h: 0,
    line: { color: C.GRAY, width: 1.5, dashType: "dash" },
  });
}

// ====================================================
// SLIDE 10 — CLASS DIAGRAM (VISUAL SUMMARY)
// ====================================================
async function slide10() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "3", "Conception");
  addTitle(slide, "Class Diagram Overview", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 10);

  // Classes grid
  const classes = [
    { name: "User", attrs: ["id", "email", "passwordHash", "role", "createdAt"], color: "4A90D9" },
    { name: "Product", attrs: ["id", "name", "price", "stock", "categoryId"], color: "27AE60" },
    { name: "Category", attrs: ["id", "name", "slug", "parentId"], color: "8E44AD" },
    { name: "Cart", attrs: ["id", "userId", "updatedAt"], color: "E67E22" },
    { name: "CartItem", attrs: ["id", "cartId", "productId", "quantity"], color: "E67E22" },
    { name: "Order", attrs: ["id", "userId", "status", "total", "createdAt"], color: C.RED },
    { name: "OrderItem", attrs: ["id", "orderId", "productId", "price"], color: C.RED },
    { name: "Coupon", attrs: ["id", "code", "discountType", "value"], color: "16A085" },
    { name: "Review", attrs: ["id", "userId", "productId", "rating", "comment"], color: "F39C12" },
    { name: "ChatMessage", attrs: ["id", "userId", "role", "content", "createdAt"], color: "2C3E50" },
  ];

  const colW = 2.5;
  const rowH = 1.45;
  const cols = 5;
  const gapX = 0.2;
  const gapY = 0.25;
  const startX = 0.3;
  const startY = 0.88;

  classes.forEach((cls, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = startX + col * (colW + gapX);
    const cy = startY + row * (rowH + gapY);

    // Card
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: cx, y: cy, w: colW, h: rowH,
      fill: { color: C.WHITE }, line: { color: C.BORDER, width: 0.75 },
      shadow: { type: "outer", blur: 5, offset: 2, angle: 135, color: "000000", opacity: 0.08 },
    });

    // Header
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: cx, y: cy, w: colW, h: 0.35,
      fill: { color: cls.color }, line: { color: cls.color },
    });
    slide.addText(cls.name, {
      x: cx + 0.08, y: cy + 0.02, w: colW - 0.16, h: 0.31,
      fontSize: 12, bold: true, color: C.WHITE, fontFace: "Montserrat",
      align: "center", valign: "middle", margin: 0,
    });

    // Attributes
    cls.attrs.forEach((attr, j) => {
      slide.addText(`— ${attr}`, {
        x: cx + 0.1, y: cy + 0.38 + j * 0.21, w: colW - 0.2, h: 0.2,
        fontSize: 9, color: C.DARKGRAY, fontFace: "Segoe UI", margin: 0,
      });
    });
  });

  // Relationship legend
  slide.addText("Key Relationships:", {
    x: 0.3, y: 6.4, w: 2.0, h: 0.25,
    fontSize: 9, bold: true, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
  });
  const rels = [
    "User → Cart (1:1)",
    "Cart → CartItem (1:N)",
    "CartItem → Product (N:1)",
    "User → Order (1:N)",
    "Order → OrderItem (1:N)",
    "Product → Category (N:1)",
  ];
  rels.forEach((r, i) => {
    slide.addText(`• ${r}`, {
      x: 0.3 + i * 2.18, y: 6.65, w: 2.1, h: 0.22,
      fontSize: 9, color: C.GRAY, fontFace: "Segoe UI", margin: 0,
    });
  });
}

// ====================================================
// SLIDE 11 — SECURITY
// ====================================================
async function slide11() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "3", "Conception");
  addTitle(slide, "Security Architecture", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 11);

  const secItems = [
    {
      icon: FaLock,
      title: "Password Hashing",
      tech: "bcrypt",
      desc: "Passwords hashed before storage — never stored in plain text.",
      color: "4A90D9",
    },
    {
      icon: FaShieldAlt,
      title: "JWT Authentication",
      tech: "Access + Refresh Tokens",
      desc: "JWT access tokens for identity. Refresh tokens in httpOnly cookies, hashed in DB.",
      color: "27AE60",
    },
    {
      icon: FaCheckCircle,
      title: "Token Revocation",
      tech: "Session Invalidation",
      desc: "Previous sessions ended after login, password reset, or password change.",
      color: "8E44AD",
    },
    {
      icon: FaUserCog,
      title: "Role-Based Access",
      tech: "RBAC",
      desc: "Admin routes protected — only authorized users access the back-office.",
      color: C.RED,
    },
    {
      icon: FaCode,
      title: "Input Validation",
      tech: "Zod Schema Validation",
      desc: "All request payloads validated against strict Zod schemas.",
      color: "E67E22",
    },
    {
      icon: MdSecurity,
      title: "HTTP Security",
      tech: "Helmet + CORS + Rate Limiting",
      desc: "Secure headers, CORS policy, and rate limiting on sensitive endpoints.",
      color: "16A085",
    },
  ];

  const cardW = 3.9;
  const cardH = 1.75;
  const cols = 3;
  const gapX = 0.38;
  const gapY = 0.3;
  const startX = 0.5;
  const startY = 0.9;

  for (let i = 0; i < secItems.length; i++) { const item = secItems[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    addCard(slide, x, y, cardW, cardH);
    // Left accent bar
    slide.addShape(pptx.shapes.RECTANGLE, {
      x, y, w: 0.07, h: cardH,
      fill: { color: item.color }, line: { color: item.color },
    });

    // Icon
    const iconData = await iconToBase64Png(item.icon, `#${item.color}`, 256);
    slide.addImage({ data: iconData, x: x + 0.18, y: y + 0.38, w: 0.5, h: 0.5 });

    // Tech badge
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: x + 0.8, y: y + 0.12, w: cardW - 1.0, h: 0.26,
      fill: { color: "F0F0F0" }, line: { color: C.BORDER, width: 0.5 },
    });
    slide.addText(item.tech, {
      x: x + 0.8, y: y + 0.12, w: cardW - 1.0, h: 0.26,
      fontSize: 9, bold: true, color: item.color, fontFace: "Montserrat",
      align: "center", valign: "middle", margin: 0,
    });

    slide.addText(item.title, {
      x: x + 0.8, y: y + 0.44, w: cardW - 0.95, h: 0.34,
      fontSize: 13, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    slide.addText(item.desc, {
      x: x + 0.8, y: y + 0.82, w: cardW - 0.95, h: 0.78,
      fontSize: 10, color: C.DARKGRAY, fontFace: "Segoe UI", margin: 0,
    });
  }
}

// ====================================================
// SLIDE 12 — AI ARCHITECTURE
// ====================================================
async function slide12() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "3", "Conception");
  addTitle(slide, "AI Architecture — Oggy Assistant", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 12);

  // Flow diagram: user → frontend → backend → DB → AI → response

  const flowItems = [
    { label: "User Request", icon: FaUsers, color: "4A90D9", x: 0.5 },
    { label: "Frontend (Next.js)", icon: FaGlobe, color: "27AE60", x: 2.4 },
    { label: "Backend API (Express)", icon: FaServer, color: "8E44AD", x: 4.7 },
    { label: "Database (PostgreSQL)", icon: FaDatabase, color: C.RED, x: 7.2 },
    { label: "AI Service", icon: FaBrain, color: "FF8C00", x: 9.9 },
  ];

  const nodeW = 1.7;
  const nodeH = 1.4;
  const nodeY = 1.25;

  for (let i = 0; i < flowItems.length; i++) {
    const item = flowItems[i];
    // Node card
    addCard(slide, item.x, nodeY, nodeW, nodeH);
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: item.x, y: nodeY, w: nodeW, h: 0.07,
      fill: { color: item.color }, line: { color: item.color },
    });

    const iconData = await iconToBase64Png(item.icon, `#${item.color}`, 256);
    slide.addImage({ data: iconData, x: item.x + nodeW / 2 - 0.25, y: nodeY + 0.15, w: 0.5, h: 0.5 });

    slide.addText(item.label, {
      x: item.x + 0.05, y: nodeY + 0.72, w: nodeW - 0.1, h: 0.55,
      fontSize: 10, bold: true, color: C.BLACK, fontFace: "Segoe UI",
      align: "center", margin: 0,
    });

    // Arrow to next
    if (i < flowItems.length - 1) {
      slide.addShape(pptx.shapes.LINE, {
        x: item.x + nodeW, y: nodeY + nodeH / 2, w: flowItems[i + 1].x - (item.x + nodeW), h: 0,
        line: { color: C.RED, width: 1.5 },
      });
      slide.addText("→", {
        x: item.x + nodeW + 0.05, y: nodeY + nodeH / 2 - 0.18, w: 0.3, h: 0.3,
        fontSize: 12, color: C.RED, align: "center", margin: 0,
      });
    }
  }

  // Key principle box
  addCard(slide, 0.5, 3.0, 12.3, 0.95);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 3.0, w: 0.08, h: 0.95,
    fill: { color: "FF8C00" }, line: { color: "FF8C00" },
  });
  slide.addText("KEY PRINCIPLE", {
    x: 0.72, y: 3.04, w: 3.0, h: 0.28,
    fontSize: 9, bold: true, color: "FF8C00", fontFace: "Montserrat", charSpacing: 1, margin: 0,
  });
  slide.addText("The AI does NOT answer freely from imagination. It is guided exclusively by verified catalog data: products, prices, stock, promotions, reviews, and specifications.", {
    x: 0.72, y: 3.34, w: 11.9, h: 0.52,
    fontSize: 12, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
  });

  // Three AI features
  const features = [
    {
      icon: FaRobot,
      title: "Oggy Chatbot",
      desc: "Answers product questions using real catalog data. Recommends products and compares alternatives with explanations.",
      color: "4A90D9",
    },
    {
      icon: FaChartBar,
      title: "AI Product Comparison",
      desc: "Compares two or more products side-by-side — specs, price, reviews — and explains which is better and why.",
      color: C.RED,
    },
    {
      icon: FaBoxOpen,
      title: "AI Description Generator",
      desc: "Admin provides product data; AI generates clear, attractive product descriptions automatically.",
      color: "27AE60",
    },
  ];

  for (let i = 0; i < features.length; i++) { const f = features[i];
    const fx = 0.5 + i * 4.3;
    addCard(slide, fx, 4.1, 4.0, 1.9);
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: fx, y: 4.1, w: 4.0, h: 0.07,
      fill: { color: f.color }, line: { color: f.color },
    });
    const iconData = await iconToBase64Png(f.icon, `#${f.color}`, 256);
    slide.addImage({ data: iconData, x: fx + 0.15, y: 4.22, w: 0.5, h: 0.5 });
    slide.addText(f.title, {
      x: fx + 0.78, y: 4.14, w: 3.1, h: 0.38,
      fontSize: 13, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    slide.addText(f.desc, {
      x: fx + 0.15, y: 4.72, w: 3.72, h: 1.18,
      fontSize: 10.5, color: C.DARKGRAY, fontFace: "Segoe UI", margin: 0,
    });
  }
}

// ====================================================
// SLIDE 13 — DEMO / REALIZATION
// ====================================================
async function slide13() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "4", "Realization");
  addTitle(slide, "Platform Demonstration", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 13);

  // Video placeholder
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 0.9, w: 7.6, h: 4.4,
    fill: { color: "1A1A2E" }, line: { color: C.RED, width: 2 },
    shadow: { type: "outer", blur: 10, offset: 3, angle: 135, color: "000000", opacity: 0.2 },
  });

  // Play button
  slide.addShape(pptx.shapes.OVAL, {
    x: 3.2, y: 2.5, w: 1.2, h: 1.2,
    fill: { color: C.RED }, line: { color: C.WHITE, width: 2 },
  });
  slide.addText("▶", {
    x: 3.2, y: 2.5, w: 1.2, h: 1.2,
    fontSize: 30, color: C.WHITE, align: "center", valign: "middle", margin: 0,
  });

  slide.addText("DEMO VIDEO", {
    x: 0.5, y: 4.25, w: 7.6, h: 0.5,
    fontSize: 16, bold: true, color: "AAAAAA", fontFace: "Montserrat",
    align: "center", margin: 0,
  });
  slide.addText("5-minute walkthrough", {
    x: 0.5, y: 4.72, w: 7.6, h: 0.3,
    fontSize: 11, color: "777777", fontFace: "Segoe UI",
    align: "center", margin: 0,
  });

  // Sprint features summary (right panel)
  const sprintFeatures = [
    {
      sprint: "Sprint 1",
      label: "Foundation",
      features: ["Homepage & Product Catalog", "Authentication & Profiles", "Search & Filters"],
      color: "4A90D9",
    },
    {
      sprint: "Sprint 2",
      label: "Transactions",
      features: ["Cart, Checkout, Stripe & COD", "Admin Back-Office", "Coupon & Order Tracking"],
      color: "27AE60",
    },
    {
      sprint: "Sprint 3",
      label: "Intelligence",
      features: ["Oggy AI Assistant", "AI Comparison & Descriptions", "Analytics Dashboard"],
      color: C.RED,
    },
  ];

  sprintFeatures.forEach((sp, i) => {
    const sy = 0.9 + i * 1.5;
    addCard(slide, 8.4, sy, 4.4, 1.3);
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: 8.4, y: sy, w: 0.07, h: 1.3,
      fill: { color: sp.color }, line: { color: sp.color },
    });
    slide.addText(`${sp.sprint}  —  ${sp.label}`, {
      x: 8.58, y: sy + 0.1, w: 4.1, h: 0.3,
      fontSize: 12, bold: true, color: C.BLACK, fontFace: "Montserrat", margin: 0,
    });
    sp.features.forEach((f, j) => {
      slide.addText(`✓  ${f}`, {
        x: 8.58, y: sy + 0.43 + j * 0.28, w: 4.1, h: 0.26,
        fontSize: 10, color: C.DARKGRAY, fontFace: "Segoe UI", margin: 0,
      });
    });
  });
}

// ====================================================
// SLIDE 14 — CONCLUSION & PERSPECTIVES
// ====================================================
async function slide14() {
  const slide = pptx.addSlide();
  setBg(slide);
  addSectionBadge(slide, "5", "Conclusion");
  addTitle(slide, "Conclusion & Perspectives", { x: 1.05, y: 0.22, w: W - 1.55 });
  addDivider(slide, 0.72);
  addFooter(slide, 14);

  // Skills gained
  addCard(slide, 0.5, 0.88, 6.0, 3.5);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 0.88, w: 6.0, h: 0.07,
    fill: { color: C.RED }, line: { color: C.RED },
  });
  slide.addText("SKILLS DEVELOPED", {
    x: 0.65, y: 0.96, w: 5.7, h: 0.3,
    fontSize: 11, bold: true, color: C.RED, fontFace: "Montserrat",
    charSpacing: 2, margin: 0,
  });

  const skills = [
    "Full-Stack Web Development (Next.js + Express.js)",
    "REST API Design & Integration",
    "Database Modeling with PostgreSQL & Prisma",
    "Docker Environment Setup",
    "Stripe Payment Integration",
    "Security Best Practices (JWT, bcrypt, RBAC)",
    "AI Service Integration",
    "Scrum Methodology & Teamwork",
  ];
  skills.forEach((skill, i) => {
    slide.addText(`✓  ${skill}`, {
      x: 0.68, y: 1.33 + i * 0.38, w: 5.7, h: 0.34,
      fontSize: 11, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
    });
  });

  // Perspectives
  addCard(slide, 6.8, 0.88, 6.0, 3.5);
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 6.8, y: 0.88, w: 6.0, h: 0.07,
    fill: { color: "FF8C00" }, line: { color: "FF8C00" },
  });
  slide.addText("FUTURE PERSPECTIVES", {
    x: 6.95, y: 0.96, w: 5.7, h: 0.3,
    fontSize: 11, bold: true, color: "FF8C00", fontFace: "Montserrat",
    charSpacing: 2, margin: 0,
  });

  const perspectives = [
    { icon: FaBrain, text: "Advanced Recommendation Engine" },
    { icon: FaChartBar, text: "Deeper Analytics & Business Insights" },
    { icon: FaBoxOpen, text: "Real Delivery Tracking Integration" },
    { icon: FaGlobe, text: "Multilingual AI Assistant" },
    { icon: FaRocket, text: "Production Deployment & Monitoring" },
    { icon: FaCode, text: "Automated Testing Suite" },
  ];

  for (let i = 0; i < perspectives.length; i++) {
    const p = perspectives[i];
    const iconData = await iconToBase64Png(p.icon, "FF8C00", 256);
    slide.addImage({ data: iconData, x: 6.95, y: 1.38 + i * 0.38, w: 0.28, h: 0.28 });
    slide.addText(p.text, {
      x: 7.3, y: 1.33 + i * 0.38, w: 5.3, h: 0.35,
      fontSize: 11.5, color: C.BLACK, fontFace: "Segoe UI", margin: 0,
    });
  }

  // Summary banner
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: 4.55, w: W - 1.0, h: 0.82,
    fill: { color: "1A1A2E" }, line: { color: "1A1A2E" },
  });
  slide.addText("A complete Smart E-commerce Platform  —  3 Sprints  •  Scrum  •  Full-Stack  •  AI-Powered  •  Production-Ready Architecture", {
    x: 0.7, y: 4.6, w: W - 1.4, h: 0.72,
    fontSize: 13, bold: true, color: C.WHITE, fontFace: "Montserrat",
    align: "center", valign: "middle", margin: 0,
  });
}

// ====================================================
// SLIDE 15 — THANK YOU
// ====================================================
async function slide15() {
  const slide = pptx.addSlide();

  // Full dark background
  slide.background = { color: "1A1A2E" };

  // Red accent top bar
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: W, h: 0.12,
    fill: { color: C.RED }, line: { color: C.RED },
  });

  // Left panel graphic element
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: 4.5, h: H,
    fill: { color: "111130" }, line: { color: "111130" },
  });
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 4.5, y: 0, w: 0.1, h: H,
    fill: { color: C.RED }, line: { color: C.RED },
  });

  // Large THANK YOU
  slide.addText("THANK", {
    x: 5.0, y: 1.2, w: 7.8, h: 1.2,
    fontSize: 62, bold: true, color: C.WHITE, fontFace: "Montserrat", margin: 0,
  });
  slide.addText("YOU", {
    x: 5.0, y: 2.3, w: 7.8, h: 1.2,
    fontSize: 62, bold: true, color: C.RED, fontFace: "Montserrat", margin: 0,
  });

  slide.addShape(pptx.shapes.LINE, {
    x: 5.0, y: 3.6, w: 5.0, h: 0,
    line: { color: C.RED, width: 2 },
  });

  slide.addText("We are now ready to answer your questions.", {
    x: 5.0, y: 3.8, w: 7.8, h: 0.5,
    fontSize: 16, color: "CCCCCC", fontFace: "Segoe UI", margin: 0,
  });

  slide.addText("Bessem & Mokhtar", {
    x: 5.0, y: 4.45, w: 7.8, h: 0.4,
    fontSize: 16, bold: true, color: C.WHITE, fontFace: "Montserrat", margin: 0,
  });
  slide.addText("Sofflex  •  ISET Sfax  •  2025-2026", {
    x: 5.0, y: 4.9, w: 7.8, h: 0.3,
    fontSize: 12, color: "888888", fontFace: "Segoe UI", margin: 0,
  });

  // Left panel content
  slide.addText("Design and Development of a", {
    x: 0.3, y: 2.0, w: 3.9, h: 0.4,
    fontSize: 11, color: "888888", fontFace: "Segoe UI", align: "center", margin: 0,
  });
  slide.addText("Smart\nE-commerce\nPlatform", {
    x: 0.3, y: 2.42, w: 3.9, h: 1.8,
    fontSize: 20, bold: true, color: C.WHITE, fontFace: "Montserrat",
    align: "center", margin: 0,
  });

  // Footer
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: H - 0.32, w: W, h: 0.32,
    fill: { color: "111111" }, line: { color: "111111" },
  });
  slide.addText("Design and Development of a Smart E-commerce Platform  •  ISET Sfax  •  Sofflex  •  2025-2026", {
    x: 0.2, y: H - 0.3, w: W - 0.8, h: 0.28,
    fontSize: 7.5, color: "666666", fontFace: "Segoe UI", valign: "middle", margin: 0,
  });
  slide.addText("15", {
    x: W - 0.5, y: H - 0.3, w: 0.38, h: 0.28,
    fontSize: 8, color: C.WHITE, bold: true, fontFace: "Segoe UI",
    align: "right", valign: "middle", margin: 0,
  });
}

// ====================================================
// MAIN
// ====================================================
async function main() {
  console.log("Generating Smart E-commerce Platform Presentation...");

  await slide1();
  console.log("✓ Slide 1: Title Page");

  await slide2();
  console.log("✓ Slide 2: Presentation Plan");

  await slide3();
  console.log("✓ Slide 3: Project Context");

  await slide4();
  console.log("✓ Slide 4: Problem Statement");

  await slide5();
  console.log("✓ Slide 5: Proposed Solution");

  await slide6();
  console.log("✓ Slide 6: Sprint Planning");

  await slide7();
  console.log("✓ Slide 7: Actors Identification");

  await slide8();
  console.log("✓ Slide 8: Use Cases");

  await slide9();
  console.log("✓ Slide 9: Project Architecture");

  await slide10();
  console.log("✓ Slide 10: Class Diagram");

  await slide11();
  console.log("✓ Slide 11: Security");

  await slide12();
  console.log("✓ Slide 12: AI Architecture");

  await slide13();
  console.log("✓ Slide 13: Demo");

  await slide14();
  console.log("✓ Slide 14: Conclusion & Perspectives");

  await slide15();
  console.log("✓ Slide 15: Thank You");

const outPath = path.join("C:/home/claude", "SmartEcommerce_PFE_Presentation.pptx");
  await pptx.writeFile({ fileName: outPath });
  console.log(`\n✅ Presentation saved to: ${outPath}`);
}

main().catch((err) => {
  console.error("Error generating presentation:", err);
  process.exit(1);
});