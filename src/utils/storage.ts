import type { Compartment, VideoItem, Collection, ThemeMode } from '../types';

const COMPARTMENTS_KEY = 'watchdesk_drawers_v2';
const VIDEOS_KEY = 'watchdesk_videos_v2';
const COLLECTIONS_KEY = 'watchdesk_collections_v2';
const THEME_KEY = 'watchdesk_theme_v2';

export const DEFAULT_COLLECTIONS: Collection[] = [
  { id: 'col-ai', name: 'AI & tools', color: '#94A3B8' },
  { id: 'col-dev', name: 'Development', color: '#F59E0B' },
  { id: 'col-design', name: 'Design', color: '#3B82F6' },
  { id: 'col-learning', name: 'Personal learning', color: '#EC4899' },
];

export const DEFAULT_COMPARTMENTS: Compartment[] = [
  {
    id: 'drawer-claude',
    name: 'Claude',
    category: 'AI ASSISTANT',
    collection: 'AI & tools',
    description: 'A curated shelf of Claude tutorials, workflows, prompting and projects.',
    accentColor: '#D97706', // Terracotta orange
    orderNumber: '01',
    createdAt: Date.now() - 86400000 * 8,
  },
  {
    id: 'drawer-chatgpt',
    name: 'ChatGPT',
    category: 'AI ASSISTANT',
    collection: 'AI & tools',
    description: 'Custom GPTs, Advanced Data Analysis, plugins, reasoning models and workflows.',
    accentColor: '#0D9488', // Teal
    orderNumber: '02',
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: 'drawer-ai-agents',
    name: 'AI Agents',
    category: 'AUTOMATION',
    collection: 'AI & tools',
    description: 'Autonomous workflows, LangGraph, CrewAI, AutoGen, and tool calling frameworks.',
    accentColor: '#3B82F6', // Blue
    orderNumber: '03',
    createdAt: Date.now() - 86400000 * 6,
  },
  {
    id: 'drawer-web-dev',
    name: 'Web Development',
    category: 'BUILD & SHIP',
    collection: 'Development',
    description: 'Full-stack engineering, React, TypeScript, Tailwind, Next.js, and APIs.',
    accentColor: '#EAB308', // Amber/Yellow
    orderNumber: '04',
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'drawer-figma-ui',
    name: 'Figma & UI',
    category: 'DESIGN',
    collection: 'Design',
    description: 'Interface design systems, micro-interactions, components and typography.',
    accentColor: '#F43F5E', // Pink/Coral
    orderNumber: '05',
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'drawer-python',
    name: 'Python',
    category: 'PROGRAMMING',
    collection: 'Development',
    description: 'Data engineering, backend services, FastAPI, scripting and performance.',
    accentColor: '#10B981', // Emerald green
    orderNumber: '06',
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'drawer-cloud-devops',
    name: 'Cloud & DevOps',
    category: 'INFRASTRUCTURE',
    collection: 'Development',
    description: 'Docker containers, Kubernetes, CI/CD pipelines, AWS and observability.',
    accentColor: '#8B5CF6', // Violet
    orderNumber: '07',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'drawer-ideas-research',
    name: 'Ideas & Research',
    category: 'DISCOVERY',
    collection: 'Personal learning',
    description: 'Technical breakthroughs, essays, product psychology, and long-term bets.',
    accentColor: '#F97316', // Orange
    orderNumber: '08',
    createdAt: Date.now() - 86400000 * 1,
  },
];

export const DEFAULT_VIDEOS: VideoItem[] = [
  // --- Drawer 01: Claude (6 videos, 5 pending, 1 done) ---
  {
    id: 'v-claude-1',
    youtubeId: 'b-sB1i6eN5c',
    youtubeUrl: 'https://www.youtube.com/watch?v=b-sB1i6eN5c',
    title: "Claude Code: Complete Beginner's Guide",
    subtitle: 'Build your first real project from the terminal',
    channelTitle: 'Anthropic',
    thumbnailUrl: 'https://img.youtube.com/vi/b-sB1i6eN5c/hqdefault.jpg',
    drawerId: 'drawer-claude',
    priority: 'high',
    status: 'pending',
    duration: '40:15',
    addedAt: Date.now() - 86400000 * 1,
    notes: 'Follow the terminal setup and key command flags.',
  },
  {
    id: 'v-claude-2',
    youtubeId: 'u16_2iHqgX4',
    youtubeUrl: 'https://www.youtube.com/watch?v=u16_2iHqgX4',
    title: 'Claude Projects: Workspaces & Context',
    subtitle: 'Organize instructions, files and reusable knowledge',
    channelTitle: 'AI Engineering',
    thumbnailUrl: 'https://img.youtube.com/vi/u16_2iHqgX4/hqdefault.jpg',
    drawerId: 'drawer-claude',
    priority: 'high',
    status: 'pending',
    duration: '26:40',
    addedAt: Date.now() - 86400000 * 2,
    notes: 'Setting up custom instructions for project-wide standards.',
  },
  {
    id: 'v-claude-3',
    youtubeId: 'V_wM53zP71o',
    youtubeUrl: 'https://www.youtube.com/watch?v=V_wM53zP71o',
    title: 'Mastering Artifacts in Claude',
    subtitle: 'Create interactive tools without heavy setup',
    channelTitle: 'Prompting Hub',
    thumbnailUrl: 'https://img.youtube.com/vi/V_wM53zP71o/hqdefault.jpg',
    drawerId: 'drawer-claude',
    priority: 'medium',
    status: 'pending',
    duration: '18:14',
    addedAt: Date.now() - 86400000 * 3,
    notes: 'React and SVG live rendering tricks.',
  },
  {
    id: 'v-claude-4',
    youtubeId: 'kCc8FmEb1nY',
    youtubeUrl: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
    title: 'Building AI Agents with Claude',
    subtitle: 'Tools, orchestration and reliable task execution',
    channelTitle: 'Anthropic Labs',
    thumbnailUrl: 'https://img.youtube.com/vi/kCc8FmEb1nY/hqdefault.jpg',
    drawerId: 'drawer-claude',
    priority: 'medium',
    status: 'pending',
    duration: '34:50',
    addedAt: Date.now() - 86400000 * 4,
    notes: 'State machine evaluation pattern.',
  },
  {
    id: 'v-claude-5',
    youtubeId: '808eZ_3YV0g',
    youtubeUrl: 'https://www.youtube.com/watch?v=808eZ_3YV0g',
    title: 'Prompt Engineering: Practical Patterns',
    subtitle: 'Improve outputs with structured instructions',
    channelTitle: 'Prompt Architecture',
    thumbnailUrl: 'https://img.youtube.com/vi/808eZ_3YV0g/hqdefault.jpg',
    drawerId: 'drawer-claude',
    priority: 'low',
    status: 'completed',
    duration: '15:10',
    addedAt: Date.now() - 86400000 * 5,
    completedAt: Date.now() - 86400000 * 1,
    notes: 'Role prompting + XML tags <context> format.',
  },
  {
    id: 'v-claude-6',
    youtubeId: 'i_Q0p_d_k8E',
    youtubeUrl: 'https://www.youtube.com/watch?v=i_Q0p_d_k8E',
    title: 'Model Context Protocol (MCP) in Action',
    subtitle: 'Connecting Claude to local files, GitHub and PostgreSQL',
    channelTitle: 'Developer Core',
    thumbnailUrl: 'https://img.youtube.com/vi/i_Q0p_d_k8E/hqdefault.jpg',
    drawerId: 'drawer-claude',
    priority: 'high',
    status: 'pending',
    duration: '28:30',
    addedAt: Date.now() - 86400000 * 6,
  },

  // --- Drawer 02: ChatGPT (5 videos, 4 pending, 1 completed) ---
  {
    id: 'v-gpt-1',
    youtubeId: 'bUHFg8CZFCA',
    youtubeUrl: 'https://www.youtube.com/watch?v=bUHFg8CZFCA',
    title: 'OpenAI o3 and Reasoning Models Architecture',
    subtitle: 'Chain-of-thought at inference time and test-time compute',
    channelTitle: 'AI Explained',
    thumbnailUrl: 'https://img.youtube.com/vi/bUHFg8CZFCA/hqdefault.jpg',
    drawerId: 'drawer-chatgpt',
    priority: 'high',
    status: 'pending',
    duration: '22:15',
    addedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'v-gpt-2',
    youtubeId: 'dQw4w9WgXcQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    title: 'Building Custom GPTs for Production Workflows',
    subtitle: 'Configuring API actions, schema validation and auth',
    channelTitle: 'OpenAI Dev',
    thumbnailUrl: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    drawerId: 'drawer-chatgpt',
    priority: 'medium',
    status: 'pending',
    duration: '19:40',
    addedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'v-gpt-3',
    youtubeId: 'b-sB1i6eN5c',
    youtubeUrl: 'https://www.youtube.com/watch?v=b-sB1i6eN5c',
    title: 'Advanced Data Analysis with Python in ChatGPT',
    subtitle: 'Automating Excel cleanups and data visualizations',
    channelTitle: 'Analytics Hub',
    thumbnailUrl: 'https://img.youtube.com/vi/b-sB1i6eN5c/hqdefault.jpg',
    drawerId: 'drawer-chatgpt',
    priority: 'medium',
    status: 'pending',
    duration: '14:20',
    addedAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'v-gpt-4',
    youtubeId: 'u16_2iHqgX4',
    youtubeUrl: 'https://www.youtube.com/watch?v=u16_2iHqgX4',
    title: 'ChatGPT Voice Mode: Real-time Audio Latency',
    subtitle: 'WebRTC and native speech-to-speech tokens',
    channelTitle: 'AI Tech Talks',
    thumbnailUrl: 'https://img.youtube.com/vi/u16_2iHqgX4/hqdefault.jpg',
    drawerId: 'drawer-chatgpt',
    priority: 'low',
    status: 'pending',
    duration: '12:05',
    addedAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'v-gpt-5',
    youtubeId: 'V_wM53zP71o',
    youtubeUrl: 'https://www.youtube.com/watch?v=V_wM53zP71o',
    title: 'Function Calling Masterclass',
    subtitle: 'Structured JSON outputs and error recovery',
    channelTitle: 'Dev Mastery',
    thumbnailUrl: 'https://img.youtube.com/vi/V_wM53zP71o/hqdefault.jpg',
    drawerId: 'drawer-chatgpt',
    priority: 'medium',
    status: 'completed',
    duration: '25:10',
    addedAt: Date.now() - 86400000 * 6,
    completedAt: Date.now() - 86400000 * 2,
  },

  // --- Drawer 03: AI Agents (4 videos, 3 pending, 1 completed) ---
  {
    id: 'v-agents-1',
    youtubeId: 'kCc8FmEb1nY',
    youtubeUrl: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
    title: 'LangGraph from Scratch: Cyclic Workflows',
    subtitle: 'Managing stateful agent loops and human-in-the-loop',
    channelTitle: 'LangChain',
    thumbnailUrl: 'https://img.youtube.com/vi/kCc8FmEb1nY/hqdefault.jpg',
    drawerId: 'drawer-ai-agents',
    priority: 'high',
    status: 'pending',
    duration: '31:25',
    addedAt: Date.now() - 86400000 * 1,
  },
  {
    id: 'v-agents-2',
    youtubeId: 'i_Q0p_d_k8E',
    youtubeUrl: 'https://www.youtube.com/watch?v=i_Q0p_d_k8E',
    title: 'Multi-Agent Systems: CrewAI vs AutoGen',
    subtitle: 'Role-based delegation and inter-agent communication',
    channelTitle: 'Agent Architect',
    thumbnailUrl: 'https://img.youtube.com/vi/i_Q0p_d_k8E/hqdefault.jpg',
    drawerId: 'drawer-ai-agents',
    priority: 'high',
    status: 'pending',
    duration: '27:50',
    addedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'v-agents-3',
    youtubeId: '808eZ_3YV0g',
    youtubeUrl: 'https://www.youtube.com/watch?v=808eZ_3YV0g',
    title: 'Autonomous Coding Agents: Architecture Deep Dive',
    subtitle: 'Sandboxing shell commands and AST parsing loops',
    channelTitle: 'System Code',
    thumbnailUrl: 'https://img.youtube.com/vi/808eZ_3YV0g/hqdefault.jpg',
    drawerId: 'drawer-ai-agents',
    priority: 'medium',
    status: 'pending',
    duration: '29:40',
    addedAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'v-agents-4',
    youtubeId: 'bUHFg8CZFCA',
    youtubeUrl: 'https://www.youtube.com/watch?v=bUHFg8CZFCA',
    title: 'Tool Use & Function Calling Benchmarks',
    subtitle: 'Measuring tool accuracy across models',
    channelTitle: 'Benchmarks AI',
    thumbnailUrl: 'https://img.youtube.com/vi/bUHFg8CZFCA/hqdefault.jpg',
    drawerId: 'drawer-ai-agents',
    priority: 'low',
    status: 'completed',
    duration: '16:15',
    addedAt: Date.now() - 86400000 * 6,
    completedAt: Date.now() - 86400000 * 3,
  },

  // --- Drawer 04: Web Development (7 videos, 5 pending, 2 completed) ---
  {
    id: 'v-web-1',
    youtubeId: 'b-sB1i6eN5c',
    youtubeUrl: 'https://www.youtube.com/watch?v=b-sB1i6eN5c',
    title: 'Full-Stack React 19 & Server Components',
    subtitle: 'Action hooks, useTransition and optimistic UI',
    channelTitle: 'Jack Herrington',
    thumbnailUrl: 'https://img.youtube.com/vi/b-sB1i6eN5c/hqdefault.jpg',
    drawerId: 'drawer-web-dev',
    priority: 'high',
    status: 'pending',
    duration: '35:10',
    addedAt: Date.now() - 86400000 * 1,
  },
  {
    id: 'v-web-2',
    youtubeId: 'u16_2iHqgX4',
    youtubeUrl: 'https://www.youtube.com/watch?v=u16_2iHqgX4',
    title: 'Tailwind CSS v4: Everything New Explained',
    subtitle: 'CSS-first configuration and lightning performance',
    channelTitle: 'Tailwind Labs',
    thumbnailUrl: 'https://img.youtube.com/vi/u16_2iHqgX4/hqdefault.jpg',
    drawerId: 'drawer-web-dev',
    priority: 'high',
    status: 'pending',
    duration: '21:40',
    addedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'v-web-3',
    youtubeId: 'V_wM53zP71o',
    youtubeUrl: 'https://www.youtube.com/watch?v=V_wM53zP71o',
    title: 'Building Resilient Microfrontends with Vite',
    subtitle: 'Module federation and runtime asset isolation',
    channelTitle: 'Frontend Master',
    thumbnailUrl: 'https://img.youtube.com/vi/V_wM53zP71o/hqdefault.jpg',
    drawerId: 'drawer-web-dev',
    priority: 'medium',
    status: 'pending',
    duration: '28:15',
    addedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'v-web-4',
    youtubeId: 'kCc8FmEb1nY',
    youtubeUrl: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
    title: 'TypeScript 5.x Advanced Type Gymnastics',
    subtitle: 'Template literal types and conditional inference',
    channelTitle: 'Matt Pocock',
    thumbnailUrl: 'https://img.youtube.com/vi/kCc8FmEb1nY/hqdefault.jpg',
    drawerId: 'drawer-web-dev',
    priority: 'medium',
    status: 'pending',
    duration: '18:50',
    addedAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'v-web-5',
    youtubeId: '808eZ_3YV0g',
    youtubeUrl: 'https://www.youtube.com/watch?v=808eZ_3YV0g',
    title: 'Clean Architecture in Modern Node.js APIs',
    subtitle: 'Domain-driven design and dependency injection',
    channelTitle: 'Web Architect',
    thumbnailUrl: 'https://img.youtube.com/vi/808eZ_3YV0g/hqdefault.jpg',
    drawerId: 'drawer-web-dev',
    priority: 'low',
    status: 'pending',
    duration: '24:30',
    addedAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'v-web-6',
    youtubeId: 'i_Q0p_d_k8E',
    youtubeUrl: 'https://www.youtube.com/watch?v=i_Q0p_d_k8E',
    title: 'Next.js App Router Caching Deep Dive',
    subtitle: 'Request memoization vs Data Cache vs Full Route Cache',
    channelTitle: 'Vercel Devs',
    thumbnailUrl: 'https://img.youtube.com/vi/i_Q0p_d_k8E/hqdefault.jpg',
    drawerId: 'drawer-web-dev',
    priority: 'high',
    status: 'completed',
    duration: '32:10',
    addedAt: Date.now() - 86400000 * 6,
    completedAt: Date.now() - 86400000 * 1,
  },
  {
    id: 'v-web-7',
    youtubeId: 'bUHFg8CZFCA',
    youtubeUrl: 'https://www.youtube.com/watch?v=bUHFg8CZFCA',
    title: 'Modern CSS Grid & Flexbox Masterclass',
    subtitle: 'Subgrid, container queries and responsive layouts',
    channelTitle: 'Kevin Powell',
    thumbnailUrl: 'https://img.youtube.com/vi/bUHFg8CZFCA/hqdefault.jpg',
    drawerId: 'drawer-web-dev',
    priority: 'medium',
    status: 'completed',
    duration: '20:15',
    addedAt: Date.now() - 86400000 * 7,
    completedAt: Date.now() - 86400000 * 2,
  },

  // --- Drawer 05: Figma & UI (3 videos, 2 pending, 1 completed) ---
  {
    id: 'v-figma-1',
    youtubeId: 'b-sB1i6eN5c',
    youtubeUrl: 'https://www.youtube.com/watch?v=b-sB1i6eN5c',
    title: 'Figma Auto-Layout 5 & Variables Guide',
    subtitle: 'Design tokens, mode switching and dynamic sizing',
    channelTitle: 'Figma Official',
    thumbnailUrl: 'https://img.youtube.com/vi/b-sB1i6eN5c/hqdefault.jpg',
    drawerId: 'drawer-figma-ui',
    priority: 'high',
    status: 'pending',
    duration: '23:45',
    addedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'v-figma-2',
    youtubeId: 'u16_2iHqgX4',
    youtubeUrl: 'https://www.youtube.com/watch?v=u16_2iHqgX4',
    title: 'Micro-Interactions in UI Design',
    subtitle: 'Crafting delightful animations that feel tangible',
    channelTitle: 'Design Sense',
    thumbnailUrl: 'https://img.youtube.com/vi/u16_2iHqgX4/hqdefault.jpg',
    drawerId: 'drawer-figma-ui',
    priority: 'medium',
    status: 'pending',
    duration: '17:30',
    addedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'v-figma-3',
    youtubeId: 'V_wM53zP71o',
    youtubeUrl: 'https://www.youtube.com/watch?v=V_wM53zP71o',
    title: 'Typography & Visual Hierarchy Fundamentals',
    subtitle: 'Choosing font pairings and modular scales',
    channelTitle: 'Type Studio',
    thumbnailUrl: 'https://img.youtube.com/vi/V_wM53zP71o/hqdefault.jpg',
    drawerId: 'drawer-figma-ui',
    priority: 'low',
    status: 'completed',
    duration: '19:10',
    addedAt: Date.now() - 86400000 * 5,
    completedAt: Date.now() - 86400000 * 2,
  },

  // --- Drawer 06: Python (5 videos, 2 pending, 3 completed) ---
  {
    id: 'v-py-1',
    youtubeId: 'kCc8FmEb1nY',
    youtubeUrl: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
    title: 'FastAPI Production Architecture & Async Best Practices',
    subtitle: 'Pydantic v2, dependency injection and background tasks',
    channelTitle: 'ArjanCodes',
    thumbnailUrl: 'https://img.youtube.com/vi/kCc8FmEb1nY/hqdefault.jpg',
    drawerId: 'drawer-python',
    priority: 'high',
    status: 'pending',
    duration: '28:15',
    addedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'v-py-2',
    youtubeId: '808eZ_3YV0g',
    youtubeUrl: 'https://www.youtube.com/watch?v=808eZ_3YV0g',
    title: 'Python 3.13 No-GIL & Free-Threaded Performance',
    subtitle: 'Understanding real concurrency in multi-core CPUs',
    channelTitle: 'Core Python',
    thumbnailUrl: 'https://img.youtube.com/vi/808eZ_3YV0g/hqdefault.jpg',
    drawerId: 'drawer-python',
    priority: 'medium',
    status: 'pending',
    duration: '22:40',
    addedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'v-py-3',
    youtubeId: 'i_Q0p_d_k8E',
    youtubeUrl: 'https://www.youtube.com/watch?v=i_Q0p_d_k8E',
    title: 'Generators, Iterators and Memory Optimization',
    subtitle: 'Streaming large data files without RAM spikes',
    channelTitle: 'mCoding',
    thumbnailUrl: 'https://img.youtube.com/vi/i_Q0p_d_k8E/hqdefault.jpg',
    drawerId: 'drawer-python',
    priority: 'low',
    status: 'completed',
    duration: '16:50',
    addedAt: Date.now() - 86400000 * 5,
    completedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'v-py-4',
    youtubeId: 'bUHFg8CZFCA',
    youtubeUrl: 'https://www.youtube.com/watch?v=bUHFg8CZFCA',
    title: 'Polars vs Pandas: Benchmarking Big Data in Python',
    subtitle: 'Rust-powered multithreading dataframe operations',
    channelTitle: 'Data Professor',
    thumbnailUrl: 'https://img.youtube.com/vi/bUHFg8CZFCA/hqdefault.jpg',
    drawerId: 'drawer-python',
    priority: 'medium',
    status: 'completed',
    duration: '21:30',
    addedAt: Date.now() - 86400000 * 6,
    completedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'v-py-5',
    youtubeId: 'dQw4w9WgXcQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    title: 'Writing Clean Decorators in Python',
    subtitle: 'functools.wraps and parameterized decorators',
    channelTitle: 'Python Hub',
    thumbnailUrl: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    drawerId: 'drawer-python',
    priority: 'low',
    status: 'completed',
    duration: '14:20',
    addedAt: Date.now() - 86400000 * 7,
    completedAt: Date.now() - 86400000 * 4,
  },

  // --- Drawer 07: Cloud & DevOps (2 videos, 2 pending, 0 completed) ---
  {
    id: 'v-cloud-1',
    youtubeId: 'b-sB1i6eN5c',
    youtubeUrl: 'https://www.youtube.com/watch?v=b-sB1i6eN5c',
    title: 'Dockerizing Full-Stack Apps for Production',
    subtitle: 'Multi-stage builds, non-root users and slim images',
    channelTitle: 'DevOps Directive',
    thumbnailUrl: 'https://img.youtube.com/vi/b-sB1i6eN5c/hqdefault.jpg',
    drawerId: 'drawer-cloud-devops',
    priority: 'high',
    status: 'pending',
    duration: '26:10',
    addedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'v-cloud-2',
    youtubeId: 'u16_2iHqgX4',
    youtubeUrl: 'https://www.youtube.com/watch?v=u16_2iHqgX4',
    title: 'Kubernetes in Plain English for Developers',
    subtitle: 'Pods, deployments, ingress and service meshes',
    channelTitle: 'TechWorld with Nana',
    thumbnailUrl: 'https://img.youtube.com/vi/u16_2iHqgX4/hqdefault.jpg',
    drawerId: 'drawer-cloud-devops',
    priority: 'medium',
    status: 'pending',
    duration: '38:40',
    addedAt: Date.now() - 86400000 * 3,
  },

  // --- Drawer 08: Ideas & Research (1 video, 1 pending, 0 completed) ---
  {
    id: 'v-ideas-1',
    youtubeId: 'V_wM53zP71o',
    youtubeUrl: 'https://www.youtube.com/watch?v=V_wM53zP71o',
    title: 'How AI Will Reshape Software Engineering by 2030',
    subtitle: 'From code synthesis to architecture orchestration',
    channelTitle: 'Future Research',
    thumbnailUrl: 'https://img.youtube.com/vi/V_wM53zP71o/hqdefault.jpg',
    drawerId: 'drawer-ideas-research',
    priority: 'high',
    status: 'pending',
    duration: '45:15',
    addedAt: Date.now() - 86400000 * 1,
  },
];

export function loadCollections(): Collection[] {
  try {
    const raw = localStorage.getItem(COLLECTIONS_KEY);
    if (!raw) {
      saveCollections(DEFAULT_COLLECTIONS);
      return DEFAULT_COLLECTIONS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_COLLECTIONS;
  } catch {
    return DEFAULT_COLLECTIONS;
  }
}

export function saveCollections(collections: Collection[]): void {
  try {
    localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(collections));
  } catch (err) {
    console.error('Failed to save collections:', err);
  }
}

export function loadCompartments(): Compartment[] {
  try {
    const raw = localStorage.getItem(COMPARTMENTS_KEY);
    if (!raw) {
      saveCompartments(DEFAULT_COMPARTMENTS);
      return DEFAULT_COMPARTMENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_COMPARTMENTS;
  } catch {
    return DEFAULT_COMPARTMENTS;
  }
}

export function saveCompartments(compartments: Compartment[]): void {
  try {
    localStorage.setItem(COMPARTMENTS_KEY, JSON.stringify(compartments));
  } catch (err) {
    console.error('Failed to save compartments:', err);
  }
}

export function loadVideos(): VideoItem[] {
  try {
    const raw = localStorage.getItem(VIDEOS_KEY);
    if (!raw) {
      saveVideos(DEFAULT_VIDEOS);
      return DEFAULT_VIDEOS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_VIDEOS;
  } catch {
    return DEFAULT_VIDEOS;
  }
}

export function saveVideos(videos: VideoItem[]): void {
  try {
    localStorage.setItem(VIDEOS_KEY, JSON.stringify(videos));
  } catch (err) {
    console.error('Failed to save videos:', err);
  }
}

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    console.error('Failed to save theme:', err);
  }
}

export function resetToDefaults(): { 
  collections: Collection[];
  compartments: Compartment[]; 
  videos: VideoItem[];
} {
  saveCollections(DEFAULT_COLLECTIONS);
  saveCompartments(DEFAULT_COMPARTMENTS);
  saveVideos(DEFAULT_VIDEOS);
  return { 
    collections: DEFAULT_COLLECTIONS,
    compartments: DEFAULT_COMPARTMENTS, 
    videos: DEFAULT_VIDEOS 
  };
}
