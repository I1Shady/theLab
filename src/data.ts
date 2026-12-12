import type { Project, Report } from "./types";

export const projects: Project[] = [
  {
    slug: "tradelog", name: "TradeLog", label: "01 / TRADING JOURNAL",
    description: "A smart trading journal built around voice-first trade reviews.",
    status: "Active development", stack: ["React", "TypeScript", "Node.js", "Supabase", "AI"],
    accent: "red",
    overview: "TradeLog turns raw trading activity into structured reflection. Its voice journal flow captures a spoken review, transcribes it, and transforms it into useful, searchable trade context.",
    focus: ["Voice journal pipeline", "Structured trade analysis", "Supabase data model", "Reliable API integration"]
  },
  {
    slug: "capitalflow", name: "CapitalFlow", label: "02 / PERSONAL FINANCE",
    description: "A personal finance companion for planning, spending and saving.",
    status: "UI in progress", stack: ["React Native", "Expo", "TypeScript", "NativeWind"],
    accent: "pink",
    overview: "CapitalFlow is a mobile-first money management app. The goal is to make monthly income easier to plan, daily expenses easier to understand, and saving possible without making everyday life miserable.",
    focus: ["Dashboard experience", "Monthly budget logic", "Income and expense tracking", "Spending insights"]
  },
  {
    slug: "portfolio", name: "Portfolio", label: "03 / PERSONAL WEBSITE",
    description: "A clean technical portfolio that connects projects, skills and contact.",
    status: "In progress", stack: ["React", "TypeScript", "Vite", "CSS"],
    accent: "gray",
    overview: "A personal portfolio designed to present practical engineering work clearly. The direction favors a polished, lightweight experience over unnecessary visual effects.",
    focus: ["Project storytelling", "Responsive layout", "Accessible interactions", "Theme system"]
  }
];

export const reports: Report[] = [
  {
    slug: "tradelog-cors-misconfiguration", title: "When a CORS config breaks the frontend",
    excerpt: "A backend configuration looked reasonable, but one small mismatch blocked the browser from reaching the API.",
    category: "Bug Report", project: "TradeLog", date: "Dec 12, 2026", readTime: "7 min", featured: true,
    tags: ["CORS", "Node.js", "API", "Debugging"],
    problem: "The frontend could reach the server in development, but browser requests failed with a CORS error after a generated configuration was introduced.",
    investigation: "Instead of changing random headers, inspect the browser's preflight request and the server response. Compare the exact frontend origin, allowed methods, allowed headers, and whether credentials are enabled. CORS is enforced by the browser; a successful server response alone does not prove the browser will expose it to JavaScript.",
    solution: "Define the trusted frontend origin explicitly, handle OPTIONS preflight requests, and keep the credentials setting consistent with the client. Avoid combining wildcard origins with credentialed requests. Verify the fix in the browser network panel, not only with a server-side request.",
    lesson: "Treat generated configuration as a proposal, not an authority. Reproduce the failing request, read the preflight exchange, and change one variable at a time.",
    before: `app.use(cors({ origin: "*" , credentials: true }));`,
    after: `const allowedOrigins = [process.env.CLIENT_ORIGIN];
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
}));`
  },
  {
    slug: "typescript-cleaner-transformations", title: "Making TypeScript transformations easier to read",
    excerpt: "A small refactor: remove unnecessary ceremony and make the intent of a data transformation obvious.",
    category: "Optimization", project: "TradeLog", date: "Dec 10, 2026", readTime: "5 min", featured: true,
    tags: ["TypeScript", "Refactoring", "Readability"],
    problem: "A simple sort and mapping operation grew into several temporary declarations and made the actual transformation harder to scan.",
    investigation: "The issue was not runtime performance. It was cognitive overhead: each intermediate variable added another name the reader had to track, without preserving meaningful state or improving debugging.",
    solution: "Keep named variables when they communicate domain meaning or isolate a complex step. For a short, linear transformation, use a compact expression with explicit types at the boundary.",
    lesson: "Shorter code is not automatically better. The target is the smallest expression that makes the intent clear, while retaining useful names around real domain concepts.",
    before: `const sortedTrades = [...trades];
sortedTrades.sort((firstTrade, secondTrade) => {
  return new Date(secondTrade.createdAt).getTime() -
    new Date(firstTrade.createdAt).getTime();
});
const latestTrades = sortedTrades;`,
    after: `const latestTrades = [...trades].sort(
  (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
);`
  },
  {
    slug: "capitalflow-dashboard-build-log", title: "Building a finance dashboard with a point of view",
    excerpt: "Notes on balancing a distinctive visual identity with a dashboard that still feels calm and usable.",
    category: "Development Log", project: "CapitalFlow", date: "Dec 8, 2026", readTime: "6 min",
    tags: ["React Native", "UI", "Expo", "Design"],
    problem: "The first dashboard direction leaned too dark and visually heavy. Some image layers also competed with the financial information.",
    investigation: "The hero needs to carry the visual identity, while the cards below it must prioritize legibility. Background artwork should be constrained to its own region and decorative layers should never obscure figures or labels.",
    solution: "Keep the city artwork inside the hero, use a warmer page surface for the content area, and position the balance chart on the right so the key amount and monthly change remain readable.",
    lesson: "A strong visual concept works best when it has a clear hierarchy. Decoration should frame the information, not fight it."
  },
  {
    slug: "project-content-architecture", title: "Why project pages and engineering notes are separate",
    excerpt: "A content model where one technical report can be found on its own and through the project it belongs to.",
    category: "Architecture", project: "The Lab", date: "Dec 7, 2026", readTime: "4 min",
    tags: ["Architecture", "Content", "React"],
    problem: "Putting every report inside a project page makes useful technical lessons difficult to discover across the whole site.",
    investigation: "A report has its own category, tags, date, and explanation, but it also needs a relationship to the project where the issue happened.",
    solution: "Model projects and reports as separate content types. Each report stores a project reference; the UI can then show global report feeds and project-specific report lists from the same data.",
    lesson: "Separate content identity from where it is displayed. It keeps navigation flexible and makes a future CMS much easier."
  }
];

export const activity = [
  { title: "Published a new investigation", detail: "CORS Issues in TradeLog", time: "Today" },
  { title: "Updated project notes", detail: "CapitalFlow dashboard", time: "2 days ago" },
  { title: "Refined a TypeScript transformation", detail: "TradeLog · Optimization", time: "4 days ago" }
];