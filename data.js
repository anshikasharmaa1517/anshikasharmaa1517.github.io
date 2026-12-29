/* =========================================================
   EDIT ME — all your personal content lives in this file.
   Every page reads from here, so you only change things once.
   ========================================================= */
window.SITE = {
  name: "Anshika Sharma",
  bio: "Software engineer working across backend systems, applied AI and open source. Previously at HackerRank, Google Summer of Code and IIT Kharagpur.",
  email: "anshikasharmaa1517@gmail.com",
  city: "India",
  timezone: "Asia/Kolkata",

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
      tags: ["React", "TypeScript", "FastAPI", "FalkorDB"] },
    { name: "PaperWeight", url: "https://paper-weight.vercel.app",
      desc: "Resume review platform where job seekers upload a resume, find reviewers from the industry, chat with them in real time and track their feedback and scores.",
      tags: ["Next.js", "TypeScript", "Supabase"] },
    { name: "Found", url: "https://github.com/anshikasharmaa1517/found",
      desc: "Disaster-response platform that keeps every report tied to its source, alerts families when something new is reported, and uses an AI agent to trace where each report came from.",
      tags: ["Python", "AWS CDK", "Bedrock", "DynamoDB"] },
    { name: "Relay", url: "https://github.com/anshikasharmaa1517/voice",
      desc: "Helps people with aphasia speak on calls. It turns a syllable or broken phrase into complete sentences they can tap to say aloud, and can set reminders or send documents for them.",
      tags: ["Python", "React", "TypeScript", "Strands Agents"] },
    { name: "Agent Trust", url: "https://github.com/anshikasharmaa1517/Agent-Trust",
      desc: "Safety layer between AI agents and payment APIs. Fixed rules check every payment, risky ones wait for a person to approve, and each decision leaves a hashed audit record.",
      tags: ["Python", "Streamlit", "Razorpay"] },
    { name: "SourceSense", url: "https://github.com/anshikasharmaa1517/Connector",
      desc: "Elasticsearch connector for Atlan that pulls out cluster, index and field details and turns them into catalog-ready metadata.",
      tags: ["Python", "Elasticsearch", "Temporal", "Atlan SDK"] }
  ],

  // Open Source page: merged PRs to other people's repos are fetched live from GitHub.
  // summary: what you did there, shown when the repo's row is opened (repos without one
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
