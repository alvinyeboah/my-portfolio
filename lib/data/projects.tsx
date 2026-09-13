import {
  Monitor,
  Package,
  Layers,
  Clock,
  Users,
  QrCode,
  Wifi,
  LayoutGrid,
  GitBranch,
  Sparkles,
  Globe,
  Smartphone,
  Code2,
  Zap,
  Eye,
  Target,
  Palette,
  ArrowUpRight,
  TrendingUp,
  Bot,
  ShieldCheck,
  ClipboardList,
  MessageCircle,
  Pencil,
  ShoppingCart,
  Music,
  Gamepad2,
} from "lucide-react"

// Simple projects data for home page
export const projects = [
  {
    title: "Yaarnies Camera Store",
    description:
      "A modern e-commerce platform for photography enthusiasts, featuring instant cameras, digital cameras, and content creation accessories with same-day delivery.",
    tags: ["Next.js", "React.js", "E-commerce", "Tailwind CSS", "TypeScript"],
    url: "https://www.yaarniescamerastore.com/",
    features: [
      {
        icon: <Monitor className="w-4 h-4" />,
        text: "Responsive e-commerce platform",
      },
      {
        icon: <Package className="w-4 h-4" />,
        text: "Real-time inventory management",
      },
      {
        icon: <Layers className="w-4 h-4" />,
        text: "Secure payment processing",
      },
    ],
    colors: ["#f8fafc", "#f1f5f9", "#e2e8f0"],
    image: "/Mockups/yaarnies.png",
  },
  {
    title: "THREETWENTYONE",
    description:
      "A 5-app commerce monorepo (NestJS API, two Next.js web apps, two Expo mobile apps) built around a custom transactional-outbox worker instead of a bolted-on queue library.",
    tags: ["NestJS", "Next.js", "Expo", "Prisma", "PostgreSQL", "Redis"],
    url: "https://threetwentyonegh.com",
    features: [
      {
        icon: <Bot className="w-4 h-4" />,
        text: "Lease-based outbox worker with heartbeat renewal and dead-letter replay",
      },
      {
        icon: <ShieldCheck className="w-4 h-4" />,
        text: "Idempotent Paystack webhooks via a dedicated dedupe log",
      },
      {
        icon: <Package className="w-4 h-4" />,
        text: "DHL international shipping alongside local-carrier domestic routing",
      },
    ],
    colors: ["#f8fafc", "#f1f5f9", "#e2e8f0"],
    image: "/Mockups/threetwentyone.png",
  },
  {
    title: "Rouje",
    description:
      "An elegant luxury fashion e-commerce platform featuring curated collections and personalized shopping experiences.",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "Stripe"],
    url: "https://www.roujegh.com",
    features: [
      {
        icon: <Monitor className="w-4 h-4" />,
        text: "Premium responsive design",
      },
      {
        icon: <Package className="w-4 h-4" />,
        text: "Curated product catalog",
      },
      {
        icon: <Layers className="w-4 h-4" />,
        text: "Luxury shopping experience",
      },
    ],
    colors: ["#fef7f0", "#fed7aa", "#fb923c"],
    image: "/Mockups/rouje.png",
  },
  {
    title: "InSync",
    description: "A real-time collaborative presentation timing tool that uses WebSocket technology to synchronize and manage presentations with precision.",
    tags: ["Next.js", "Tailwind CSS", "WebSocket", "Real-time", "Socket.io"],
    url: "https://insync.alvinyeboah.com",
    features: [
      {
        icon: <Clock className="w-4 h-4" />,
        text: "Real-time presentation timing",
      },
      {
        icon: <Users className="w-4 h-4" />,
        text: "Collaborative room system",
      },
      {
        icon: <QrCode className="w-4 h-4" />,
        text: "QR code room sharing",
      },
      {
        icon: <Wifi className="w-4 h-4" />,
        text: "WebSocket-powered real-time updates",
      }
    ],
    colors: ["#ffffff", "#f8fafc", "#e2e8f0"],
    image: "/Mockups/insync.png"
  },
  {
    title: "SkillExchange",
    description:
      "A platform where users can exchange their skills for currency.",
    tags: ["Next.js", "Supabase", "Framer Motion", "Cloudflare"],
    url: "https://skillexchange.alvinyeboah.com",
    features: [
      {
        icon: <Monitor className="w-4 h-4" />,
        text: "User-friendly skill marketplace",
      },
      {
        icon: <Package className="w-4 h-4" />,
        text: "Secure transaction system",
      },
      { icon: <Layers className="w-4 h-4" />, text: "Real-time messaging" },
    ],
    colors: ["#eff6ff", "#dbeafe", "#bfdbfe"],
    image: "/Mockups/skill-exchange.png",
  },
  {
    title: "FlowForge",
    description:
      "A collaborative multitasking platform for agile team workflows, task management, and project tracking.",
    tags: ["Next.js", "Electron", "Supabase", "Tailwind CSS"],
    url: "https://flowforge-pi.vercel.app/",
    features: [
      {
        icon: <Users className="w-4 h-4" />,
        text: "Real-time team collaboration",
      },
      {
        icon: <LayoutGrid className="w-4 h-4" />,
        text: "Kanban board visualization",
      },
      {
        icon: <GitBranch className="w-4 h-4" />,
        text: "Version control integration",
      },
    ],
    colors: ["#f0f4fd", "#dae3fc", "#c7d7fa"],
    image: "/Mockups/flowforge.png",
  },
  {
    title: "Corporate Website",
    description:
      "A dynamic company website with interactive elements, smooth animations, and comprehensive information architecture.",
    tags: ["Next.js", "Framer Motion", "Three.js", "Tailwind CSS"],
    url: "https://www.saitechnology.co/",
    features: [
      {
        icon: <Sparkles className="w-4 h-4" />,
        text: "Immersive scrolling animations",
      },
      {
        icon: <Globe className="w-4 h-4" />,
        text: "Multilingual content support",
      },
      {
        icon: <Smartphone className="w-4 h-4" />,
        text: "Adaptive performance optimization",
      },
    ],
    colors: ["#fafafa", "#f4f4f5", "#e4e4e7"],
    image: "/Mockups/sai.png",
  },
  {
    title: "Bazarra",
    description:
      "A hexagonal-architected marketplace monorepo: a ports-and-adapters payout engine (state machine, staleness guard, quarantine review, ledger reconciliation), BullMQ runtimes for notification and payout dispatch, and a Sail API integration for automated courier bookings.",
    tags: ["Next.js 16", "NestJS 11", "Expo", "Fastify", "BullMQ", "Prisma"],
    url: "https://bazarra.app",
    features: [
      {
        icon: <ShieldCheck className="w-4 h-4" />,
        text: "Ports-and-adapters payout engine with staleness guard & quarantine review",
      },
      {
        icon: <Zap className="w-4 h-4" />,
        text: "BullMQ runtimes for SMS/email/push dispatch and payout processing",
      },
      {
        icon: <Smartphone className="w-4 h-4" />,
        text: "Sail API courier dispatch across Expo buyer & seller apps",
      },
    ],
    colors: ["#fff7ed", "#fed7aa", "#f97316"],
    image: "/Mockups/bazarra.png",
  },
  {
    title: "Woven Africa",
    description:
      "An interactive cultural marketplace for premium African textiles and custom products, featuring a graduation stole customizer canvas.",
    tags: ["Next.js", "NestJS", "Tailwind CSS", "Framer Motion", "Prisma"],
    url: "https://wovenafrica.com",
    features: [
      {
        icon: <Palette className="w-4 h-4" />,
        text: "Interactive canvas stole customizer",
      },
      {
        icon: <Clock className="w-4 h-4" />,
        text: "Consultation booking & scheduling UI",
      },
      {
        icon: <ShieldCheck className="w-4 h-4" />,
        text: "Commission-split checkout with a vendor dispute-resolution workflow",
      },
    ],
    colors: ["#fef2f2", "#fee2e2", "#b91c1c"],
    image: "/Mockups/woven.png",
  },
  {
    title: "Arc2Zen",
    description:
      "A Python command-line utility for macOS to migrate Spaces, pinned tabs, regular tabs, and archives from Arc Browser to Zen Browser.",
    tags: ["Python", "SQLite", "Binary Plist", "lz4", "macOS"],
    url: "https://github.com/alvinyeboah/arc2zen",
    features: [
      {
        icon: <Code2 className="w-4 h-4" />,
        text: "Binary plist to Zen SQL/JSON parser",
      },
      {
        icon: <Zap className="w-4 h-4" />,
        text: "lz4 session-restore file generation",
      },
      {
        icon: <Target className="w-4 h-4" />,
        text: "Precise spaces-to-workspaces conversion",
      },
    ],
    colors: ["#f5f3ff", "#e0e7ff", "#4338ca"],
    image: "/Mockups/arc2zen.png",
  },
  {
    title: "Deadeye",
    description:
      "A Telegram-to-Binance Futures auto-trader that parses live signal channels, sizes positions from empirically backtested hit-rates, and manages entries, take-profits, and stop-losses without manual intervention.",
    tags: ["Python", "Telethon", "Binance API", "SQLAlchemy", "asyncio"],
    url: "https://github.com/alvinyeboah/deadeye",
    features: [
      {
        icon: <TrendingUp className="w-4 h-4" />,
        text: "Signal parsing with empirically backtested position sizing",
      },
      {
        icon: <Bot className="w-4 h-4" />,
        text: "Autonomous order execution on Binance USDT-M Futures",
      },
      {
        icon: <ShieldCheck className="w-4 h-4" />,
        text: "Retry-safe take-profit & stop-loss orchestration",
      },
    ],
    colors: ["#0f172a", "#1e293b", "#f59e0b"],
    image: "/Mockups/deadeye.png",
  },
  {
    title: "The Builder's Market",
    description:
      "A bathroom fittings showroom for a Ghanaian supplier — enclosures, baths, ceramics, taps, and showers with real supplier specs and technical drawings, driving enquiries straight to WhatsApp.",
    tags: ["Next.js", "Tailwind CSS", "WhatsApp API", "Local SEO"],
    url: "https://thebuildersmarketgh.vercel.app",
    features: [
      {
        icon: <ClipboardList className="w-4 h-4" />,
        text: "Real supplier specs & technical drawings per product",
      },
      {
        icon: <MessageCircle className="w-4 h-4" />,
        text: "WhatsApp-first enquiry flow, no cart or checkout",
      },
      {
        icon: <Monitor className="w-4 h-4" />,
        text: "Local-SEO-optimized showroom catalog",
      },
    ],
    colors: ["#f0f9ff", "#e0f2fe", "#0369a1"],
    image: "/Mockups/tbm.png",
  },
  {
    title: "Wuchardmega",
    description:
      "An e-commerce storefront for oversized kids' stationery — mega pencils, triangle erasers, and desk sets — with playful hand-drawn branding and a full Zustand-backed cart-to-checkout flow.",
    tags: ["Next.js", "Zustand", "Tailwind CSS", "E-commerce"],
    url: "https://wuchardmega.vercel.app/",
    features: [
      {
        icon: <Pencil className="w-4 h-4" />,
        text: "Playful hand-drawn branding and custom cursor",
      },
      {
        icon: <ShoppingCart className="w-4 h-4" />,
        text: "Zustand-backed cart drawer & checkout flow",
      },
      {
        icon: <Sparkles className="w-4 h-4" />,
        text: "Kid-first product storytelling",
      },
    ],
    colors: ["#fefce8", "#fef08a", "#ca8a04"],
    image: "/Mockups/wuchardmega.png",
  },
  {
    title: "SainT — Thy Will Be Done",
    description:
      "A release campaign site for Terry Ennison's 'Thy Will Be Done' EP, built around the 'Day Seven' single drop with dedicated press routing and streaming hyperfollow redirects.",
    tags: ["Vite", "React", "Vercel Analytics"],
    url: "https://terryennison.com/",
    features: [
      {
        icon: <Music className="w-4 h-4" />,
        text: "Single-drop landing page with streaming hyperfollow redirects",
      },
      {
        icon: <Globe className="w-4 h-4" />,
        text: "Dedicated press & day-seven campaign routes",
      },
      {
        icon: <Eye className="w-4 h-4" />,
        text: "Vercel Analytics-backed release tracking",
      },
    ],
    colors: ["#fafaf9", "#e7e5e4", "#1c1917"],
    image: "/Mockups/saint.png",
  },
  {
    title: "Stock Management System",
    description:
      "A mobile-first, real-time stocktaking app for distributed retail teams — stocktakers join a branch-isolated session with just a name and a 6-digit PIN, no accounts required.",
    tags: ["Real-time", "Multi-branch", "Mobile-first"],
    url: "https://github.com/alvinyeboah/SMS",
    features: [
      {
        icon: <LayoutGrid className="w-4 h-4" />,
        text: "Branch-isolated stock-taking sessions",
      },
      {
        icon: <Users className="w-4 h-4" />,
        text: "PIN-based join, no stocktaker accounts",
      },
      {
        icon: <Wifi className="w-4 h-4" />,
        text: "Real-time stock count synchronization",
      },
    ],
    colors: ["#f0fdf4", "#dcfce7", "#16a34a"],
    image: "/Mockups/sms.png",
  },
  {
    title: "Alvin's Interactive Library",
    description:
      "A personal hub of small interactive browser games and experiments — a network-infiltration puzzle, a cyber-botany sim, and a galaxy drift shooter — collected into one library-style landing page.",
    tags: ["JavaScript", "HTML5", "Canvas"],
    url: "https://github.com/alvinyeboah/gamelibrary",
    features: [
      {
        icon: <Gamepad2 className="w-4 h-4" />,
        text: "Canvas-based mini-games with distinct art styles",
      },
      {
        icon: <Sparkles className="w-4 h-4" />,
        text: "Cyberpunk & sci-fi themed experiments",
      },
      {
        icon: <Code2 className="w-4 h-4" />,
        text: "Zero-dependency static hosting",
      },
    ],
    colors: ["#0a0a0a", "#00f2ff", "#1a1a1a"],
    image: "/Mockups/alvingames.png",
  },
]

export const detailedProjects = [
  {
    id: 1,
    title: "Yaarnies Camera Store",
    subtitle: "Premium E-commerce Experience",
    description:
      "A sophisticated e-commerce platform designed for photography enthusiasts, featuring instant cameras, digital cameras, and content creation accessories with same-day delivery capabilities.",
    longDescription:
      "Built from the ground up with modern web technologies, this platform revolutionizes the camera shopping experience. The site features advanced product filtering, real-time inventory tracking, and a seamless checkout process that has increased conversion rates by 40%. The responsive design ensures optimal performance across all devices, while the integrated payment system supports multiple currencies and payment methods.",
    tags: ["Next.js", "React.js", "E-commerce", "Tailwind CSS", "TypeScript", "Stripe"],
    url: "https://www.yaarniescamerastore.com/",
    timeline: "3 months",
    year: "2025",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Monitor className="w-5 h-5" />,
        title: "Responsive Design",
        description: "Optimized for all devices with mobile-first approach",
      },
      {
        icon: <Package className="w-5 h-5" />,
        title: "Inventory Management",
        description: "Real-time stock tracking and automated notifications",
      },
      {
        icon: <Layers className="w-5 h-5" />,
        title: "Payment Integration",
        description: "Secure multi-gateway payment processing",
      },
      {
        icon: <Zap className="w-5 h-5" />,
        title: "Performance",
        description: "Lightning-fast loading with optimized images",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#06B6D4" },
      { name: "Stripe", color: "#635BFF" },
    ],
    metrics: [
      { label: "Page Load Time", value: "1.2s" },
      { label: "Conversion Rate", value: "+40%" },
      { label: "Mobile Score", value: "98/100" },
    ],
    colors: {
      primary: "#1a1a1a",
      secondary: "#f8fafc",
      accent: "#3b82f6",
    },
    image: "/Mockups/yaarnies.png",
  },
  {
    id: 2,
    title: "THREETWENTYONE",
    subtitle: "5-App Commerce Monorepo",
    description:
      "A streetwear e-commerce platform spanning a NestJS API, two Next.js web apps, and two Expo mobile apps, built around a custom transactional-outbox worker instead of a bolted-on queue library.",
    longDescription:
      "THREETWENTYONE is a pnpm monorepo (NestJS API, Next.js storefront, Next.js admin, Expo mobile storefront, Expo mobile admin) whose async side-effects run through a hand-rolled commerce outbox: events are written to a commerce_outbox table and claimed by a lease-based worker that ticks every 10 seconds, renews its lease via a heartbeat so long-running dispatches aren't double-processed, and automatically routes failures after 5 attempts into a dead-letter queue with a Telegram alert and an admin replay endpoint. Paystack webhooks are deduplicated through a dedicated webhook_processing_log table rather than trusting the gateway not to redeliver. Shipping branches between DHL for international orders and local carriers for domestic Ghana routes, auth is fully migrated onto Better Auth (off Supabase Auth), uploads go through Cloudflare R2, and admin-facing routes sit behind Redis-based rate limiting tuned differently for authenticated vs. guest traffic.",
    tags: ["NestJS", "Next.js", "Expo", "Prisma", "PostgreSQL", "Redis", "Paystack"],
    url: "https://threetwentyonegh.com",
    timeline: "Ongoing",
    year: "2024",
    role: "Lead Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Bot className="w-5 h-5" />,
        title: "Lease-Based Outbox Worker",
        description: "10s polling, heartbeat lease renewal, auto dead-letter queue + Telegram alerting",
      },
      {
        icon: <ShieldCheck className="w-5 h-5" />,
        title: "Idempotent Webhooks",
        description: "Paystack charge events deduplicated via a dedicated processing log",
      },
      {
        icon: <Package className="w-5 h-5" />,
        title: "Split Shipping Logic",
        description: "DHL for international orders, local carriers for domestic Ghana routes",
      },
      {
        icon: <Users className="w-5 h-5" />,
        title: "5-App Monorepo",
        description: "One API powering two Next.js web apps and two Expo mobile apps",
      },
    ],
    technologies: [
      { name: "NestJS", color: "#E0234E" },
      { name: "Next.js", color: "#000000" },
      { name: "Prisma", color: "#2AD0B9" },
      { name: "Paystack", color: "#0FA958" },
    ],
    metrics: [
      { label: "Apps in Monorepo", value: "5" },
      { label: "Outbox Poll Interval", value: "10s" },
      { label: "Webhook Dedup", value: "100%" },
    ],
    colors: {
      primary: "#0f172a",
      secondary: "#f1f5f9",
      accent: "#3b82f6",
    },
    image: "/Mockups/threetwentyone.png",
  },
  {
    id: 3,
    title: "Rouje",
    subtitle: "Ghanaian Streetwear Brand",
    description:
      "A streetwear e-commerce platform for a Ghanaian clothing brand merging purpose with timeless style, showcasing curated collections with a premium, editorial-driven storefront.",
    longDescription:
      "Rouje is a Ghanaian streetwear brand's e-commerce home, built to feel editorial rather than transactional. The platform features hand-curated drops, mood-driven product discovery, and a checkout flow that stays fast without losing the brand's visual identity. Framer Motion carries the page transitions and scroll-triggered reveals that give the storefront its premium feel.",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "Paystack", "Framer Motion"],
    url: "https://www.roujegh.com",
    timeline: "2.5 months",
    year: "2024",
    role: "UI/UX Designer & Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Palette className="w-5 h-5" />,
        title: "Luxury Design",
        description: "Sophisticated aesthetics with premium visual hierarchy",
      },
      {
        icon: <Users className="w-5 h-5" />,
        title: "Personal Styling",
        description: "AI-curated recommendations based on style preferences",
      },
      {
        icon: <Eye className="w-5 h-5" />,
        title: "Visual Storytelling",
        description: "Immersive product galleries with mood-based curation",
      },
      {
        icon: <Target className="w-5 h-5" />,
        title: "Exclusive Access",
        description: "Members-only collections and early access programs",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "Framer Motion", color: "#0055FF" },
      { name: "Tailwind CSS", color: "#06B6D4" },
      { name: "Stripe", color: "#635BFF" },
    ],
    metrics: [
      { label: "Design Rating", value: "4.9/5" },
      { label: "Customer Satisfaction", value: "98%" },
      { label: "Time on Site", value: "+85%" },
    ],
    colors: {
      primary: "#d97706",
      secondary: "#fef7f0",
      accent: "#fb923c",
    },
    image: "/Mockups/rouje.png",
  },
  {
    id: 4,
    title: "InSync",
    subtitle: "Real-time Collaboration Platform",
    description:
      "A revolutionary presentation timing and collaboration tool that leverages WebSocket technology to synchronize presentations across multiple devices with millisecond precision.",
    longDescription:
      "InSync transforms the way teams deliver presentations by providing real-time synchronization capabilities. Using advanced WebSocket architecture, the platform ensures perfect timing coordination between presenters and their teams. Features include shared presentation rooms, QR code instant access, live audience engagement tools, and comprehensive analytics. The system handles concurrent users seamlessly while maintaining ultra-low latency for critical timing applications.",
    tags: ["Next.js", "WebSocket", "Socket.io", "Real-time", "Tailwind CSS"],
    url: "https://insync.alvinyeboah.com",
    timeline: "2 months",
    year: "2024",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Clock className="w-5 h-5" />,
        title: "Precision Timing",
        description: "Millisecond-accurate synchronization across all devices",
      },
      {
        icon: <Users className="w-5 h-5" />,
        title: "Team Collaboration",
        description: "Real-time shared workspaces with role-based access",
      },
      {
        icon: <QrCode className="w-5 h-5" />,
        title: "Instant Access",
        description: "QR code scanning for quick room joining",
      },
      {
        icon: <Wifi className="w-5 h-5" />,
        title: "Live Updates",
        description: "WebSocket-powered real-time data synchronization",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "Socket.io", color: "#010101" },
      { name: "WebSocket", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#06B6D4" },
    ],
    metrics: [
      { label: "Latency", value: "<50ms" },
      { label: "Uptime", value: "99.9%" },
      { label: "User Sessions", value: "2K+" },
    ],
    colors: {
      primary: "#1e293b",
      secondary: "#f8fafc",
      accent: "#3b82f6",
    },
    image: "/Mockups/insync.png",
  },
  {
    id: 5,
    title: "SkillExchange",
    subtitle: "Skills Marketplace Platform",
    description:
      "An innovative platform connecting skilled professionals where users can exchange expertise, share knowledge, and monetize their abilities in a collaborative environment.",
    longDescription:
      "SkillExchange creates a vibrant ecosystem for knowledge sharing and skill monetization. The platform features sophisticated matching algorithms that connect users based on complementary skills and needs. Integrated payment systems, escrow services, and reputation tracking ensure secure transactions. Advanced search and filtering help users find exactly the skills they need, while comprehensive profiles showcase expertise and achievements.",
    tags: ["Next.js", "Supabase", "Framer Motion", "Cloudflare", "Payment API"],
    url: "https://skillexchange.alvinyeboah.com",
    github: "https://github.com/alvinyeboah/skillexchange",
    timeline: "3.5 months",
    year: "2024",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Users className="w-5 h-5" />,
        title: "Skill Matching",
        description: "AI-powered algorithms for optimal skill pairing",
      },
      {
        icon: <Package className="w-5 h-5" />,
        title: "Secure Transactions",
        description: "Escrow services and reputation-based trust system",
      },
      {
        icon: <Monitor className="w-5 h-5" />,
        title: "Interactive Profiles",
        description: "Rich user profiles with skill portfolios and reviews",
      },
      {
        icon: <Layers className="w-5 h-5" />,
        title: "Real-time Chat",
        description: "Integrated messaging with file sharing capabilities",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "Supabase", color: "#3ECF8E" },
      { name: "Framer Motion", color: "#0055FF" },
      { name: "Cloudflare", color: "#F38020" },
    ],
    metrics: [
      { label: "Active Users", value: "1.2K+" },
      { label: "Skill Matches", value: "500+" },
      { label: "Success Rate", value: "94%" },
    ],
    colors: {
      primary: "#1e40af",
      secondary: "#eff6ff",
      accent: "#3b82f6",
    },
    image: "/Mockups/skill-exchange.png",
  },
  {
    id: 6,
    title: "FlowForge",
    subtitle: "Agile Project Management",
    description:
      "A comprehensive project management platform designed for agile teams, featuring collaborative workflows, task tracking, and integrated development tools.",
    longDescription:
      "FlowForge revolutionizes team collaboration with its intuitive interface and powerful feature set. The platform combines traditional project management with modern development workflows, including version control integration, automated testing pipelines, and real-time collaboration tools. Advanced analytics provide insights into team productivity and project progress, while customizable workflows adapt to any team's needs.",
    tags: ["Next.js", "Electron", "Supabase", "Tailwind CSS", "Git Integration"],
    url: "https://flowforge.alvinyeboah.com/",
    timeline: "4 months",
    year: "2024",
    role: "Lead Developer",
    team: "3 Developers",
    features: [
      {
        icon: <LayoutGrid className="w-5 h-5" />,
        title: "Kanban Boards",
        description: "Interactive drag-and-drop task management interface",
      },
      {
        icon: <GitBranch className="w-5 h-5" />,
        title: "Git Integration",
        description: "Seamless version control and branch management",
      },
      {
        icon: <Users className="w-5 h-5" />,
        title: "Team Collaboration",
        description: "Real-time updates and collaborative editing",
      },
      {
        icon: <Code2 className="w-5 h-5" />,
        title: "Development Tools",
        description: "Integrated IDE features and debugging capabilities",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "Electron", color: "#47848F" },
      { name: "Supabase", color: "#3ECF8E" },
      { name: "Tailwind CSS", color: "#06B6D4" },
    ],
    metrics: [
      { label: "Team Productivity", value: "+75%" },
      { label: "Bug Resolution", value: "-60%" },
      { label: "Deployment Time", value: "-45%" },
    ],
    colors: {
      primary: "#4338ca",
      secondary: "#f0f4fd",
      accent: "#6366f1",
    },
    image: "/Mockups/flowforge.png",
  },
  {
    id: 7,
    title: "Corporate Website",
    subtitle: "Interactive Business Showcase",
    description:
      "A dynamic corporate website featuring immersive animations, multilingual support, and comprehensive business information architecture with modern design principles.",
    longDescription:
      "This corporate website sets new standards for business online presence with its cutting-edge design and technical excellence. The site features Three.js-powered 3D elements, smooth scroll animations, and adaptive performance optimization. Multilingual content management ensures global accessibility, while SEO optimization and analytics integration provide comprehensive business insights. The responsive design guarantees optimal performance across all devices and platforms.",
    tags: ["Next.js", "Three.js", "Framer Motion", "Tailwind CSS", "i18n"],
    url: "https://www.saitechnology.co/",
    timeline: "3 months",
    year: "2024",
    role: "Frontend Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Sparkles className="w-5 h-5" />,
        title: "3D Animations",
        description: "Three.js-powered immersive visual experiences",
      },
      {
        icon: <Globe className="w-5 h-5" />,
        title: "Multilingual",
        description: "Comprehensive i18n support for global audiences",
      },
      {
        icon: <Monitor className="w-5 h-5" />,
        title: "Responsive Design",
        description: "Optimized performance across all device types",
      },
      {
        icon: <Smartphone className="w-5 h-5" />,
        title: "Mobile Optimization",
        description: "Progressive web app capabilities and mobile-first design",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "Three.js", color: "#000000" },
      { name: "Framer Motion", color: "#0055FF" },
      { name: "Tailwind CSS", color: "#06B6D4" },
    ],
    metrics: [
      { label: "Performance Score", value: "96/100" },
      { label: "SEO Score", value: "98/100" },
      { label: "User Engagement", value: "+150%" },
    ],
    colors: {
      primary: "#374151",
      secondary: "#fafafa",
      accent: "#6b7280",
    },
    image: "/Mockups/sai.png",
  },
  {
    id: 8,
    title: "Bazarra",
    subtitle: "Hexagonal-Architected Marketplace",
    description:
      "A multi-surface marketplace monorepo with a ports-and-adapters payout engine, BullMQ-backed async runtimes, and automated third-party courier dispatch — buyer & seller storefronts, a NestJS Fastify API, and Expo mobile apps.",
    longDescription:
      "Bazarra's payout system is built hexagonal: application-layer workflows (payout-dispatch, payout-recipient, payout-effects) depend only on ports, with separate Prisma and in-memory repository implementations swapped in for production versus tests. A payout state machine tracks each transfer through staleness guards and a quarantine-review step before ledger reconciliation jobs settle the books. Notification and payout dispatch run through dedicated BullMQ runtimes (SMS, email, push, payouts), each with its own retention policy, and courier bookings are handed off asynchronously to the Sail delivery API. A fraud-scoring module gates checkout before payment ever fires. The whole thing spans a NestJS Fastify API, Next.js 16 buyer/seller/admin web surfaces, and Expo buyer/seller mobile apps.",
    tags: ["Next.js 16", "NestJS 11", "Expo", "Fastify", "BullMQ", "Prisma"],
    url: "https://bazarra.app",
    timeline: "5 months",
    year: "2025",
    role: "Lead Engineer & Architect",
    team: "Solo Project",
    features: [
      {
        icon: <ShieldCheck className="w-5 h-5" />,
        title: "Ports-and-Adapters Payouts",
        description: "State machine, staleness guard, quarantine review, ledger reconciliation",
      },
      {
        icon: <Zap className="w-5 h-5" />,
        title: "BullMQ Runtimes",
        description: "Dedicated queues for SMS, email, push, and payout dispatch",
      },
      {
        icon: <Layers className="w-5 h-5" />,
        title: "Sail Courier Integration",
        description: "Automated third-party delivery dispatch orchestrated asynchronously",
      },
      {
        icon: <Target className="w-5 h-5" />,
        title: "Fraud Scoring",
        description: "Checkout-time risk gating before payment is ever charged",
      },
    ],
    technologies: [
      { name: "Next.js 16", color: "#000000" },
      { name: "NestJS 11", color: "#E0234E" },
      { name: "Prisma", color: "#2AD0B9" },
      { name: "PostgreSQL", color: "#336791" },
    ],
    metrics: [
      { label: "Fastify Speedup", value: "+150%" },
      { label: "Deployment", value: "<3s" },
      { label: "API Coverage", value: "95%" },
    ],
    colors: {
      primary: "#ea580c",
      secondary: "#fff7ed",
      accent: "#f97316",
    },
    image: "/Mockups/bazarra.png",
  },
  {
    id: 9,
    title: "Woven Africa",
    subtitle: "Cultural Custom Textile Marketplace",
    description:
      "An interactive cultural marketplace for premium African textiles and custom products, featuring a graduation stole customizer canvas.",
    longDescription:
      "Designed and built an end-to-end custom textile marketplace monorepo. It features a Next.js storefront, Next.js admin dashboard, and NestJS API. Incorporated an interactive graduation stole canvas customizer tool using HTML2Canvas, an online calendar booking system for consultations, and multi-vendor checkout supporting split commissions and payments.",
    tags: ["Next.js", "NestJS", "Tailwind CSS", "Framer Motion", "Prisma"],
    url: "https://wovenafrica.com",
    timeline: "1 month",
    year: "2026",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Palette className="w-5 h-5" />,
        title: "Stole Customizer",
        description: "Interactive graduation stole builder canvas with custom symbols",
      },
      {
        icon: <Clock className="w-5 h-5" />,
        title: "Consultation Bookings",
        description: "Dynamic calendar booking system for customer-vendor meetings",
      },
      {
        icon: <ShieldCheck className="w-5 h-5" />,
        title: "Commission-Split Checkout",
        description: "Multi-vendor order splits with a dedicated dispute-resolution workflow",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        title: "Fluid Animations",
        description: "Stunning scrolling transitions built using Framer Motion",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "NestJS", color: "#E0234E" },
      { name: "Prisma", color: "#2AD0B9" },
      { name: "Framer Motion", color: "#0055FF" },
    ],
    metrics: [
      { label: "Customizer Speed", value: "98%" },
      { label: "SEO Score", value: "98/100" },
      { label: "Launch Window", value: "30 Days" },
    ],
    colors: {
      primary: "#991b1b",
      secondary: "#fef2f2",
      accent: "#b91c1c",
    },
    image: "/Mockups/woven.png",
  },
  {
    id: 10,
    title: "Arc2Zen",
    subtitle: "Browser Migration Utility",
    description:
      "A Python command-line utility for macOS to migrate Spaces, pinned tabs, regular tabs, and archives from Arc Browser to Zen Browser.",
    longDescription:
      "Developed a command-line script to automate migration from Arc Browser's binary storage formats into Zen Browser's database layouts. Handles reading and decoding binary plist files, mapping spaces to workspaces, mapping pinned/unpinned tabs, importing archived bookmarks, and generating Zen-compatible session restore records using lz4 compression.",
    tags: ["Python", "SQLite", "Binary Plist", "lz4", "macOS"],
    url: "https://github.com/alvinyeboah/arc2zen",
    github: "https://github.com/alvinyeboah/arc2zen",
    timeline: "2 weeks",
    year: "2026",
    role: "Creator & Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Code2 className="w-5 h-5" />,
        title: "Binary Parser",
        description: "Decodes complex binary plist session files on macOS",
      },
      {
        icon: <Zap className="w-5 h-5" />,
        title: "lz4 Compression",
        description: "Generates compressed session files for Zen's session recovery",
      },
      {
        icon: <Target className="w-5 h-5" />,
        title: "Workspace Mappings",
        description: "Preserves space emojis, themes, gradients, and custom folders",
      },
      {
        icon: <Package className="w-5 h-5" />,
        title: "Archive Importer",
        description: "Imports thousands of archived tabs directly to nested folders",
      },
    ],
    technologies: [
      { name: "Python", color: "#3776AB" },
      { name: "SQLite", color: "#003B57" },
      { name: "macOS API", color: "#000000" },
    ],
    metrics: [
      { label: "Tabs Migrated", value: "2K+" },
      { label: "Speed", value: "<1s" },
      { label: "Accuracy", value: "100%" },
    ],
    colors: {
      primary: "#3730a3",
      secondary: "#f5f3ff",
      accent: "#4338ca",
    },
    image: "/Mockups/arc2zen.png",
  },
  {
    id: 11,
    title: "Deadeye",
    subtitle: "Telegram → Binance Futures Auto-Trader",
    description:
      "A Telegram-to-Binance Futures auto-trader that parses live signal channels, sizes positions from empirically backtested hit-rates, and manages entries, take-profits, and stop-losses without manual intervention.",
    longDescription:
      "Deadeye reads new signals from a Telegram channel in real time via Telethon, rather than guessing at a channel's behavior from a single example message. Sizing and target expectations are derived empirically — the accuracy module classified a real multi-hundred-message window of channel history to work out how often each take-profit target actually gets hit, instead of assuming every signal runs to target 4. Order execution, risk sizing, and exchange state live in dedicated modules (exchange, risk, strategy, db) so the trading logic itself doesn't own the Binance client. Tenacity-backed retries keep order placement and TP/SL management resilient to transient exchange or network failures, and SQLAlchemy persists trade history for the accuracy model to keep learning from.",
    tags: ["Python", "Telethon", "Binance API", "SQLAlchemy", "asyncio", "Tenacity"],
    url: "https://github.com/alvinyeboah/deadeye",
    timeline: "Ongoing",
    year: "2026",
    role: "Creator & Developer",
    team: "Solo Project",
    features: [
      {
        icon: <TrendingUp className="w-5 h-5" />,
        title: "Empirical Signal Sizing",
        description: "Position sizing derived from real historical target hit-rates, not assumptions",
      },
      {
        icon: <Bot className="w-5 h-5" />,
        title: "Autonomous Execution",
        description: "Reads Telegram signals live and trades Binance USDT-M Futures unattended",
      },
      {
        icon: <ShieldCheck className="w-5 h-5" />,
        title: "Retry-Safe Order Management",
        description: "Tenacity-backed retries around entries, take-profits, and stop-losses",
      },
      {
        icon: <Layers className="w-5 h-5" />,
        title: "Modular Trading Core",
        description: "Exchange, risk, strategy, and accuracy modules kept independently testable",
      },
    ],
    technologies: [
      { name: "Python", color: "#3776AB" },
      { name: "Telethon", color: "#26A5E4" },
      { name: "SQLAlchemy", color: "#D71F00" },
      { name: "Binance API", color: "#F0B90B" },
    ],
    metrics: [
      { label: "Signal Source", value: "Live Telegram" },
      { label: "Market", value: "USDT-M Futures" },
      { label: "Deployment", value: "Self-hosted VPS" },
    ],
    colors: {
      primary: "#0f172a",
      secondary: "#1e293b",
      accent: "#f59e0b",
    },
    image: "/Mockups/deadeye.png",
  },
  {
    id: 12,
    title: "The Builder's Market",
    subtitle: "Bathroom Fittings Showroom",
    description:
      "A bathroom fittings showroom for a Ghanaian supplier — enclosures, baths, ceramics, taps, and showers with real supplier specs and technical drawings, driving enquiries straight to WhatsApp.",
    longDescription:
      "Built for a physical showroom in Accra rather than a checkout-driven store, the site's job is to get a qualified WhatsApp enquiry, not to process a card payment. Every product page carries the real supplier specs and technical drawings a contractor or homeowner would ask for, and local-SEO metadata targets the specific Accra bathroom-fittings search terms the business actually gets found for. The whole enquiry path collapses to a single WhatsApp deep link pre-filled with the product context.",
    tags: ["Next.js", "Tailwind CSS", "WhatsApp API", "Local SEO"],
    url: "https://thebuildersmarketgh.vercel.app",
    timeline: "Ongoing",
    year: "2026",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <ClipboardList className="w-5 h-5" />,
        title: "Real Supplier Specs",
        description: "Technical drawings and specs sourced from the actual supplier catalog",
      },
      {
        icon: <MessageCircle className="w-5 h-5" />,
        title: "WhatsApp-First Enquiries",
        description: "Pre-filled WhatsApp deep links replace cart and checkout entirely",
      },
      {
        icon: <Monitor className="w-5 h-5" />,
        title: "Local SEO",
        description: "Metadata and JSON-LD tuned for Accra bathroom-fittings search terms",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "Tailwind CSS", color: "#06B6D4" },
      { name: "Vercel", color: "#000000" },
    ],
    metrics: [
      { label: "Checkout Flow", value: "WhatsApp" },
      { label: "Location", value: "Accra, GH" },
      { label: "Focus", value: "Local SEO" },
    ],
    colors: {
      primary: "#0369a1",
      secondary: "#f0f9ff",
      accent: "#0ea5e9",
    },
    image: "/Mockups/tbm.png",
  },
  {
    id: 13,
    title: "Wuchardmega",
    subtitle: "Kids' Stationery E-commerce",
    description:
      "An e-commerce storefront for oversized kids' stationery — mega pencils, triangle erasers, and desk sets — with playful hand-drawn branding and a full Zustand-backed cart-to-checkout flow.",
    longDescription:
      "Wuchardmega sells physical, tactile products to a young audience, so the storefront leans fully into that: a custom pencil-shaped cursor, Patrick Hand lettering paired with Space Grotesk for readability, and copy written for kids and the parents buying for them ('sized for small hands, built to survive a backpack'). Cart state is managed with Zustand rather than server round-trips for every interaction, keeping the add-to-cart and drawer experience instant.",
    tags: ["Next.js", "Zustand", "Tailwind CSS", "E-commerce"],
    url: "https://wuchardmega.vercel.app/",
    timeline: "Ongoing",
    year: "2026",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Pencil className="w-5 h-5" />,
        title: "Playful Branding",
        description: "Hand-drawn typography and a custom pencil cursor throughout",
      },
      {
        icon: <ShoppingCart className="w-5 h-5" />,
        title: "Instant Cart Drawer",
        description: "Zustand-backed cart state avoids server round-trips on every interaction",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        title: "Kid-First Copy",
        description: "Product storytelling written for kids and the parents buying for them",
      },
    ],
    technologies: [
      { name: "Next.js", color: "#000000" },
      { name: "Zustand", color: "#443E38" },
      { name: "Tailwind CSS", color: "#06B6D4" },
    ],
    metrics: [
      { label: "State Management", value: "Zustand" },
      { label: "Audience", value: "Kids & Parents" },
      { label: "Cart UX", value: "Instant" },
    ],
    colors: {
      primary: "#ca8a04",
      secondary: "#fefce8",
      accent: "#eab308",
    },
    image: "/Mockups/wuchardmega.png",
  },
  {
    id: 14,
    title: "SainT — Thy Will Be Done",
    subtitle: "Artist Release Campaign Site",
    description:
      "A release campaign site for Terry Ennison's 'Thy Will Be Done' EP, built around the 'Day Seven' single drop with dedicated press routing and streaming hyperfollow redirects.",
    longDescription:
      "Built for a specific release moment rather than as a general artist site, the campaign centers on the 'Day Seven' single with its own route, alongside a press page for media coverage. A rewrite-based redirect sends the 'Spilled' track straight to its DistroKid Hyperfollow page so fans land on their preferred streaming service without an extra click. Vercel Analytics tracks how the campaign performs across its release window.",
    tags: ["Vite", "React", "Vercel Analytics"],
    url: "https://terryennison.com/",
    timeline: "Campaign-based",
    year: "2026",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Music className="w-5 h-5" />,
        title: "Single-Drop Landing",
        description: "Dedicated 'Day Seven' route with streaming hyperfollow redirects",
      },
      {
        icon: <Globe className="w-5 h-5" />,
        title: "Press Routing",
        description: "Vercel rewrites route press and campaign traffic to the right page",
      },
      {
        icon: <Eye className="w-5 h-5" />,
        title: "Release Analytics",
        description: "Vercel Analytics tracks campaign performance in real time",
      },
    ],
    technologies: [
      { name: "Vite", color: "#646CFF" },
      { name: "React", color: "#61DAFB" },
      { name: "Vercel", color: "#000000" },
    ],
    metrics: [
      { label: "Release", value: "Thy Will Be Done EP" },
      { label: "Focus", value: "Day Seven single" },
      { label: "Analytics", value: "Vercel" },
    ],
    colors: {
      primary: "#1c1917",
      secondary: "#fafaf9",
      accent: "#78716c",
    },
    image: "/Mockups/saint.png",
  },
  {
    id: 15,
    title: "Stock Management System",
    subtitle: "Mobile-First Stocktaking App",
    description:
      "A mobile-first, real-time stocktaking app for distributed retail teams — stocktakers join a branch-isolated session with just a name and a 6-digit PIN, no accounts required.",
    longDescription:
      "Built to replace paper-based inventory counting across multiple store branches, SMS lets an admin spin up a stock-taking session scoped to one branch and hand out a 6-digit PIN. Stocktakers join from their phones with just a name and that PIN — no account creation, no password — and counts sync in real time so the admin sees branch-wide progress as it happens instead of reconciling spreadsheets afterward.",
    tags: ["Real-time", "Multi-branch", "Mobile-first"],
    url: "https://github.com/alvinyeboah/SMS",
    timeline: "Ongoing",
    year: "2026",
    role: "Full-Stack Developer",
    team: "Solo Project",
    features: [
      {
        icon: <LayoutGrid className="w-5 h-5" />,
        title: "Branch-Isolated Sessions",
        description: "Each stock-taking session is scoped to a single store branch",
      },
      {
        icon: <Users className="w-5 h-5" />,
        title: "PIN-Based Access",
        description: "Stocktakers join with a name and 6-digit PIN, no accounts needed",
      },
      {
        icon: <Wifi className="w-5 h-5" />,
        title: "Real-Time Sync",
        description: "Counts sync live so admins see branch-wide progress as it happens",
      },
    ],
    technologies: [
      { name: "Real-time Sync", color: "#16a34a" },
      { name: "Mobile-First", color: "#22c55e" },
    ],
    metrics: [
      { label: "Onboarding", value: "Name + PIN" },
      { label: "Scope", value: "Multi-branch" },
      { label: "Replaces", value: "Paper counts" },
    ],
    colors: {
      primary: "#16a34a",
      secondary: "#f0fdf4",
      accent: "#22c55e",
    },
    image: "/Mockups/sms.png",
  },
  {
    id: 16,
    title: "Alvin's Interactive Library",
    subtitle: "Browser Games Hub",
    description:
      "A personal hub of small interactive browser games and experiments — a network-infiltration puzzle, a cyber-botany sim, and a galaxy drift shooter — collected into one library-style landing page.",
    longDescription:
      "A collection point for standalone game experiments built for fun rather than production: 'HACK//ROOT' (a network-infiltration puzzle), 'Neon Roots' (a cyber-botany sim), and 'Solar Drift' (a galaxy shooter), each with its own distinct visual identity, served from a single dark, neon-accented library page with zero build tooling or external dependencies.",
    tags: ["JavaScript", "HTML5", "Canvas"],
    url: "https://github.com/alvinyeboah/gamelibrary",
    timeline: "Ongoing",
    year: "2025",
    role: "Creator & Developer",
    team: "Solo Project",
    features: [
      {
        icon: <Gamepad2 className="w-5 h-5" />,
        title: "Three Standalone Games",
        description: "HACK//ROOT, Neon Roots: Cyber-Botany, and Solar Drift: Galaxy",
      },
      {
        icon: <Sparkles className="w-5 h-5" />,
        title: "Distinct Art Direction",
        description: "Each game keeps its own visual identity within one shared shell",
      },
      {
        icon: <Code2 className="w-5 h-5" />,
        title: "Zero-Dependency Build",
        description: "Plain HTML5/Canvas games with no build tooling required",
      },
    ],
    technologies: [
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "HTML5 Canvas", color: "#E34F26" },
    ],
    metrics: [
      { label: "Games", value: "3" },
      { label: "Dependencies", value: "0" },
      { label: "Hosting", value: "Static" },
    ],
    colors: {
      primary: "#00f2ff",
      secondary: "#0a0a0a",
      accent: "#1a1a1a",
    },
    image: "/Mockups/alvingames.png",
  },
]