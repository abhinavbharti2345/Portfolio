export const aboutCopy = {
  headline: 'Curiosity-first builder, from pixels to infrastructure.',
  body: [
    'I enjoy crafting frontend experiences that feel precise and effortless, but I am equally driven by what happens underneath. I love balancing UI/UX polish with backend logic so products are not just beautiful, but dependable and fast.',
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
    id: 'cage-game',
    name: 'Cage Game',
    tagline: 'Collaborative 2D game experience',
    description:
      'A tight, arcade-inspired 2D game shaped by iteration and pair work. Focus on feel: responsive controls, readable motion, and punchy feedback.',
    stack: ['JavaScript', 'Canvas API', 'Game loop', 'Collaboration'],
    liveUrl: 'https://cage-game.vercel.app/',
    ctaLabel: 'Open Game',
    accent: 'from-cyan-500/24 to-sky-500/12',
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
    techs: ['React', 'TypeScript', 'JavaScript'],
  },
  {
    name: 'Backend',
    techs: ['Node.js', 'Express', 'Python', 'Java'],
  },
  {
    name: 'AI & Data',
    techs: ['LLMs', 'AI Agents', 'PostgreSQL'],
  },
  {
    name: 'Infrastructure',
    techs: ['Docker', 'Linux', 'Self-hosting', 'Git'],
  },
]

export const expertise = [
  {
    title: 'AI Engineering',
    detail: 'Integrating multiple LLM providers, building intelligent agents, and crafting persistent AI memory workflows.',
  },
  {
    title: 'Frontend Engineering',
    detail: 'Designing responsive glassmorphic UIs with React and TypeScript, focusing on performance and calm interaction.',
  },
  {
    title: 'Backend & Infrastructure',
    detail: 'Architecting scalable Node.js APIs, designing PostgreSQL schemas, and managing self-hosted Docker deployments.',
  },
]

export const hobbies = [
  {
    title: 'Gaming',
    copy: 'Story-driven worlds and sharp FPS sessions—great design lessons in pacing and feedback.',
    icon: 'gamepad',
  },
  {
    title: 'UI/UX craft',
    copy: 'Studying interfaces everywhere: airports, consoles, dashboards. Always chasing clarity.',
    icon: 'layout',
  },
  {
    title: 'Creative builds',
    copy: 'Side projects that mix code, visuals, and play—where ideas get room to breathe.',
    icon: 'spark',
  },
]
