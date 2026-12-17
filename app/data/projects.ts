// projects metadata, newest first; the first five show on the home page
export const projects = [

  {
    number: "01",
    name: "Study Hub",
    slug: "study-hub",
    role: "Co-built, team of 2",
    year: "2026",
    img: [
      { src: "/images/projects/study-hub/visualizer.png", caption: "Linked list and C execution trace" },
      { src: "/images/projects/study-hub/battle.png", caption: "Live quiz lobby" },
      { src: "/images/projects/study-hub/graph-theory.png", caption: "Graph theory practice sets" },
      { src: "/images/projects/study-hub/landing.png", caption: "Study Hub homepage" },
    ],
    shortDesc: "Every CS course this semester turned into graded drills, a C tracer, and live quiz battles.",
    longDesc: "A study platform for USC computer science courses, used by classmates at studyhub.dcism.org. Course material becomes auto-graded practice: a C tracer that draws pointers and data structures as the program runs, a data-structure visualizer, flashcard decks, exam simulators, and a real-time Battle mode where up to 30 classmates answer the same question at once. Works without an account; progress syncs through Supabase once signed in.",
    stack: ["Next.js", "Tailwind CSS", "Supabase", "PostHog"],
    siteLink: "https://studyhub.dcism.org",
  },

  {
    number: "02",
    name: "Chronos",
    slug: "chronos",
    role: "Thesis, team",
    year: "2026",
    img: [
      { src: "/images/projects/chronos/history.png", caption: "Archive of finalized schedules" },
    ],
    shortDesc: "Our thesis: DCISM's class schedules, generated conflict-free from eight years of past timetables.",
    longDesc: "The automated class scheduler for USC's DCISM department, running at chronos.dcism.org. Association rule mining (Apriori) learns which faculty usually teach which subjects, on which days, at which times, and in which rooms from 2018 to 2026 schedule records. A genetic algorithm then builds the next term's timetable, ranking every candidate by completeness first, hard conflicts second, and historical fit last, so a familiar pattern can never excuse a double-booked room.",
    stack: ["React", "FastAPI", "PostgreSQL", "DEAP", "Mlxtend"],
    siteLink: "https://chronos.dcism.org",
  },

  {
    number: "03",
    name: "Nook",
    slug: "nook",
    role: "Mobile + web, team",
    year: "2026",
    img: [
      { src: "/images/projects/nook/landing.png", caption: "Café search by location and amenities" },
    ],
    shortDesc: "Cebu's cafe guide: a mobile app, an owner portal, and an admin panel on one Supabase backend.",
    longDesc: "A Flutter app for iOS and Android that helps people in Cebu City find and keep track of local cafes, with a browseable feed, a live map, tag- and location-based search, reviews, custom lists, and Been / Want to Try rankings. Nook for Business is the Next.js portal where owners claim their listing and manage hours, photos, menu, tags, and reviews alongside traffic analytics. Nook Admin is the internal panel for reviewing claims, moderating reviews, and curating cafes, tags, crawls, and achievements.",
    stack: ["Flutter", "Next.js", "Supabase", "MapLibre", "PostHog"],
    siteLink: "https://www.nookph.app",
  },

  {
    number: "04",
    name: "Val Residences",
    slug: "val-residences",
    role: "Full-stack, team",
    year: "2025",
    img: [
      { src: "/images/projects/val-residences/Listings.png", caption: "Rental listings and availability" },
      { src: "/images/projects/val-residences/Dashboard2.png", caption: "Landlord dashboard" },
      { src: "/images/projects/val-residences/AboutUs1.png", caption: "Property overview" },
      { src: "/images/projects/val-residences/AboutUs2.png", caption: "Amenities and location" },
    ],
    shortDesc: "A full-stack apartment management system for my classmates' family business.",
    longDesc: "A comprehensive multi-tenant rental management system that connects landlords, tenants, and prospective tenants and manages the entire rental life cycle.",
    stack: ["React", "Tailwind CSS", "Inertia.js", "Laravel", "MySQL"],
    repoLink: "https://github.com/lucerocris/IM2_val_residences",
  },
];
