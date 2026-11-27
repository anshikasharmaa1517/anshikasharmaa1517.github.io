/* =========================================================
   EDIT ME — all your personal content lives in this file.
   Every page reads from here, so you only change things once.
   ========================================================= */
window.SITE = {
  name: "Your Name",
  tagline: "builds calm, useful software.",
  bio: "Engineer working across product, frontend and AI. I like small teams, fast feedback and interfaces that get out of the way.",
  email: "you@example.com",
  city: "New Delhi, India",
  timezone: "Asia/Kolkata",
  status: "Available for new work",
  currently: { label: "Building", text: "Project Alpha" },

  links: {
    github: "https://github.com/yourhandle",
    x: "https://x.com/yourhandle",
    linkedin: "https://www.linkedin.com/in/yourname",
    youtube: "https://www.youtube.com/@yourchannel"
  },

  work: [
    { company: "Company One", role: "Software Engineer", start: "2025", end: "now", url: "#",
      desc: "Building the core product end to end — from API design to the interface customers use every day." },
    { company: "Company Two", role: "Frontend Engineer", start: "2024", end: "2025", url: "#",
      desc: "Rebuilt the dashboard in React and cut page load time in half." },
    { company: "Company Three", role: "Engineering Intern", start: "2023", end: "2024", url: "#",
      desc: "Shipped internal tools used by the ops team and learned how real software gets made." }
  ],

  education: [
    { school: "Your University", degree: "B.Tech, Computer Science", start: "2021", end: "2025" }
  ],

  tools: ["TypeScript", "React", "Next.js", "Node", "Python", "Postgres", "Tailwind", "AWS", "Docker", "Figma"],

  projects: [
    { name: "Project Alpha", color: "#3b82f6", url: "#", featured: true,
      desc: "One line on what it does.",
      long: "A longer description: the problem, what you built, and one result worth bragging about (users, stars, revenue).",
      tags: ["Next.js", "Postgres"] },
    { name: "Project Beta", color: "#f97316", url: "#",
      desc: "Another thing you shipped.",
      long: "What it is, who it's for, and what you learned building it.",
      tags: ["Python", "LLMs"] },
    { name: "Project Gamma", color: "#a855f7", url: "#",
      desc: "Side project or experiment.",
      long: "A weekend experiment that turned into something people actually use.",
      tags: ["React", "Canvas"] },
    { name: "Project Delta", color: "#10b981", url: "#",
      desc: "Open-source contribution.",
      long: "A library or tool you maintain or contributed meaningfully to.",
      tags: ["TypeScript", "OSS"] }
  ],

  /* Latest posts — paste in your newest ones when you post */
  x: {
    handle: "yourhandle",
    url: "https://x.com/yourhandle",
    text: "Shipped a tiny side project this weekend.\n\nTurns out the hardest part wasn't the code — it was deciding what NOT to build.",
    date: "Nov 24, 2026", likes: 142, reposts: 18, replies: 23
  },
  linkedin: {
    url: "https://www.linkedin.com/in/yourname",
    text: "Excited to share that I've joined Company One as a Software Engineer! Grateful to everyone who helped along the way — here's what I learned during the search.",
    date: "Nov 12, 2026", reactions: 312
  },
  youtube: {
    videoId: "",    // e.g. "dQw4w9WgXcQ" → real thumbnail + inline player
    channelId: "",  // e.g. "UCxxxx…" → with no videoId, plays your newest upload automatically
    title: "Building a portfolio in one evening",
    date: "Nov 20, 2026", views: "1.2K views"
  }
};
