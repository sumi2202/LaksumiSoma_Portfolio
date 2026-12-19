import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI environment variable.");
  console.error("Run with: MONGODB_URI=\"your-connection-string\" node scripts/seed.js");
  process.exit(1);
}

const experiences = [
  {
    order: 1,
    role: "Full Stack Developer",
    company: "Career Advance Inc.",
    startDate: "Jun 2025",
    endDate: "Jun 2026",
    bullets: [
      "Built AI hiring tools for employers: AI job posting, candidate matching, resume screening and interview assessment.",
      "Built the backend (Node.js + Express) for logins, profiles, job postings, applications and employer dashboards.",
      "Built responsive React + TypeScript pages that work well on desktop and mobile.",
      "Helped launch CareerAdvance.com and shipped new features.",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express", "AI/LLM APIs"],
  },
  {
    order: 2,
    role: "Underwriting Operations Assistant",
    company: "TD Insurance",
    startDate: "May 2024",
    endDate: "Aug 2024",
    bullets: [
      "Checked and corrected high-volume insurance policy data in Guidewire and SharePoint.",
      "Found errors and unusual patterns in the data to help underwriters make decisions.",
      "Documented workflows and suggested process improvements with the team.",
    ],
    tech: ["Guidewire", "SharePoint", "Data Validation"],
  },
  {
    order: 3,
    role: "Full Stack Developer Intern",
    company: "1Courier Inc.",
    startDate: "May 2023",
    endDate: "Aug 2023",
    bullets: [
      "Built features for a delivery management platform: orders, dispatching, live tracking and invoicing.",
      "Wrote REST APIs in Go and built web screens in Angular + TypeScript for dispatchers, drivers and customers.",
      "Worked on services running on AWS.",
    ],
    tech: ["Go", "Angular", "TypeScript", "AWS"],
  },
];

const skills = [
  {
    order: 1,
    title: "Languages",
    stack: ["TypeScript", "JavaScript", "Python", "Go", "Java", "C++", "HTML/CSS"],
  },
  {
    order: 2,
    title: "Frontend",
    stack: ["React", "Next.js", "Angular", "Tailwind CSS", "Electron.js"],
  },
  {
    order: 3,
    title: "Backend & Data",
    stack: [
      "Node.js",
      "Express",
      "Flask",
      "REST APIs",
      "Socket.IO",
      "Supabase",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    order: 4,
    title: "AI / Machine Learning",
    stack: [
      "LLMs (Groq, LLaMA)",
      "Generative AI",
      "scikit-learn",
      "XGBoost",
      "Pandas",
      "NumPy",
    ],
  },
  {
    order: 5,
    title: "Cloud & DevOps",
    stack: [
      "Docker",
      "AWS",
      "Microsoft Azure (AZ-900 certified)",
      "GitHub Actions",
      "Vercel",
    ],
  },
  {
    order: 6,
    title: "Also used",
    stack: ["Flutter", "Spring Boot"],
  },
];

// Matches existing project documents by title without overwriting github, video, images, badge, stack, or order.
// You can also add `liveUrl: "https://..."` to any entry below to show a "Live Demo →" button.
const projectUpdates = [
  {
    label: "Automated Penetration Testing",
    filter: { title: /penetration|pentest/i },
    set: {
      role: "My role: Built the Flask web application, managed the MongoDB database, and integrated the Kali Linux scripts into the web app.",
    },
  },
  {
    label: "AI Meal Planner for PCOS & Diabetes",
    filter: { title: /meal planner|pcos/i },
    set: {
      description:
        "An AI meal planner that turns chat with LLaMA 3.3 70B into saveable recipes with ingredients, steps and macros. Supabase auth and row-level security keep each user's plans private.",
    },
  },
  {
    label: "Discord Bot for Notion Reminders",
    filter: { title: /discord|notion/i },
    set: {
      description:
        "A Python bot that watches my Notion course tracker and posts Discord reminders (2 days ahead for assignments, 7 for exams), and flags edits as corrections instead of duplicates. Runs on a schedule with GitHub Actions.",
    },
  },
  {
    label: "Tesla Stock Trading Simulation",
    filter: { title: /tesla|stock/i },
    set: {
      description:
        "Trained an XGBoost model on Tesla price data and built a trading strategy around it, backtested on a $10K simulated portfolio against a buy-and-hold baseline. [I'll add test-period return / validation method]",
    },
  },
];

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db("portfolio");

    // 1. Replace experiences collection (idempotent re-seed)
    const expCol = db.collection("experiences");
    await expCol.deleteMany({});
    await expCol.insertMany(experiences);
    console.log(`Seeded ${experiences.length} experience documents.`);

    // 2. Replace skills collection (idempotent re-seed)
    const skillsCol = db.collection("skills");
    await skillsCol.deleteMany({});
    await skillsCol.insertMany(skills);
    console.log(`Seeded ${skills.length} skill categories.`);

    // 3. Patch existing project documents in place
    const projectsCol = db.collection("projects");
    let missed = 0;
    for (const update of projectUpdates) {
      const result = await projectsCol.updateOne(update.filter, { $set: update.set });
      if (result.matchedCount === 0) {
        missed++;
        console.warn(`WARNING: No project matched "${update.label}" (${update.filter.title}).`);
      } else {
        console.log(
          `Updated project "${update.label}" (matched: ${result.matchedCount}, modified: ${result.modifiedCount}).`
        );
      }
    }

    if (missed > 0) {
      const existing = await projectsCol.find({}, { projection: { title: 1 } }).toArray();
      console.log(
        "Existing project titles:",
        existing.map((p) => p.title)
      );
    }

    console.log("Done.");
  } finally {
    await client.close();
  }
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
