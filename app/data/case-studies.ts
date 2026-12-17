// long-form write-ups for /projects/[slug], keyed by the slug in projects.ts;
// facts come from each project's git history and docs, without contribution stats
export type CaseStudy = {
  period: string;
  contribution: string;
  release?: string;
  problem: string[];
  features: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "study-hub": {
    contribution: "A classmate and I combined our IAS notes and graph theory app into one study tool. We expanded it across our CS courses so classmates could practice on their phones and play live quiz battles in groups of up to 30.",
    period: "Sep 2026 to now",
    release: "1.13.0",
    problem: [
      "Lecture decks and exercise sheets don't tell you whether you got the answer right. Study Hub turns each CS course this semester into problems the app can check, all in one place, and usable on a phone between classes.",
      "It started as two separate tools, a single HTML page of IAS notes and a Graph Theory app, and grew into one app for every course.",
    ],
    features: [
      "A C tracer. Paste a program and step through it line by line, with pointers drawn as arrows to what they point at. It stops on the line that reads an uninitialized variable or indexes past the end of an array, where real C would print garbage.",
      "Drills graded by running the code. The app takes each answer key from the tracer's recorded steps, so no answer is typed in by hand.",
      "A data-structure visualizer that builds lists, stacks, queues, trees, and graphs one operation at a time.",
      "Course material for Programming 1 and 2, DSA, IAS, Graph Theory, and Automata Theory, with flashcard decks, exam simulators, and a switch for exam conditions.",
      "Battle mode, where up to 30 classmates answer the same question at once and see the scores live.",
      "No account needed. Progress stays in the browser, and signing in syncs it across devices.",
    ],
  },

  chronos: {
    contribution: "I added room restrictions to the scheduler and a searchable subject filter to the faculty coverage chart. The scheduler flags a class assigned to an invalid room, even when the department used that room in the past.",
    period: "Aug 2026 to now",
    problem: [
      "DCISM builds its class schedules by hand, from spreadsheets and from what the scheduling officer remembers: which professor always takes Tuesday and Thursday mornings, which room is kept free for thesis defenses. None of it is written down, and a missed detail means a double-booked room or teacher.",
      "Chronos is our thesis. It mines the department's past schedules for those unwritten habits and uses them to guide a genetic algorithm that builds the next term's timetable, without ever letting a habit override a real conflict.",
    ],
    features: [
      "Rule mining over 2018 to 2026 schedule records, finding teacher-subject, teacher-day, teacher-time, and teacher-room patterns. Each mined rule set is versioned, and an admin reviews and activates it before the scheduler can use it.",
      "A genetic algorithm that ranks schedules by completeness first, hard conflicts second, and historical fit last, then repairs broken assignments in a fixed order.",
      "A master schedule grid, faculty roster, rooms, buildings, and subjects for setting up each term, plus a committee timetable view.",
      "Export to CSV and XLSX stays blocked while any hard conflict is unresolved.",
      "Finalized terms are archived as read-only history, which becomes input for the next round of mining.",
      "Runs on the department's own server with no cloud services, deployed from main after CI passes.",
    ],
  },

  nook: {
    contribution: "I worked on the Flutter app and the portal where café owners update their hours and menus. On mobile, I built floating map controls and a tab bar that follows your thumb as you slide between views.",
    period: "Feb 2026 to now",
    release: "1.1.3",
    problem: [
      "Nook helps people in Cebu City find cafes and keep track of the ones they've tried.",
      "Cafe owners also needed a way to keep their own listing right, and the team needed one place to review owners and moderate reviews. So Nook is three apps on one backend.",
    ],
    features: [
      "The iOS and Android app has a feed, a live map, search by tag and location, reviews, custom lists, and Been and Want to Try rankings.",
      "Cafe crawls with stamps you collect at each stop, and share cards for your crawls.",
      "Nook for Business, where owners claim their cafe and manage hours, photos, menu, tags, and reviews, with a traffic dashboard for their listing.",
      "Nook Admin, where the team reviews ownership claims, moderates reviews, and curates cafes, tags, crawls, and achievements.",
      "Sign in with Apple, and directions that open in whichever maps app you use.",
    ],
  },

  "val-residences": {
    contribution: "I built the tenant dashboard and worked on the rent collection filters. I also revised how the system calculates monthly rent and payments so landlords can compare what tenants owe with what they’ve paid.",
    period: "Jun to Jul 2025",
    problem: [
      "Running rental units means tracking listings, applications, leases, rent, and repairs. Val Residences puts the whole rental cycle in one system, from the first listing to the last bill.",
    ],
    features: [
      "Listings that prospective tenants can apply to, with the apply button hidden once a unit is occupied.",
      "Application tracking. Applicants see their status, and the landlord reviews documents and approves or rejects from one queue.",
      "Leases and move-in. Existing tenants can be added by hand and get an email to set their password.",
      "Monthly bills generated on the 1st, overdue bills flagged daily, and payment by GCash, PayMaya, or bank transfer with proof the landlord confirms.",
      "Maintenance requests that tenants file and the landlord tracks.",
      "A landlord dashboard with monthly revenue, rent collection, and financial reports, plus email alerts for new applications, bills, overdue payments, and repair requests.",
    ],
  },
};
