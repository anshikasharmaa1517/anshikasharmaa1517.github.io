/* =========================================================
   EDIT ME — all your personal content lives in this file.
   Every page reads from here, so you only change things once.
   ========================================================= */
window.SITE = {
  name: "Anshika Sharma",
  tagline: "Building reliable systems with a touch of AI.",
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
    x: "https://x.com/anaiii_1517"
  },

  // logo: the website whose icon is shown next to the name
  work: [
    { company: "HackerRank (YC S11)", logo: "hackerrank.com", role: "Software Development Engineer Intern", start: "Jan 2026", end: "Jun 2026", url: "https://www.hackerrank.com/",
      desc: "Built a distributed feedback pipeline handling 50K+ events/day with Redis, Redlock and LLM-based classification, cutting issue-detection latency by 70%. Also shipped a Kibana analytics dashboard and an event-driven AWS Lambda support-access system." },
    { company: "Google Summer of Code · The Honeynet Project", logo: "summerofcode.withgoogle.com", role: "Contributor", start: "May 2025", end: "Sep 2025", url: "https://gist.github.com/anshikasharmaa1517/469367363631be9cf1c7df5e5511aa1d",
      desc: "Made deployment 80% faster with modular Docker Compose, an interactive CLI and install scripts; improved reliability and security by 40% with persistent logs, rotation and hardened containers." },
    { company: "IIT Kharagpur", logo: "iitkgp.ac.in", role: "ML Research Intern", start: "May 2024", end: "Sep 2024", url: "",
      desc: "Built a bilingual NLP system that detects traffic incidents in English, Hindi and Hinglish posts, plus a Transformer NER pipeline with an Indian landmark gazetteer to pinpoint locations." }
  ],

  // live "months left in college" bar on the home page
  graduation: { college: "Manipal University Jaipur", start: "2025-08-01", end: "2027-06-30" },

  tools: ["Python", "TypeScript", "Java", "Go", "Ruby", "FastAPI", "Rails", "React", "Next.js", "LangChain", "LangGraph", "PostgreSQL", "Redis", "ELK", "AWS", "Docker"],

  projects: [
    { name: "MedScribe", url: "https://main.d1ow7vgijuiq1i.amplifyapp.com/",
      desc: "Hinglish speech-to-text with Sarvam and LLM extraction, verified against a drug formulary by a deterministic resolver, with approved prescriptions sent over WhatsApp.",
      tags: ["LLMs", "Sarvam", "WhatsApp"] },
    { name: "Connections", url: "https://know-your-connection-1.onrender.com/",
      desc: "Planner and scorer AI agents rank your LinkedIn network against a goal using multi-hop graph queries, each with a cited reason. Configurable LLM layer with auto-failover.",
      tags: ["React", "TypeScript", "FastAPI", "FalkorDB"] }
  ],

  // Open Source page: merged PRs to other people's repos are fetched live from GitHub.
  // summary: what you did there, shown in the "What I did" dropdown (repos without one
  //          still appear, with just their PR list). exclude: repos to hide.
  opensource: {
    username: "anshikasharmaa1517",
    exclude: ["Manraj-Mann/bitcoding"],
    summary: {
      "honeynet/DICOMHawk": "My Google Summer of Code 2025 project. Made deployment about 80% faster with Docker profiles and an interactive CLI setup, rebuilt logging around file-based storage with automatic rotation, hardened the containers to run as non-root, and added real institution data from OpenStreetMap.",
      "calcom/cal.diy": "Cleaned up dead code across the app: removed 800+ lines of unused SMS workflow strings from 38 translation files, plus leftover Twilio and support-chat environment variables.",
      "traceroot-ai/traceroot": "Fixed LLM cost tracking: updated DeepSeek and Gemini pricing, made model-name matching pick the right price row, and added pricing for Gemini Live."
    }
  },

  /* YouTube updates by itself: a GitHub Action refreshes latest.json every 3 hours */
  youtube: {
    channelId: "UCsStW12Qp8nF1jiJDd6ZZXg",
    // shown until latest.json loads
    videoId: "", title: "NERDY CREW", date: "YouTube channel", views: ""
  }
};
