export interface Project {
  id: string;
  code: string;
  title: string;
  typology: string;
  scope: string;
  category: "Residences" | "Commercial" | "Drafting sets";
  area: string;
  tools: string[];
  deliverables: string[];
  summary: string;
  story: string;
  image: string;
  detailImage: string;
}

export interface MaterialItem {
  code: string;
  name: string;
  application: string;
  thickness: string;
  finish: string;
  note: string;
  image: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  phase: string;
  description: string;
  deliverable: string;
  image: string;
  caption: string;
}

export interface DisciplineCard {
  id: string;
  code: string;
  title: string;
  tools: string;
  summary: string;
  image: string;
}

export interface DraftingHotspot {
  id: string;
  x: number;
  y: number;
  label: string;
  spec: string;
}

export interface DraftingSheet {
  id: "plan" | "rcp" | "elevation" | "electrical";
  sheetNo: string;
  label: string;
  title: string;
  scale: string;
  tools: string;
  summary: string;
  notes: string[];
  hotspots: DraftingHotspot[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export const DESIGNER_PROFILE = {
  name: "Ishita Tiwari",
  role: "Interior designer and architectural drafter",
  linkedin: "https://www.linkedin.com/in/ishita-tiwari-06006a451/",
  tagline:
    "Interior design, space planning, and contractor-ready CAD working drawings shaped for calm, livable rooms",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Drafting", href: "#drafting" },
  { label: "Materials", href: "#materials" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#archive" },
  { label: "FAQ", href: "#faq" },
];

export const MARQUEE_ITEMS = [
  "Space planning",
  "2D AutoCAD working drawings",
  "Millwork elevations and sections",
  "Reflected ceiling and lighting plans",
  "3D visualization",
  "Material and FF&E schedules",
];

export const ABOUT_VIGNETTES = [
  {
    code: "01 — Spatial planning and daylight flow",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
    aspect: "aspect-[4/5]",
    offset: "md:mt-16",
  },
  {
    code: "02 — Joinery and stone threshold detail",
    image: "/img2.jpg",
    aspect: "aspect-square",
    offset: "md:mt-0",
  },
  {
    code: "03 — Tactile material sample boards",
    image: "/luxury_material_palette_1778055122403.png",
    aspect: "aspect-[4/3]",
    offset: "md:-mt-8",
  },
  {
    code: "04 — Custom millwork and elevations",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1000&auto=format&fit=crop",
    aspect: "aspect-[4/5]",
    offset: "md:mt-10",
  },
];

export const DRAFTING_SHEETS: DraftingSheet[] = [
  {
    id: "plan",
    sheetNo: "A-101",
    label: "A-101 Floor plan",
    title: "Furniture layout and circulation",
    scale: "1 : 50 at A3",
    tools: "AutoCAD 2D, Revit",
    summary:
      "Dimensioned partition layout, clear 900 mm circulation corridors, door swing clearances, and custom seating geometry coordinated against structural columns.",
    notes: [
      "Internal masonry partitions set at 115 mm finished thickness unless noted.",
      "Minimum 900 mm primary walkway clearance maintained across living and dining zones.",
      "Door frames aligned flush to limewash reveal beading.",
    ],
    hotspots: [
      {
        id: "p1",
        x: 205,
        y: 160,
        label: "Low-slung linen lounge",
        spec: "2600 mm × 980 mm bespoke sofa set 420 mm clear of glazed bay",
      },
      {
        id: "p2",
        x: 335,
        y: 280,
        label: "Flush pivot door swing",
        spec: "900 mm clear opening with concealed jamb and 3 mm plaster shadow bead",
      },
      {
        id: "p3",
        x: 530,
        y: 148,
        label: "6-seater timber dining",
        spec: "2100 mm × 950 mm solid oak table centered under linear pendant",
      },
    ],
  },
  {
    id: "rcp",
    sheetNo: "A-201",
    label: "A-201 Reflected ceiling",
    title: "Reflected ceiling and cove lighting",
    scale: "1 : 50 at A3",
    tools: "AutoCAD 2D, Dialux",
    summary:
      "Gypsum drop levels, recessed linear shadow-gap coves, acoustic timber baffle spacing, and ambient versus task luminaire coordinates.",
    notes: [
      "Perimeter shadow-gap detail at 15 mm by 15 mm around all plasterboard drops.",
      "Warm-dim 2700K linear LED concealed inside travertine bulkhead slot.",
      "HVAC linear slot diffusers coordinated clear of pendant drop points.",
    ],
    hotspots: [
      {
        id: "r1",
        x: 150,
        y: 120,
        label: "Deep-baffle downlight",
        spec: "9W 2700K trimless architectural spot aligned 450 mm off wall face",
      },
      {
        id: "r2",
        x: 102,
        y: 245,
        label: "Perimeter curtain cove",
        spec: "180 mm × 160 mm recessed gypsum pocket with dual silent track",
      },
      {
        id: "r3",
        x: 530,
        y: 148,
        label: "Dining suspension drop",
        spec: "Centered ceiling rose at +2850 mm AFFL, dimmable 1–10V driver",
      },
    ],
  },
  {
    id: "elevation",
    sheetNo: "A-301",
    label: "A-301 Millwork elevation",
    title: "Kitchen island and tall joinery",
    scale: "1 : 20 at A3",
    tools: "AutoCAD, SketchUp",
    summary:
      "Front elevation and sectional joinery callouts showing fluted smoked oak carcass, 20 mm honed stone countertop overhang, and concealed shadow pulls.",
    notes: [
      "Worktop slab specified in 20 mm honed Arabescato with 45-degree mitered waterfall return.",
      "Uniform 3 mm shadow reveal between tall larder pocket doors.",
      "Concealed recessed LED task strip routed beneath upper fluted cabinet.",
    ],
    hotspots: [
      {
        id: "e1",
        x: 175,
        y: 220,
        label: "Tall pocket larder",
        spec: "2400 mm smoked oak doors on concealed pivot-slide hardware",
      },
      {
        id: "e2",
        x: 390,
        y: 265,
        label: "Honed Arabescato slab",
        spec: "20 mm stone counter with 45° mitered edge and matte sealer",
      },
      {
        id: "e3",
        x: 410,
        y: 155,
        label: "Fluted oak uppers",
        spec: "28 mm pitch half-round timber flutes with recessed LED underside slot",
      },
    ],
  },
  {
    id: "electrical",
    sheetNo: "A-401",
    label: "A-401 Electrical plan",
    title: "Power, switching, and plumbing",
    scale: "1 : 50 at A3",
    tools: "AutoCAD MEP, BOQ",
    summary:
      "Switch bank heights, two-way bedside dimming circuits, floor box power points, and wet-zone appliance rough-in coordinates for contractors.",
    notes: [
      "Standard switch plate datum fixed at +1050 mm AFFL; bedside controls at +650 mm.",
      "Appliance isolator switches grouped inside tall utility pantry.",
      "Verify tile module grid on site prior to first-fix wall chasing.",
    ],
    hotspots: [
      {
        id: "el1",
        x: 355,
        y: 245,
        label: "Master scene keypad",
        spec: "4-gang brushed bronze dimmer plate at +1050 mm AFFL",
      },
      {
        id: "el2",
        x: 500,
        y: 299,
        label: "Island floor box",
        spec: "Pop-up twin 13A socket + under-counter induction isolator",
      },
      {
        id: "el3",
        x: 600,
        y: 299,
        label: "Wet-zone plumbing point",
        spec: "50 mm trapped waste + hot/cold concealed angle valves at +450 mm",
      },
    ],
  },
];

export const MATERIALS: MaterialItem[] = [
  {
    code: "01",
    name: "Vein-cut travertine",
    application: "Hearths, plinths, and vanity tops",
    thickness: "20 mm / 30 mm slab",
    finish: "Unfilled honed matte",
    note: "Specified with open pores and matte penetrating sealer",
    image: "/luxury_material_palette_1778055122403.png",
  },
  {
    code: "02",
    name: "Smoked European oak",
    application: "Wall panelling and wardrobe carcass",
    thickness: "19 mm veneered core",
    finish: "Wire-brushed raw oil",
    note: "Book-matched grain alignment detailed across joinery elevations",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=900&auto=format&fit=crop",
  },
  {
    code: "03",
    name: "Mineral limewash",
    application: "Feature walls and ceilings",
    thickness: "3-coat trowel finish",
    finish: "Breathable matte chalk",
    note: "Flush shadow-gap ceiling transitions without heavy cornices",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=900&auto=format&fit=crop",
  },
  {
    code: "04",
    name: "Patinated bronze",
    application: "Inlays, thresholds, and hardware",
    thickness: "6 mm solid bar",
    finish: "Hand-rubbed living patina",
    note: "Recessed floor transition strips detailed in 1:5 section",
    image: "/img2.jpg",
  },
  {
    code: "05",
    name: "Unbleached linen",
    application: "Loose furniture and drapery",
    thickness: "480 gsm Belgian weave",
    finish: "Soft stonewashed drape",
    note: "Full-height ceiling-track drapery pockets shown on RCP",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop",
  },
  {
    code: "06",
    name: "Honed Arabescato",
    application: "Kitchen countertops and basins",
    thickness: "20 mm mitered edge",
    finish: "Satin honed",
    note: "Dry-lay slab vein mapping issued before CNC cutting",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=900&auto=format&fit=crop",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Site survey and concept zoning",
    phase: "Phase 01",
    description:
      "I begin with measured site surveys, daylight orientation analysis, and circulation diagrams to lock functional room zoning before detailing.",
    deliverable: "Measured as-built CAD, spatial zoning options, concept board",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    caption: "Phase 01 — Site survey and spatial zoning",
  },
  {
    step: "02",
    title: "3D modeling and material board",
    phase: "Phase 02",
    description:
      "Once the plan is settled, I build the 3D spatial model alongside stone, timber, textile, and metal samples so light and scale read clearly.",
    deliverable: "SketchUp and Revit 3D views, curated finish and lighting palette",
    image: "/luxury_material_palette_1778055122403.png",
    caption: "Phase 02 — 3D massing and finish specification",
  },
  {
    step: "03",
    title: "Technical drafting and working set",
    phase: "Phase 03",
    description:
      "I draft the complete contractor drawing package: demolition and civil plans, furniture layouts, reflected ceiling plans, electrical loops, and millwork elevations.",
    deliverable: "GFC AutoCAD drawing set (A-101 to A-401), joinery sections",
    image: "/img2.jpg",
    caption: "Phase 03 — Working drawings and joinery sections",
  },
  {
    step: "04",
    title: "FF&E schedule and site coordination",
    phase: "Phase 04",
    description:
      "Itemized bills of quantities, vendor shop-drawing reviews, site tolerance checks, and final styling carry every drawn millimeter cleanly to completion.",
    deliverable: "FF&E and hardware schedule, site snagging and styling",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
    caption: "Phase 04 — Execution and final styling",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "courtyard-residence",
    code: "01",
    title: "Quiet Courtyard Residence",
    typology: "3BHK apartment",
    scope: "Space planning, CAD set, 3D",
    category: "Residences",
    area: "2,450 sq ft",
    tools: ["AutoCAD", "SketchUp", "V-Ray"],
    deliverables: [
      "Civil and furniture layout",
      "Reflected ceiling and cove plan",
      "Kitchen and wardrobe elevations",
      "Electrical and plumbing loop",
    ],
    summary:
      "Re-planned an inward-facing apartment around an oak-and-limewash living spine with concealed storage walls and a daylight study.",
    story:
      "Removing two non-load-bearing utility partitions opened the living and dining areas into a single visual axis. Full working drawings covered recessed curtain pockets, fluted timber panelling, and stone vanity sections.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    detailImage: "/img2.jpg",
  },
  {
    id: "travertine-studio",
    code: "02",
    title: "Travertine Loft and Kitchen Study",
    typology: "Open-plan loft",
    scope: "Interior design and millwork drafting",
    category: "Drafting sets",
    area: "1,850 sq ft",
    tools: ["AutoCAD", "Revit", "Enscape"],
    deliverables: [
      "1:20 island millwork sections",
      "Stone countertop dry-lay",
      "Shadow-gap detail sheets",
    ],
    summary:
      "A technical joinery and kitchen architecture study centered on a mitered stone island and flush pocket pantry.",
    story:
      "Every millimeter of the kitchen wall was resolved in 1:20 elevation and section drawings, coordinating appliance ventilation cutouts, concealed LED task channels, and bronze handle rebates before fabrication.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    detailImage: "/luxury_material_palette_1778055122403.png",
  },
  {
    id: "atelier-showroom",
    code: "03",
    title: "Serene Atelier and Client Salon",
    typology: "Boutique studio",
    scope: "Concept, lighting RCP, working drawings",
    category: "Commercial",
    area: "1,400 sq ft",
    tools: ["AutoCAD", "SketchUp", "InDesign"],
    deliverables: [
      "Display plinth shop drawings",
      "Track and accent lighting plan",
      "Finish and acoustic schedule",
    ],
    summary:
      "A calm commercial interior balancing mineral plaster, custom limestone display tables, and warm directional gallery lighting.",
    story:
      "The floor plan separates a bright consultation table from an intimate fitting alcove, backed by full electrical and false-ceiling coordination drawings.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1200&auto=format&fit=crop",
    detailImage:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "warm-penthouse",
    code: "04",
    title: "Warm Minimalist Penthouse",
    typology: "Duplex residence",
    scope: "End-to-end design and technical package",
    category: "Residences",
    area: "3,600 sq ft",
    tools: ["Revit", "AutoCAD", "3ds Max"],
    deliverables: [
      "Staircase balustrade details",
      "Master suite joinery package",
      "FF&E procurement matrix",
    ],
    summary:
      "Soft architectural curves, warm walnut cabinetry, and full technical detailing across two sunlit levels.",
    story:
      "The drawing set synchronized structural staircase geometry with custom acoustic wall panelling, curved gypsum soffits, and natural linen upholstery across four bedrooms.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    detailImage:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
  },
];

export const DISCIPLINE_CARDS: DisciplineCard[] = [
  {
    id: "disc-1",
    code: "01",
    title: "2D CAD working drawings",
    tools: "AutoCAD, Revit Architecture",
    summary:
      "Cleanly layered plans, civil layouts, reflected ceiling plans, and electrical or plumbing coordinates built for clear site execution.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "disc-2",
    code: "02",
    title: "1:20 millwork elevations",
    tools: "AutoCAD detail, shop-drawing review",
    summary:
      "Kitchens, wardrobes, vanities, and wall panelling detailed down to edge profiles, hinge clearances, and recessed lighting slots.",
    image: "/img2.jpg",
  },
  {
    id: "disc-3",
    code: "03",
    title: "3D spatial visualization",
    tools: "SketchUp, V-Ray, Enscape",
    summary:
      "Interior daylight and massing studies that test sun angles, material grain, and furniture scale before construction starts.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "disc-4",
    code: "04",
    title: "Material and FF&E schedules",
    tools: "Finish boards, BOQ and spec sheets",
    summary:
      "Coordinated stone, timber, fabric, and hardware specifications paired with itemized bills of quantities for clear budgeting.",
    image: "/luxury_material_palette_1778055122403.png",
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "Do you take on standalone drafting and CAD working drawing packages?",
    a: "Yes. Alongside full interior design commissions, I collaborate with architects, studios, and contractors to produce 2D AutoCAD and Revit working drawings, RCPs, electrical layouts, and 1:20 millwork elevations.",
  },
  {
    q: "Which software tools and file formats do you deliver?",
    a: "My drafting and visualization workflow covers AutoCAD (.dwg), Revit (.rvt), SketchUp (.skp), V-Ray or Enscape renders, and scaled PDF drawing sets (A3/A1) with BOQ and material schedules.",
  },
  {
    q: "Can we collaborate remotely on space planning or residential interiors?",
    a: "Yes. With an accurate measured site survey or builder floor plan and site photos, I can deliver layout options, 3D views, material boards, and contractor-ready GFC drawing packages remotely.",
  },
  {
    q: "What is included in a full interior design and drafting commission?",
    a: "A full commission covers concept zoning, 3D visualization, material and finish selection, complete technical working drawings (civil, furniture, RCP, electrical, plumbing, joinery), and contractor coordination.",
  },
];
