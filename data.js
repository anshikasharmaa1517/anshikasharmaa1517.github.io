/* =========================================================
   EDIT ME — all your personal content lives in this file.
   Every page reads from here, so you only change things once.
   ========================================================= */
window.SITE = {
  name: "Anshika Sharma",
  tagline: "builds reliable systems with a touch of AI.",
  bio: "Software engineer working across backend systems, applied AI and open source. Previously at HackerRank, Google Summer of Code and IIT Kharagpur.",
  email: "anshikasharmaa1517@gmail.com",
  city: "India",
  timezone: "Asia/Kolkata",
  status: "Open to SDE roles",

  links: {
    github: "https://github.com/anshikasharmaa1517",
    linkedin: "https://www.linkedin.com/in/anshikasharma1517/",
    youtube: "https://www.youtube.com/@NerdyCrew",
    leetcode: "https://leetcode.com/u/anshika1517/",
    x: ""   // add your X profile link here to show it on the Updates page
  },

  work: [
    { company: "HackerRank (YC S11)", role: "Software Development Engineer Intern", start: "Jan 2026", end: "Jun 2026", url: "https://www.hackerrank.com/",
      desc: "Built a distributed feedback pipeline handling 50K+ events/day with Redis, Redlock and LLM-based classification, cutting issue-detection latency by 70%. Also shipped a Kibana analytics dashboard and an event-driven AWS Lambda support-access system." },
    { company: "Google Summer of Code · The Honeynet Project", role: "Contributor", start: "May 2025", end: "Sep 2025", url: "https://gist.github.com/anshikasharmaa1517/469367363631be9cf1c7df5e5511aa1d",
      desc: "Made deployment 80% faster with modular Docker Compose, an interactive CLI and install scripts; improved reliability and security by 40% with persistent logs, rotation and hardened containers." },
    { company: "IIT Kharagpur", role: "ML Research Intern", start: "May 2024", end: "Sep 2024", url: "",
      desc: "Built a bilingual NLP system that detects traffic incidents in English, Hindi and Hinglish posts, plus a Transformer NER pipeline with an Indian landmark gazetteer to pinpoint locations." }
  ],

  // Shown as a live "time left" countdown with a progress bar
  graduation: { start: "2025-08-01", end: "2027-06-30" },

  tools: ["Python", "TypeScript", "Java", "Go", "Ruby", "FastAPI", "Rails", "React", "Next.js", "LangChain", "LangGraph", "PostgreSQL", "Redis", "ELK", "AWS", "Docker"],

  projects: [
    { name: "MedScribe", color: "#10b981", url: "https://main.d1ow7vgijuiq1i.amplifyapp.com/", featured: true,
      desc: "AI clinical prescription assistant.",
      long: "Hinglish speech-to-text with Sarvam and LLM extraction, verified against a drug formulary by a deterministic resolver, with approved prescriptions sent over WhatsApp.",
      tags: ["LLMs", "Sarvam", "WhatsApp"] },
    { name: "Connections", color: "#3b82f6", url: "https://know-your-connection-1.onrender.com/",
      desc: "Multi-agent personal CRM on FalkorDB.",
      long: "Planner and scorer AI agents rank your LinkedIn network against a goal using multi-hop graph queries, each with a cited reason. Configurable LLM layer with auto-failover.",
      tags: ["React", "TypeScript", "FastAPI", "FalkorDB"] },
    { name: "TraceRoot AI (YC S25)", type: "oss", color: "#a855f7", url: "https://github.com/traceroot-ai/traceroot/pulls/anshikasharmaa1517",
      desc: "Open-source contributions.",
      long: "Fixed LLM cost tracking for DeepSeek and Gemini, fixed double-counted LangChain token usage in the SDK, and enabled tracing for Gemini Live sessions.",
      tags: ["Open source", "Python", "LLM observability"] },
    { name: "Cal.com", type: "oss", color: "#f97316", url: "https://github.com/calcom/cal.com/pulls?q=is%3Apr+author%3Aanshikasharmaa1517",
      desc: "Open-source contributions.",
      long: "Removed 800+ lines of dead SMS workflow strings across 38 locale files and unused env vars, in 4 merged PRs.",
      tags: ["Open source", "TypeScript"] }
  ],

  /* ---------- Latest posts ----------
     X & LinkedIn: when you post, copy the post's link and paste it into postUrl.
       The real post then shows on the Updates page. Leave "" to hide X.
     YouTube: updates by itself (a GitHub Action refreshes latest.json every 3 hours).
     ------------------------------------ */
  x: { postUrl: "" },          // e.g. "https://x.com/yourhandle/status/1234567890"
  linkedin: {
    postUrl: "",               // e.g. "https://www.linkedin.com/posts/anshikasharma1517_...-activity-7123456789012345678-abcd"
    url: "https://www.linkedin.com/in/anshikasharma1517/"
  },
  youtube: {
    channelId: "UCsStW12Qp8nF1jiJDd6ZZXg",
    // fallback until latest.json loads:
    videoId: "", title: "NERDY CREW", date: "YouTube channel", views: "210K+ views"
  }
};
