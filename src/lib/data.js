export const aboutCopy = {
  headline: 'Curiosity-first builder, from pixels to infrastructure.',
  body: [
    'I enjoy crafting frontend experiences that feel precise and effortless, while engineering grounded AI systems and offline-first products underneath. I love balancing UI/UX polish with backend logic so applications are not just clean, but dependable and fast.',
    'Outside product work, I spend a lot of time building and tuning home server setups, running Minecraft servers, and automating backup workflows. I regularly experiment with Linux environments, CasaOS, Docker containers, and rclone to make systems cleaner, safer, and easier to manage.',
    'What keeps me motivated is deep exploration: understanding how systems fail, optimizing workflows, and then translating that learning into smoother interfaces and stronger architecture.',
  ],
  education: {
    institution: 'Scaler School of Technology',
    program: 'BS in Computer Science (BITS Pilani) · Class of 2029',
  },
}

export const projects = [
  {
    id: 'pacewise',
    name: 'PaceWise',
    tagline: 'Offline-first student budget & daily pacing tracker',
    description:
      'Tracks daily safe-to-spend pacing, custom budget cycles with automatic surplus/deficit rollovers, shared IOUs, and multi-payer groups across Web and Android with Supabase RLS cloud sync.',
    stack: ['React 19', 'TypeScript', 'Zustand', 'Supabase', 'Capacitor 8', 'Tailwind'],
    liveUrl: 'https://pace-wise-one.vercel.app',
    repoUrl: 'https://github.com/abhinavbharti2345/PaceWise',
    ctaLabel: 'Open Live App',
    accent: 'from-sky-500/22 to-blue-500/10',
  },
  {
    id: 'multimodal-rag',
    name: 'MultiModel RAG',
    tagline: 'Multimodal evidence pipeline for RAG-ready systems',
    description:
      'Ingests video, audio, images, and PDFs into structured, provenance-tracked evidence objects, links cross-modal relationships in a graph, and answers queries with cited multi-modal proof.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Groq LLM', 'React', 'PostgreSQL'],
    liveUrl: 'https://multi-model-rag-blush.vercel.app',
    repoUrl: 'https://github.com/abhinavbharti2345/MultiModel_RAG',
    ctaLabel: 'Open Live App',
    accent: 'from-sky-500/22 to-cyan-500/10',
  },
  {
    id: 'devtrace',
    name: 'DevTrace',
    tagline: 'Codebase intelligence & BlastRadius platform',
    description:
      'Combines deterministic TypeScript AST static analysis with grounded Gemini AI to map dependency DAGs, simulate change blast radius, pinpoint regression tests, and explore codebases in natural language.',
    stack: ['TypeScript', 'React 19', 'Node.js', 'AST Parser', 'Google Gemini', 'Vitest'],
    liveUrl: 'https://dev-trace-nine.vercel.app',
    repoUrl: 'https://github.com/abhinavbharti2345/DevTrace',
    ctaLabel: 'Open Live App',
    accent: 'from-cyan-500/24 to-sky-500/12',
  },
  {
    id: 'monsoonflow10',
    name: 'MonsoonFlow-10',
    tagline: 'Physics-aware climate digital twin & 3D multiverse',
    description:
      'A 1.30 MB (331.8K-param) neural weather model that simulates 10-day Indian monsoon rollouts and counterfactual "what-if" shocks in ~28 ms on CPU, paired with an interactive 2D Leaflet & 3D Three.js terrain UI.',
    stack: ['PyTorch', 'FastAPI', 'React', 'Three.js', 'Leaflet', 'TypeScript'],
    liveUrl: '', // TODO: add live URL
    repoUrl: 'https://github.com/abhinavbharti2345/MonsoonFlow10',
    ctaLabel: 'Open Live App',
    accent: 'from-blue-500/20 to-sky-500/10',
  },
  {
    id: 'synaptiq',
    name: 'Synaptiq',
    tagline: 'Personal Learning Intelligence System',
    description: 'AI-first Personal Learning Intelligence System that combines planning, productivity, memory, discussions, and intelligent workflows into one unified platform.',
    stack: ['React', 'TypeScript', 'Node.js', 'Docker', 'Self Hosted', 'AI Agents', 'PostgreSQL'],
    liveUrl: 'https://plis.in',
    ctaLabel: 'Explore Project →',
    accent: 'from-sky-500/22 to-cyan-500/10',
    extendedDetails: {
      features: [
        'AI Planner & Smart task management',
        'Persistent AI memory & Skill Tree system',
        'Real-time discussions & AI Notes',
        'Multiple AI assistants & Learning dashboard',
        'Modern glass UI & Responsive design'
      ],
      architecture: 'The application has evolved from a cloud-dependent prototype into a modern self-hosted platform. Highlights include a custom scalable backend, PostgreSQL database, Dockerized deployment, modern API architecture, and highly modular components.',
      ai: 'Supports multiple LLM providers through a unified AI layer, enabling future expansion without changing the application architecture.',
      highlights: [
        { icon: '🤖', title: 'AI-first Architecture' },
        { icon: '🧠', title: 'Persistent Memory' },
        { icon: '💬', title: 'Real-time Discussions' },
        { icon: '📅', title: 'Intelligent Planner' },
        { icon: '🗺️', title: 'Skill Tree Learning' },
        { icon: '⚡', title: 'Self Hosted' },
        { icon: '🐳', title: 'Docker Deployment' },
        { icon: '📱', title: 'Fully Responsive UI' }
      ]
    }
  },
  {
    id: 'daily-motivation',
    name: 'Lumora',
    tagline: 'Daily quote website for focus and positivity',
    description:
      'A clean daily quote website that serves uplifting quotes to start the day with clarity and motivation. Built for a calm reading experience with simple, distraction-free interactions.',
    stack: ['React', 'Tailwind', 'Charts', 'Local storage'],
    liveUrl: 'https://daily-motivation-dashboard-two.vercel.app/',
    ctaLabel: 'Open Dashboard',
    accent: 'from-blue-500/20 to-sky-500/10',
  },
]

export const techCategories = [
  {
    name: 'Frontend',
    techs: ['React', 'TypeScript', 'JavaScript', 'Tailwind', 'Zustand', 'Three.js'],
  },
  {
    name: 'Backend',
    techs: ['Node.js', 'Express', 'Python', 'FastAPI', 'Supabase', 'Java'],
  },
  {
    name: 'AI & Data',
    techs: ['LLMs', 'AI Agents', 'RAG', 'PyTorch', 'Qdrant', 'PostgreSQL'],
  },
  {
    name: 'Infrastructure & Mobile',
    techs: ['Docker', 'Linux', 'Self-hosting', 'Capacitor', 'Git'],
  },
]

export const expertise = [
  {
    title: 'AI Engineering',
    detail: 'Building multimodal RAG pipelines with Qdrant, grounded AST-backed AI tooling, lightweight PyTorch models, and persistent agent memory.',
  },
  {
    title: 'Frontend Engineering',
    detail: 'Crafting offline-first Web & Android apps with React, TypeScript, Zustand, and Capacitor, plus interactive 2D/3D visualizations with Three.js.',
  },
  {
    title: 'Backend & Infrastructure',
    detail: 'Architecting Node.js and FastAPI services, PostgreSQL & Supabase RLS schemas, and self-hosted Docker deployments tuned for low latency.',
  },
]

export const hobbies = [
  {
    title: 'Game On',
    copy: 'Story-driven worlds, competitive FPS matches and the occasional late-night gaming session. I enjoy both getting lost in a good game and chasing that next win.',
    icon: 'gamepad',
    into: ['Story Games', 'Valorant', 'PUBG Mobile'],
  },
  {
    title: 'Always Tinkering',
    copy: 'I love experimenting with setups, breaking things, fixing them and finding ways to make them work better. My curiosity doesn\'t really stop when I close my code editor.',
    icon: 'server',
    into: ['Linux Homelabs', 'Docker & CasaOS', 'Minecraft Servers'],
  },
  {
    title: 'Beyond the Screen',
    copy: 'There\'s more to life than a screen. I enjoy travelling, capturing moments through photography, following F1 weekends, and anything that brings out my competitive side.',
    icon: 'compass',
    into: ['Travel', 'Photography', 'Table Tennis', 'F1'],
  },
]
