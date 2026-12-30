export type WorkCategory = "All" | "Product" | "Backend" | "Infra" | "Archive";

export type WorkStatus = "LIVE" | "BUILD" | "CASE STUDY" | "ARCHIVED";

export type WorkLayoutVariant =
  | "flagship"
  | "monolith"
  | "redacted-spec"
  | "poster-pine"
  | "poster-archive";

export interface DossierChapter {
  index: string;
  heading: string;
  body: string;
}

export interface DossierKpi {
  value: string;
  label: string;
}

export interface FlowNode {
  step: string;
  title: string;
  detail: string;
  badge?: string;
  accent?: "vermilion" | "cobalt" | "neutral";
}

export interface WorkLink {
  label: string;
  href: string | null;
  external?: boolean;
  /** Documents an editable manifest slot rendered as a muted hairline note when href is null. */
  placeholderSlot?: string;
}

export interface WorkItem {
  id: string;
  index: string;
  domainTag: string;
  title: string;
  status: WorkStatus;
  layoutVariant: WorkLayoutVariant;
  categories: Exclude<WorkCategory, "All">[];
  thesis: string;
  overview: string;
  statusNote?: string;
  honestyNote?: string;
  isRedacted?: boolean;
  kpis?: DossierKpi[];
  dossierChapters: DossierChapter[];
  stack: string[];
  flowCaption?: string;
  systemFlow: FlowNode[];
  highlights: string[];
  links: WorkLink[];
}

export interface ExperienceEntry {
  id: string;
  index: string;
  eyebrow: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  metaNote?: string;
  summary: string;
  kpis: DossierKpi[];
  tags: string[];
}

export interface CapabilityRow {
  index: string;
  label: string;
  summary: string;
  items: string[];
}

export interface LabNote {
  index: string;
  title: string;
  body: string;
}

export interface EngineeringPrinciple {
  index: string;
  title: string;
  body: string;
}

export interface EducationRecord {
  institution: string;
  degree: string;
  focus: string;
  period: string;
  graduation: string;
  location: string;
  distinction: string;
  coursework: string[];
}

export interface ContactChannel {
  index: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface NavSection {
  id: "home" | "work" | "experience" | "about" | "contact";
  index: string;
  label: string;
  shortLabel: string;
  href: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "home", index: "00", label: "Home", shortLabel: "Home", href: "#home" },
  { id: "work", index: "01", label: "Work", shortLabel: "Work", href: "#work" },
  {
    id: "experience",
    index: "02",
    label: "Experience",
    shortLabel: "Exp",
    href: "#experience",
  },
  { id: "about", index: "03", label: "About", shortLabel: "About", href: "#about" },
  {
    id: "contact",
    index: "04",
    label: "Contact",
    shortLabel: "Contact",
    href: "#contact",
  },
];

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "Product",
  "Backend",
  "Infra",
  "Archive",
];

export const PROFILE = {
  name: "Abhijeet Singh",
  handle: "ABHIJEET.APP",
  dossierTag: "SYSTEMS DOSSIER",
  edition: "2026",
  title: "Computer Science Student & Systems Builder",
  location: "Greater Toronto Area, ON",
  coordinates: "43.6532° N / 79.3832° W",
  email: "hello@abhijeet.app",
  linkedin: "https://www.linkedin.com/in/abhijeet3101/",
  linkedinLabel: "/in/abhijeet3101",
  github: "https://github.com/forkyouabhi",
  githubLabel: "github.com/forkyouabhi",
  resumeUrl: "/resume.pdf",
  heroHeadline: "Practical systems, built to stay running.",
  heroThesis:
    "Full-stack SaaS, backend middleware, and regulated IT automation—presented as an interactive monograph of running code, system boundaries, and redacted case studies.",
  heroDisciplineTag: "BACKEND · SAAS · ENTERPRISE IT",
  manifestoLine1: "Build for the failure mode.",
  manifestoLine2: "Keep the system legible.",
  aboutLead:
    "I am Abhijeet Singh, a Computer Science student at Lakehead University (graduating May 2028) building practical web and backend systems alongside hands-on hardware and self-hosted setups.",
  aboutBody:
    "Across enterprise IT co-ops and independent software, I gravitate toward the unglamorous joints where systems actually break: unvalidated outbound fetches, brittle scraping jobs, misrouted tickets, and leaking OAuth tokens. Good engineering makes those boundaries inspectable.",
  labNotes: [
    {
      index: "01",
      title: "Spare-iPhone Hardware",
      body: "Kanto began by propping an old iPhone beneath a monitor to replace messy browser tabs with one dedicated glanceable desk display.",
    },
    {
      index: "02",
      title: "Self-Hosted Lab & Networking",
      body: "Containerized services, DNS records, reverse proxies, and predictable recovery paths—testing how software behaves outside localhost.",
    },
    {
      index: "03",
      title: "Enterprise Teardowns",
      body: "Breaking down legacy corporate workflows (scraping scripts, manual ticket triage, driver rollouts) and replacing them with repeatable automation.",
    },
  ] satisfies LabNote[],
  principles: [
    {
      index: "01",
      title: "Inspectable boundaries",
      body: "Every external fetch, warehouse query, and AI prediction passes through explicit validation and safe fallback paths.",
    },
    {
      index: "02",
      title: "Zero mocked data",
      body: "Build against real upstream feeds and real failure states early—mock fixtures hide the edge cases users actually hit.",
    },
    {
      index: "03",
      title: "Boring, resilient defaults",
      body: "Parameterized SQL, short-lived client tokens, encrypted OAuth storage, and containers that boot cleanly every time.",
    },
  ] satisfies EngineeringPrinciple[],
} as const;

export const WORKS: WorkItem[] = [
  {
    id: "kanto",
    index: "01",
    domainTag: "PRODUCT / SAAS",
    title: "Kanto",
    status: "LIVE",
    layoutVariant: "flagship",
    categories: ["Product", "Backend"],
    thesis:
      "Browser-based desk display app that evolved from a spare iPhone setup into a multi-user SaaS with meetings, one-tap Join, pre-call view, Spotify, focus timer, and weather.",
    overview:
      "Started as a personal ambient display on an unused iPhone and expanded into a multi-tenant web product backed by FastAPI, Neon PostgreSQL, and Docker on Render. Each user session runs through a per-user cache layer with encrypted Google and Spotify OAuth credentials, Stripe webhook billing sync, and hardened outbound request validation.",
    statusNote:
      "Security boundary: outbound proxy and metadata requests enforce strict SSRF protection against private, loopback, and link-local IP ranges before any fetch leaves the backend.",
    honestyNote:
      "The desk display and SSRF probe widget above are local interactive simulations mirroring Kanto's real UI controls and validation rules—no live user credentials or private API keys are exposed here.",
    kpis: [
      { value: "LIVE", label: "usekanto.tech SaaS" },
      { value: "SSRF", label: "IP-range & redirect guard" },
      { value: "2x OAuth", label: "encrypted server-side" },
    ],
    dossierChapters: [
      {
        index: "01",
        heading: "Origin: Spare Hardware to Multi-User Product",
        body: "Kanto started on a spare iPhone docked beneath my monitor—solving a small daily friction: glancing at the next meeting, joining in one tap, seeing a focus countdown, and checking Spotify/weather without breaking flow. Turning that personal screen into a multi-user SaaS meant isolating user caches, authenticating external accounts safely, and wiring real subscription billing.",
      },
      {
        index: "02",
        heading: "Backend Topology & Token Hygiene",
        body: "FastAPI and SQLAlchemy back a Neon PostgreSQL database packaged with Docker on Render. Per-user caching keeps dashboard refreshes fast while limiting third-party quota churn. Google and Spotify OAuth tokens are encrypted at rest; Spotify playback runs strictly client-side with short-lived scoped tokens so long-lived refresh credentials never leave the server.",
      },
      {
        index: "03",
        heading: "SSRF Protection & Outbound Validation",
        body: "Any backend route that resolves user-supplied or upstream URLs introduces server-side request forgery risk. Outbound requests resolve hostnames and reject loopback (127.0.0.0/8), RFC 1918 private networks, and cloud metadata link-local addresses (169.254.169.254) before opening a socket, paired with strict redirect validation.",
      },
      {
        index: "04",
        heading: "Billing & Production Operations",
        body: "Stripe webhooks synchronize subscription entitlement states directly into PostgreSQL with signature verification, preventing client-side state tampering.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "JavaScript",
      "Docker",
      "Stripe",
      "Google OAuth",
      "Spotify OAuth",
      "Render",
      "Neon",
    ],
    flowCaption:
      "Multi-user request, cache, encrypted OAuth, and short-lived client token topology.",
    systemFlow: [
      {
        step: "01",
        title: "Client / Spare iPhone",
        detail:
          "Desk display UI rendering meetings, one-tap Join, pre-call view, focus timer, and weather.",
        accent: "neutral",
      },
      {
        step: "02",
        title: "FastAPI + Per-user Cache",
        detail:
          "API gateway with isolated per-user caching and outbound URL/IP validation.",
        badge: "SSRF PROTECTION",
        accent: "vermilion",
      },
      {
        step: "03",
        title: "OAuth (Encrypted) / Stripe Webhooks",
        detail:
          "Encrypted Google & Spotify credentials in Neon PostgreSQL plus verified Stripe billing webhooks.",
        accent: "cobalt",
      },
      {
        step: "04",
        title: "Client-side Spotify (short-lived token)",
        detail:
          "Scoped short-lived playback token issued to the browser without exposing long-lived secrets.",
        accent: "neutral",
      },
    ],
    highlights: [
      "Enforced SSRF protection on outbound requests—resolving and blocking private/loopback IP ranges and unsafe redirects.",
      "Built a FastAPI + SQLAlchemy backend with per-user caching, encrypted OAuth token storage on Neon PostgreSQL, and verified Stripe webhooks deployed via Docker on Render.",
      "Kept Spotify playback control client-side using short-lived scoped tokens so long-lived refresh credentials remain strictly server-side.",
    ],
    links: [
      {
        label: "Live App — usekanto.tech",
        href: "https://usekanto.tech",
        external: true,
      },
    ],
  },
  {
    id: "pulsetrack",
    index: "01+",
    domainTag: "MOBILE / PRODUCT",
    title: "PulseTrack",
    // TODO: Switch status to "LIVE" once store release / public deployment is finalized.
    status: "BUILD",
    layoutVariant: "monolith",
    categories: ["Product"],
    thesis: "Real-data mobile application built without mocked data.",
    overview:
      "Designed and engineered end-to-end against live data feeds from day one—no static fixtures or mocked API responses anywhere in the product flow. Stack metadata and release links below are typed as editable slots in src/data/portfolio.ts for drop-in updates.",
    statusNote:
      "Manifest slots ready: update PulseTrack's final status (BUILD / LIVE), stack array, and repository/store URLs directly inside src/data/portfolio.ts.",
    honestyNote:
      "Deliberately withheld stack guesses and placeholder store URLs until release links are finalized—only vetted, editable manifest slots are shown.",
    kpis: [
      { value: "0", label: "mocked API fixtures" },
      { value: "LIVE", label: "real upstream ingestion" },
      { value: "TYPED", label: "editable manifest slots" },
    ],
    dossierChapters: [
      {
        index: "01",
        heading: "Zero-Mock Discipline",
        body: "Most mobile prototypes look finished against static JSON arrays and break the moment real latency, partial fields, or offline states hit. PulseTrack was built directly against live external data sources from the very first screen.",
      },
      {
        index: "02",
        heading: "Resilient Client Normalization",
        body: "Incoming payloads are normalized before reaching presentation components, making empty responses, slow networks, and transient API errors first-class UI states rather than afterthoughts.",
      },
      {
        index: "03",
        heading: "Editable Manifest Architecture",
        body: "Repository URL, store/TestFlight links, final stack labels, and LIVE/BUILD status are isolated inside src/data/portfolio.ts so publishing updates requires changing data—not UI components.",
      },
    ],
    // TODO: Replace with exact final PulseTrack technologies (e.g., React Native, Expo, Swift, Kotlin, API/DB).
    stack: ["Mobile App", "Live Data API", "Zero-Mock Architecture"],
    flowCaption:
      "Live data ingestion path (update node details in src/data/portfolio.ts as modules finalize).",
    systemFlow: [
      {
        step: "01",
        title: "Live External Data Source",
        detail:
          "Real-time upstream responses ingested directly without static mock fixtures.",
        accent: "neutral",
      },
      {
        step: "02",
        title: "Ingestion & Normalization",
        detail:
          "Schema validation, empty-state handling, and resilient request state management.",
        badge: "NO MOCK DATA",
        accent: "cobalt",
      },
      {
        step: "03",
        title: "Mobile Client View",
        detail:
          "Responsive mobile interface displaying verified live telemetry and user feedback states.",
        accent: "neutral",
      },
    ],
    highlights: [
      "Engineered strictly around live upstream data from initial build—eliminating drift caused by mocked screens or synthetic fixtures.",
      "Handled intermittent mobile connectivity with explicit loading, retry, and empty-data states.",
      "Structured as a typed manifest entry with dedicated repository and store link slots ready to swap in without touching UI components.",
    ],
    links: [
      // TODO: Replace href: null with your repository URL (e.g., "https://github.com/forkyouabhi/<repo>").
      {
        label: "Repository (Slot Pending)",
        href: null,
        placeholderSlot: "src/data/portfolio.ts → pulsetrack.links[0]",
      },
      // TODO: Replace href: null with your App Store / Play Store / TestFlight URL.
      {
        label: "Store / TestFlight (Slot Pending)",
        href: null,
        placeholderSlot: "src/data/portfolio.ts → pulsetrack.links[1]",
      },
    ],
  },
  {
    id: "priotool",
    index: "02",
    domainTag: "BACKEND / MIDDLEWARE",
    title: "PrioTool (Loblaw Companies Limited)",
    status: "CASE STUDY",
    layoutVariant: "redacted-spec",
    categories: ["Backend"],
    isRedacted: true,
    thesis:
      "Server-deployed Python and SQLAlchemy middleware querying Teradata for inbound scheduling workflows.",
    overview:
      "Built during Early 2026 to replace brittle manual and legacy data-fetching steps inside inbound scheduling workflows. Deployed on internal server infrastructure, the Python and SQLAlchemy service exposes validated query endpoints over Teradata without leaking database access or credentials to downstream clients.",
    statusNote:
      "Redacted engineering dossier: internal credentials, hostnames, table schemas, and proprietary scheduling rules are intentionally omitted.",
    honestyNote:
      "Sanitized case study. No internal table identifiers, SQL text, network endpoints, credentials, or proprietary business thresholds are published here.",
    kpis: [
      { value: "PY + SQLA", label: "server middleware" },
      { value: "TERADATA", label: "parameterized query layer" },
      { value: "REDACTED", label: "schemas & rules omitted" },
    ],
    dossierChapters: [
      {
        index: "01",
        heading: "The Bottleneck",
        body: "Inbound scheduling teams relied on fragile legacy data collection workflows that coupled UI assumptions tightly to raw retrieval steps. Small upstream changes created maintenance risk and stalled routine prioritization.",
      },
      {
        index: "02",
        heading: "Server-Deployed Middleware Design",
        body: "PrioTool isolates the warehouse behind a Python and SQLAlchemy service layer. Downstream consumers send validated scheduler parameters; the server manages session lifecycle, parameterized Teradata execution, and normalized response payloads.",
      },
      {
        index: "03",
        heading: "Validation & Redaction Boundary",
        body: "Automated regression checks guard query contract stability across updates. Because this work lives inside an active enterprise supply chain environment, all table names, credentials, internal URLs, and proprietary scheduling rules remain strictly redacted.",
      },
    ],
    stack: ["Python", "SQLAlchemy", "FastAPI", "Teradata", "pytest", "CI/CD"],
    flowCaption:
      "Sanitized request-to-warehouse path. Internal schemas and query rules are redacted.",
    systemFlow: [
      {
        step: "01",
        title: "Scheduler Request",
        detail:
          "Inbound scheduling filter and prioritization parameters submitted from workflow consumers.",
        accent: "neutral",
      },
      {
        step: "02",
        title: "Python + SQLAlchemy Middleware",
        detail:
          "Server-deployed request validation, parameterized query assembly, and connection lifecycle handling.",
        badge: "SERVER DEPLOYED",
        accent: "cobalt",
      },
      {
        step: "03",
        title: "Teradata Query Layer",
        detail:
          "Read-only parameterized execution returning normalized scheduling records to callers.",
        badge: "SCHEMA REDACTED",
        accent: "neutral",
      },
    ],
    highlights: [
      "Server-deployed Python and SQLAlchemy middleware decoupling scheduling workflows from brittle legacy scraping patterns.",
      "Used parameterized Teradata queries with structured validation and automated regression checks before release.",
      "Documented as a sanitized systems dossier with zero internal table names, credentials, URLs, or proprietary business logic.",
    ],
    links: [
      {
        label: "Internal Enterprise Dossier — Source Redacted",
        href: null,
      },
    ],
  },
  {
    id: "sdp-auto-assign",
    index: "03",
    domainTag: "IT AUTOMATION",
    title: "ServiceDesk Plus Auto-Assign (NWMO)",
    status: "CASE STUDY",
    layoutVariant: "poster-pine",
    categories: ["Infra"],
    isRedacted: true,
    thesis:
      "Predictive ticket group and technician assignment utilizing Zoho's Zia AI during my Summer 2026 IT Analyst co-op.",
    overview:
      "Implemented inside Zoho ServiceDesk Plus during my Summer 2026 co-op at the Nuclear Waste Management Organization. The workflow analyzes incoming ticket fields against historical resolution patterns to predict both the owning support group and technician, then enforces validation rules before automatic assignment commits.",
    statusNote:
      "Redacted workflow breakdown: internal queue names, technician rosters, and organizational compliance specifics are excluded.",
    honestyNote:
      "Interactive routing widget above uses synthetic example tickets to illustrate confidence-threshold fallback logic—zero real NWMO ticket text, queues, or staff names appear.",
    kpis: [
      { value: "ZIA AI", label: "group + technician model" },
      { value: "FALLBACK", label: "confidence guardrails" },
      { value: "474.15h", label: "logged · Aug 21, 2026" },
    ],
    dossierChapters: [
      {
        index: "01",
        heading: "Operational Problem",
        body: "Manual ticket triage across IT support groups creates repetitive overhead and inconsistent routing latency. Every misrouted request adds handoff friction inside a regulated environment.",
      },
      {
        index: "02",
        heading: "Predictive Group & Technician Assignment",
        body: "Using historical ticket records inside Zoho ServiceDesk Plus, I configured Zia AI prediction models targeting both owning support groups and individual technicians based on intake category signals and normalized request descriptions.",
      },
      {
        index: "03",
        heading: "Confidence Validation & Safe Fallback",
        body: "Predictive automation only earns trust when it knows when to abstain. Explicit validation thresholds gate auto-assignment so low-confidence or ambiguous tickets route safely to manual triage rather than bouncing between queues.",
      },
    ],
    stack: [
      "ServiceDesk Plus",
      "Zoho Zia AI",
      "ITSM Routing",
      "Confidence Rules",
      "Data Analysis",
    ],
    flowCaption:
      "Redacted ITSM triage pipeline from ticket submission through validated assignment.",
    systemFlow: [
      {
        step: "01",
        title: "Ticket Intake",
        detail:
          "Incoming service request metadata, category signals, and normalized description fields.",
        accent: "neutral",
      },
      {
        step: "02",
        title: "Zia Prediction",
        detail:
          "Zoho Zia AI evaluates historical ticket context to predict support group and technician.",
        badge: "ZIA AI",
        accent: "cobalt",
      },
      {
        step: "03",
        title: "Routing Validation",
        detail:
          "Confidence threshold and fallback guards route uncertain tickets cleanly to manual triage.",
        badge: "FALLBACK GUARD",
        accent: "vermilion",
      },
    ],
    highlights: [
      "Reviewed historical service ticket patterns to configure Zoho Zia AI predictions for both group-level and technician-level assignment.",
      "Added explicit routing validation and fallback paths so low-confidence predictions default safely to manual review.",
      "Delivered during the Summer 2026 IT Analyst co-op (474.15 hours completed as of Aug 21, 2026) with internal identifiers redacted.",
    ],
    links: [
      {
        label: "Internal ITSM Workflow — Redacted",
        href: null,
      },
    ],
  },
  {
    id: "spot2go",
    index: "04",
    domainTag: "VENTURE / ARCHIVE",
    title: "Spot2Go",
    status: "ARCHIVED",
    layoutVariant: "poster-archive",
    categories: ["Archive"],
    thesis:
      "Study-space booking platform for local cafes in Thunder Bay that started as a university entrepreneurship project.",
    overview:
      "Built out of a Lakehead University entrepreneurship initiative to help students discover and reserve study-friendly tables at local Thunder Bay cafes. The platform combined venue profiles, time-slot availability, and full-stack web booking workflows before being retired.",
    statusNote:
      "No longer operational / archived — sunset as I shifted focus toward new ventures and systems projects.",
    honestyNote:
      "Retired intentionally rather than left half-maintained. Preserved here strictly as an archival milestone documenting early full-stack product execution.",
    kpis: [
      { value: "ARCHIVE", label: "no longer operational" },
      { value: "T-BAY", label: "local cafe study spaces" },
      { value: "FULL", label: "Next.js + PostgreSQL" },
    ],
    dossierChapters: [
      {
        index: "01",
        heading: "Where It Began",
        body: "Spot2Go grew out of a Lakehead University entrepreneurship project aimed at pairing students looking for reliable quiet study seats with independent Thunder Bay cafes during off-peak hours.",
      },
      {
        index: "02",
        heading: "What Was Built",
        body: "A containerized Next.js, TypeScript, and PostgreSQL web platform handling cafe partner metadata, slot availability checks, and end-to-end reservation state.",
      },
      {
        index: "03",
        heading: "Why It Is Archived",
        body: "Shipping real products also means knowing when to sunset them cleanly. Spot2Go is formally retired and no longer operational as my focus shifted toward Kanto and deeper backend/systems engineering.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Docker", "Azure"],
    flowCaption: "Historical architecture snapshot (platform formally retired).",
    systemFlow: [
      {
        step: "01",
        title: "Cafe Partner Profiles",
        detail:
          "Local Thunder Bay venue listings, seating availability, and study-space metadata.",
        accent: "neutral",
      },
      {
        step: "02",
        title: "Booking & Availability API",
        detail: "PostgreSQL-backed reservation scheduling and slot validation.",
        accent: "neutral",
      },
      {
        step: "03",
        title: "Thunder Bay Student Web App",
        detail: "Responsive booking interface for students and local partners.",
        badge: "ARCHIVED",
        accent: "neutral",
      },
    ],
    highlights: [
      "Started as a university entrepreneurship project targeting real local cafes in Thunder Bay.",
      "Shipped end-to-end full-stack reservation workflows with Next.js, TypeScript, PostgreSQL, and containerized deployment.",
      "Formally archived and no longer operational; preserved here as an early venture milestone.",
    ],
    links: [
      {
        label: "Archived Venture — No Longer Operational",
        href: null,
      },
    ],
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "pcl",
    index: "01",
    eyebrow: "ENTERPRISE IT INFRASTRUCTURE",
    organization: "PCL Constructors Canada Inc.",
    role: "Information Technology Co-op",
    period: "Fall 2026 – Winter 2027",
    location: "Toronto District / Oakville, ON",
    summary:
      "Supporting enterprise infrastructure, endpoint lifecycle, Microsoft 365/Intune deployment workflows, and internal process automation across the Toronto District and Oakville office.",
    kpis: [
      { value: "2 Terms", label: "Fall 2026 – Winter 2027" },
      { value: "Intune", label: "Autopilot & Entra ID" },
      { value: "ServiceNow", label: "district IT ops" },
    ],
    tags: ["Intune", "Autopilot", "Entra ID", "ServiceNow", "Power Platform"],
  },
  {
    id: "nwmo",
    index: "02",
    eyebrow: "REGULATED ITSM & AUTOMATION",
    organization: "Nuclear Waste Management Organization (NWMO)",
    role: "Information Technology Analyst Co-op",
    period: "Summer 2026",
    location: "Toronto, ON",
    metaNote: "474.15 hours completed as of Aug 21, 2026",
    summary:
      "Implemented Zoho Zia AI predictive ticket group and technician assignment in ServiceDesk Plus, rebuilt silent Intune driver deployment scripts, and supported endpoint/MDM operations in a regulated environment.",
    kpis: [
      { value: "474.15", label: "hours logged (Aug 21, 2026)" },
      { value: "Zia AI", label: "group + tech prediction" },
      { value: "Redacted", label: "internal queue specifics" },
    ],
    tags: ["ServiceDesk Plus", "Zia AI", "PowerShell", "Intune", "Entra ID"],
  },
  {
    id: "loblaw",
    index: "03",
    eyebrow: "SUPPLY CHAIN MIDDLEWARE",
    organization: "Loblaw Companies Limited",
    role: "Inbound Scheduling / PrioTool Backend",
    period: "Early 2026",
    location: "Brampton, ON",
    summary:
      "Engineered and server-deployed PrioTool—Python and SQLAlchemy middleware querying Teradata to support inbound scheduling workflows with parameterized SQL and automated testing.",
    kpis: [
      { value: "PrioTool", label: "Python + SQLAlchemy" },
      { value: "Teradata", label: "parameterized query layer" },
      { value: "Server", label: "deployed middleware" },
    ],
    tags: ["Python", "SQLAlchemy", "FastAPI", "Teradata", "pytest"],
  },
  {
    id: "prshni",
    index: "04",
    eyebrow: "FOUNDER & WEB ARCHITECTURE",
    organization: "Prshni Organisation",
    role: "Co-Founder & Web Developer",
    period: "2020 – 2023",
    location: "New Delhi, India",
    summary:
      "Built the web presence, internal Python/Node.js automation scripts, and technical foundation while scaling a youth-led environmental organization across multiple cities.",
    kpis: [
      { value: "3 yrs", label: "0 → multi-city operations" },
      { value: "Py / Node", label: "internal automation" },
      { value: "Web", label: "architecture & identity" },
    ],
    tags: ["Web Dev", "Python", "Node.js", "Automation"],
  },
  {
    id: "stech",
    index: "05",
    eyebrow: "COMMERCIAL WEB DELIVERY",
    organization: "Stech Waterproofing Co.",
    role: "Web Developer",
    period: "2019 – 2020",
    location: "New Delhi, India",
    summary:
      "Designed, built, and maintained a responsive commercial website, handling on-page technical SEO, DNS configuration, and managed hosting end to end.",
    kpis: [
      { value: "1.5 yrs", label: "end-to-end delivery" },
      { value: "SEO", label: "technical on-page setup" },
      { value: "DNS", label: "managed hosting & ops" },
    ],
    tags: ["HTML/CSS", "JavaScript", "Technical SEO", "Hosting"],
  },
];

export const EDUCATION: EducationRecord = {
  institution: "Lakehead University",
  degree: "Honours BSc in Computer Science",
  focus: "Business Focus · Co-op Program",
  period: "Sep 2023 – May 2028",
  graduation: "Graduating May 2028",
  location: "Thunder Bay, ON",
  distinction: "Dean's List 2025–26",
  coursework: [
    "Data Structures & Algorithms",
    "Software Engineering",
    "Operating Systems & Assembly",
    "Systems Analysis & Design",
    "Object-Oriented Programming",
    "Mobile Computing",
  ],
};

export const CAPABILITY_ROWS: CapabilityRow[] = [
  {
    index: "01",
    label: "Backend & Data",
    summary: "APIs, middleware, relational querying, and test harnesses.",
    items: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Teradata", "pytest"],
  },
  {
    index: "02",
    label: "Web & Product",
    summary: "Full-stack interfaces, typed data manifests, and payment/OAuth flows.",
    items: ["TypeScript", "JavaScript", "Next.js", "React", "Stripe", "OAuth 2.0"],
  },
  {
    index: "03",
    label: "Enterprise IT",
    summary: "ITSM automation, endpoint lifecycle, and identity workflows.",
    items: ["ServiceDesk Plus", "Zoho Zia AI", "ServiceNow", "Intune", "Entra ID", "PowerShell"],
  },
  {
    index: "04",
    label: "Hardware & Self-Hosted",
    summary: "Containerized deployments, desk-display hardware, and local tooling.",
    items: ["Docker", "Linux", "Render", "Neon", "CI/CD", "DNS & Self-Hosting"],
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    index: "01",
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    external: false,
  },
  {
    index: "02",
    label: "LinkedIn",
    value: PROFILE.linkedinLabel,
    href: PROFILE.linkedin,
    external: true,
  },
  {
    index: "03",
    label: "GitHub",
    value: PROFILE.githubLabel,
    href: PROFILE.github,
    external: true,
  },
  {
    index: "04",
    label: "Resume PDF",
    value: "resume.pdf",
    href: PROFILE.resumeUrl,
    external: true,
  },
];
