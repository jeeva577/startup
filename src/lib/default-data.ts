import { CmsDatabase } from "./types";

export const PROCESS_STAGES = [
  {
    step: "01",
    title: "Discover",
    short: "Understand client requirements.",
    description:
      "We immerse ourselves in your business model, audience, market landscape, technical constraints, and growth objectives before writing a line of code or drawing a wireframe.",
    outputs: [
      "Stakeholder Discovery Brief",
      "Audience & Competitor Audit",
      "Technical & Scope Blueprint",
    ],
  },
  {
    step: "02",
    title: "Strategize",
    short: "Plan the right solution.",
    description:
      "We translate research into a clear architecture—defining brand positioning, information hierarchy, tech stack, automation workflows, and measurable milestones.",
    outputs: [
      "System & Experience Architecture",
      "Brand & Channel Strategy",
      "Delivery Roadmap & KPIs",
    ],
  },
  {
    step: "03",
    title: "Design",
    short: "Create the visual experience.",
    description:
      "Our creative directors and product designers craft cohesive design systems, interactive prototypes, 3D renders, and motion studies engineered for clarity and distinction.",
    outputs: [
      "Visual Identity & UI Systems",
      "Interactive Prototypes",
      "3D & Motion Storyboards",
    ],
  },
  {
    step: "04",
    title: "Develop",
    short: "Build and implement.",
    description:
      "Engineers, automation specialists, and producers bring the blueprint to life using modern web frameworks, scalable APIs, AI integrations, and rigorous QA testing.",
    outputs: [
      "Production Web & Software Code",
      "AI & Workflow Integrations",
      "Cross-Device & Security QA",
    ],
  },
  {
    step: "05",
    title: "Launch",
    short: "Deliver the final solution.",
    description:
      "We coordinate seamless deployment, domain & analytics configuration, team handover documentation, and launch campaign readiness with zero guesswork.",
    outputs: [
      "Production Deployment",
      "Analytics & Tracking Setup",
      "Team Handover & Guidelines",
    ],
  },
  {
    step: "06",
    title: "Optimize",
    short: "Monitor and improve.",
    description:
      "Post-launch, we monitor conversion funnels, Core Web Vitals, ad performance, and automation reliability—iterating continuously to compound results.",
    outputs: [
      "Performance & Funnel Audits",
      "Iterative UX & Ad Refinement",
      "Ongoing Maintenance & Scaling",
    ],
  },
] as const;

export const TECH_STACK = [
  { name: "Next.js & React", category: "Frontend Engineering" },
  { name: "TypeScript", category: "Type-Safe Architecture" },
  { name: "Tailwind CSS", category: "Design Systems" },
  { name: "Framer Motion", category: "Interactive Motion" },
  { name: "Node.js & APIs", category: "Backend Services" },
  { name: "PostgreSQL & MongoDB", category: "Scalable Databases" },
  { name: "Figma & Illustrator", category: "Brand & UI Design" },
  { name: "Blender & Cinema 4D", category: "3D Visualization" },
  { name: "After Effects & Premiere", category: "Motion & Video" },
  { name: "OpenAI & LLM Workflows", category: "AI Integrations" },
  { name: "WhatsApp Cloud API", category: "Messaging Automation" },
  { name: "Google & Meta Ads", category: "Performance Growth" },
];

export const DEFAULT_CMS_DATA: CmsDatabase = {
  site: {
    brandName: "AETHERA STUDIO",
    brandTagline: "Design · Engineering · AI Automation",
    heroHeadline: "Transforming Ideas Into Powerful Digital Experiences.",
    heroSubheadline:
      "We build brands, digital products, and intelligent solutions that help businesses grow, connect, and stand out.",
    companyIntro:
      "Aethera Studio is a multidisciplinary digital agency and technology partner uniting brand architecture, full-stack software engineering, 3D product visualization, and AI-powered automation under one roof.",
    mission:
      "To empower ambitious organizations with cohesive digital ecosystems—combining timeless design craft, resilient engineering, and practical artificial intelligence that simplify operations and elevate customer trust.",
    vision:
      "To set a higher standard for modern agencies where strategy, aesthetics, software, and automation operate as a single unified engine rather than disconnected silos.",
    approach:
      "Every engagement begins with clarity. Instead of applying cookie-cutter templates, we pair senior design direction with systems engineering so your brand identity, website, content engine, and automated workflows reinforce one another seamlessly.",
    contactEmail: "hello@youragency.example",
    contactPhone: "+1 (555) 010-2400",
    whatsappNumber: "15550102400",
    location: "[City, Country — Customize in Admin]",
    socialLinks: [
      { label: "LinkedIn", url: "https://linkedin.com" },
      { label: "Instagram", url: "https://instagram.com" },
      { label: "Behance", url: "https://behance.net" },
      { label: "X / Twitter", url: "https://x.com" },
    ],
    team: [
      {
        id: "team-1",
        name: "Lead Creative Director (Placeholder)",
        role: "Brand Architecture & Art Direction",
        specialty: "Visual Identity, Packaging & Design Systems",
        bio: "Editable placeholder profile — replace with your creative director's name, credentials, and studio focus via the Admin CMS.",
        initials: "CD",
        accent: "amber",
      },
      {
        id: "team-2",
        name: "Principal Software Architect (Placeholder)",
        role: "Full-Stack & Platform Engineering",
        specialty: "Next.js, Custom Web Apps, CRM/ERP & APIs",
        bio: "Editable placeholder profile — replace with your technical lead's biography and engineering specialties via the Admin CMS.",
        initials: "SA",
        accent: "indigo",
      },
      {
        id: "team-3",
        name: "Head of 3D & Motion (Placeholder)",
        role: "Product Visualization & Film",
        specialty: "CGI Product Renders, Motion Graphics & Reels",
        bio: "Editable placeholder profile — replace with your 3D and video production lead's details via the Admin CMS.",
        initials: "3D",
        accent: "emerald",
      },
      {
        id: "team-4",
        name: "AI & Growth Strategist (Placeholder)",
        role: "Automation & Performance Marketing",
        specialty: "AI Chatbots, WhatsApp Flows, SEO & Paid Media",
        bio: "Editable placeholder profile — replace with your AI automation and digital marketing lead's profile via the Admin CMS.",
        initials: "AI",
        accent: "rose",
      },
    ],
    stats: [
      {
        id: "stat-1",
        label: "Core Service Disciplines",
        value: "05",
        note: "Branding, Software, Social/Web Ops, 3D/Video, and AI & Growth",
        isPlaceholder: false,
      },
      {
        id: "stat-2",
        label: "Delivery Framework",
        value: "6 Stages",
        note: "Discover, Strategize, Design, Develop, Launch, Optimize",
        isPlaceholder: false,
      },
      {
        id: "stat-3",
        label: "Projects Delivered (Placeholder)",
        value: "[Add Metric]",
        note: "Editable achievement slot — update with verified launch count in Admin",
        isPlaceholder: true,
      },
      {
        id: "stat-4",
        label: "Client Retention / Avg. ROI (Placeholder)",
        value: "[Add Metric]",
        note: "Editable achievement slot — add verified partner metrics when available",
        isPlaceholder: true,
      },
    ],
  },
  services: [
    {
      id: "service-01",
      code: "SERVICE 01",
      slug: "branding-brand-design",
      title: "Branding & Brand Design",
      shortTitle: "Branding & Identity",
      tagline: "Distinctive visual systems built for instant recognition and enduring authority.",
      shortDescription:
        "From strategic positioning and bespoke logo systems to packaging, stationery, and comprehensive brand guidelines that command trust across every touchpoint.",
      whatItIs:
        "Branding & Brand Design is the foundational craft of defining how your company looks, sounds, and feels in the market. We architect cohesive identity ecosystems spanning strategy, typography, color systems, print collateral, packaging, and digital brand kits.",
      problemsSolved: [
        "Inconsistent visuals across website, packaging, and social channels",
        "Generic logos or outdated identity that fail to differentiate from competitors",
        "Lack of documented brand guidelines for internal teams and vendors",
        "Low perceived value when pitching enterprise clients or retail buyers",
      ],
      deliverables: [
        "Brand Strategy",
        "Logo Design & Visual Identity",
        "Brand Guidelines",
        "Stationery Design",
        "Packaging & Label Design",
        "Company Profiles & Brochures",
        "Product Catalogues",
        "Business Cards, Flyers & Banners",
        "Social Media Branding",
        "Marketing Collateral",
        "Brand Consultation",
      ],
      processSteps: [
        {
          title: "Brand Audit & Positioning",
          detail: "Clarify audience perception, competitive whitespace, and core brand narrative.",
        },
        {
          title: "Concept Direction & Logo Craft",
          detail: "Explore bespoke marks, typographic pairings, and geometric identity systems.",
        },
        {
          title: "Collateral & Packaging Extension",
          detail: "Translate the core system across print, packaging, pitch decks, and social templates.",
        },
        {
          title: "Brand Book Handover",
          detail: "Deliver source files, usage rules, color specs, and scalable asset libraries.",
        },
      ],
      visualExampleImage: "/images/branding-showcase.jpg",
      visualExampleCaption:
        "Studio Showcase: Tactile monochrome stationery, geometric emblem embossing, and luxury packaging direction.",
      accentColor: "amber",
      iconName: "Palette",
    },
    {
      id: "service-02",
      code: "SERVICE 02",
      slug: "website-software-development",
      title: "Website & Software Development",
      shortTitle: "Web & Software",
      tagline: "High-speed interfaces, scalable web platforms, and custom business software.",
      shortDescription:
        "Custom UI/UX design, conversion-focused corporate sites, e-commerce platforms, custom web apps, and tailored CRM & ERP systems engineered for reliability.",
      whatItIs:
        "We design and engineer fast, accessible, and maintainable digital products—ranging from interactive marketing websites and e-commerce storefronts to bespoke SaaS platforms, internal dashboards, and enterprise CRM/ERP workflows.",
      problemsSolved: [
        "Slow, template-bound websites with poor mobile experience and weak SEO",
        "Disconnected spreadsheets and manual workflows that need custom CRM/ERP software",
        "High bounce rates caused by confusing navigation and dated UI/UX",
        "Fragile codebases without long-term maintenance or security oversight",
      ],
      deliverables: [
        "UI/UX Design",
        "Corporate & Business Websites",
        "Portfolio Websites & Landing Pages",
        "E-commerce Development",
        "Custom Web Applications",
        "Custom Software Development",
        "CRM & ERP Solutions",
        "Website Maintenance",
        "SEO Optimization",
      ],
      processSteps: [
        {
          title: "UX Architecture & Wireframing",
          detail: "Map user journeys, information hierarchy, and technical data models.",
        },
        {
          title: "Interactive UI Design System",
          detail: "Build responsive components, motion specs, and accessible contrast standards.",
        },
        {
          title: "Full-Stack Engineering & QA",
          detail: "Develop frontend, backend APIs, databases, and SEO foundations with clean code.",
        },
        {
          title: "Deployment & Ongoing Care",
          detail: "Ship with performance monitoring, backups, and proactive maintenance.",
        },
      ],
      visualExampleImage: "/images/web-dev-showcase.jpg",
      visualExampleCaption:
        "Studio Showcase: Modular dark-mode SaaS architecture with real-time telemetry and responsive UI grids.",
      accentColor: "indigo",
      iconName: "Code2",
    },
    {
      id: "service-03",
      code: "SERVICE 03",
      slug: "web-social-media-management",
      title: "Web & Social Media Management",
      shortTitle: "Web & Social Ops",
      tagline: "Consistent digital presence, active community care, and transparent reporting.",
      shortDescription:
        "End-to-end editorial planning, social scheduling, website content updates, blog publishing, reputation care, and actionable monthly analytics.",
      whatItIs:
        "A thriving digital presence requires steady momentum after launch. We act as your embedded digital operations team—keeping your website fresh, your social channels active and cohesive, and your leadership informed with clear performance insights.",
      problemsSolved: [
        "Inconsistent posting schedules and dormant brand channels",
        "Outdated website pages, announcements, and unmaintained blog sections",
        "Unanswered audience comments or unmonitored online brand sentiment",
        "Lack of clear visibility into which content drives engagement and traffic",
      ],
      deliverables: [
        "Social Media Management",
        "Content Planning & Scheduling",
        "Community Management",
        "Website Updates",
        "Blog Management",
        "Performance Reports",
        "Analytics",
        "Reputation Management",
      ],
      processSteps: [
        {
          title: "Editorial Calendar & Tone Setup",
          detail: "Align monthly content pillars with launches, seasonal campaigns, and brand voice.",
        },
        {
          title: "Content Publishing & Site Sync",
          detail: "Publish scheduled posts, blog articles, and timely website updates simultaneously.",
        },
        {
          title: "Community & Reputation Care",
          detail: "Respond promptly to inquiries, moderate discussions, and track brand mentions.",
        },
        {
          title: "Analytics & Strategy Calibration",
          detail: "Deliver executive performance reports and refine next month's content mix.",
        },
      ],
      visualExampleImage: "/images/social-media-showcase.jpg",
      visualExampleCaption:
        "Studio Showcase: Multi-channel editorial cadence, campaign storyboards, and performance tracking workflows.",
      accentColor: "cyan",
      iconName: "Share2",
    },
    {
      id: "service-04",
      code: "SERVICE 04",
      slug: "product-visualization-video-production",
      title: "Product Visualization & Video Production",
      shortTitle: "3D & Video Studio",
      tagline: "Photorealistic 3D product renders, motion graphics, and commercial films.",
      shortDescription:
        "Studio-grade 3D rendering, packaging visualization, explainer videos, promotional reels, product animations, and crisp narrative video editing.",
      whatItIs:
        "Before a physical product hits shelves—or when a complex digital service needs instant clarity—our 3D visualization and video production studio crafts photorealistic renders, kinetic motion graphics, and brand films that captivate audiences.",
      problemsSolved: [
        "Expensive or logistically difficult physical product photography shoots",
        "Complex products that prospects struggle to understand through static text alone",
        "Low scroll-stop rates on social platforms and ad campaigns",
        "Early-stage packaging or hardware concepts needing investor-ready visuals",
      ],
      deliverables: [
        "3D Product Rendering",
        "Product Mockups",
        "Packaging Visualization",
        "Explainer Videos",
        "Brand & Corporate Films",
        "Promotional Reels",
        "Motion Graphics",
        "Product Animation",
        "Video Editing",
      ],
      processSteps: [
        {
          title: "Script, Moodboard & Storyboard",
          detail: "Define camera angles, lighting atmosphere, pacing, and narrative hooks.",
        },
        {
          title: "3D Modeling & Material Look-Dev",
          detail: "Craft physically accurate textures, reflections, and packaging geometry.",
        },
        {
          title: "Animation, Motion & Lighting",
          detail: "Render fluid product reveals, UI callouts, and kinetic typography sequences.",
        },
        {
          title: "Color Grade, Sound & Mastering",
          detail: "Deliver multi-aspect masters optimized for web, broadcast, and social reels.",
        },
      ],
      visualExampleImage: "/images/3d-viz-showcase.jpg",
      visualExampleCaption:
        "Studio Showcase: Commercial CGI hardware and smoked-glass packaging render with studio rim lighting.",
      accentColor: "emerald",
      iconName: "Box",
    },
    {
      id: "service-05",
      code: "SERVICE 05",
      slug: "digital-marketing-ai-automation",
      title: "Digital Marketing, AI & Automation",
      shortTitle: "Marketing & AI",
      tagline: "Precision growth campaigns paired with intelligent AI chatbots and workflow automation.",
      shortDescription:
        "Full-funnel SEO, Google & Meta Ads, high-converting creatives, AI chatbots, WhatsApp automation, and custom business workflow integrations.",
      whatItIs:
        "We fuse performance marketing with practical artificial intelligence. Beyond driving qualified traffic through search, paid media, and persuasive copy, we automate lead capture, WhatsApp conversations, CRM routing, and internal operations.",
      problemsSolved: [
        "Ad spend wasted on untargeted audiences and weak campaign creatives",
        "Slow lead response times losing high-intent prospects after hours",
        "Repetitive manual data entry between forms, WhatsApp, email, and CRMs",
        "Disconnected marketing channels without unified ROI attribution",
      ],
      deliverables: [
        "Digital Marketing Strategy",
        "SEO & Content Marketing",
        "Google Ads & Meta Ads",
        "WhatsApp Automation",
        "AI Chatbots",
        "AI Integrations",
        "Business Workflow Automation",
        "Lead Generation",
        "Copywriting",
        "Campaign Creatives",
        "Performance Analysis",
      ],
      processSteps: [
        {
          title: "Funnel & Workflow Diagnostic",
          detail: "Identify high-leverage acquisition channels and manual operational bottlenecks.",
        },
        {
          title: "Campaign & AI Agent Architecture",
          detail: "Craft ad creatives, landing copy, AI knowledge bases, and WhatsApp flows.",
        },
        {
          title: "Launch & API Integration",
          detail: "Connect ad platforms, chatbots, email pipelines, and CRM webhooks cleanly.",
        },
        {
          title: "Continuous Attribution & Tuning",
          detail: "Optimize CPA, conversion rates, and automated response accuracy weekly.",
        },
      ],
      visualExampleImage: "/images/ai-automation-showcase.jpg",
      visualExampleCaption:
        "Studio Showcase: Connected AI automation nodes, WhatsApp routing, and performance marketing intelligence.",
      accentColor: "rose",
      iconName: "Sparkles",
    },
  ],
  portfolio: [
    {
      id: "proj-1",
      title: "Monolith Tactile Brand System",
      category: "Branding",
      summary:
        "Sample identity system demonstrating geometric monogram architecture, packaging specifications, and executive print collateral.",
      challenge:
        "Demonstrate how an emerging hardware or luxury B2B brand unifies physical stationery, packaging, and digital touchpoints.",
      solution:
        "Constructed a modular monochrome grid, custom geometric emblem, embossed packaging templates, and a 40-page digital brand manual.",
      deliverables: [
        "Logo & Monogram System",
        "Brand Guidelines",
        "Stationery & Packaging",
        "Company Profile",
      ],
      tools: ["Figma", "Adobe Illustrator", "Print Spec Pipeline"],
      image: "/images/branding-showcase.jpg",
      isDemo: true,
      featured: true,
      year: "Demo Concept",
    },
    {
      id: "proj-2",
      title: "Vanguard Cloud Operations Platform",
      category: "Web Development",
      summary:
        "Sample full-stack SaaS web application and marketing portal featuring dark-mode telemetry UI, role-based portals, and sub-second navigation.",
      challenge:
        "Illustrate how complex B2B software capabilities can be communicated clearly while delivering an intuitive enterprise web app.",
      solution:
        "Designed an accessible component architecture in Next.js and TypeScript with interactive workflow previews and structured SEO.",
      deliverables: [
        "UI/UX Design System",
        "Corporate Web Portal",
        "Custom Web Application",
        "Technical SEO",
      ],
      tools: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      image: "/images/web-dev-showcase.jpg",
      isDemo: true,
      featured: true,
      year: "Demo Concept",
    },
    {
      id: "proj-3",
      title: "OmniPulse Editorial & Campaign Engine",
      category: "Social Media",
      summary:
        "Sample multi-platform social content system, launch reel cadence, and monthly analytics dashboard for lifestyle and tech brands.",
      challenge:
        "Maintain cohesive visual storytelling across short-form video, carousels, blog content, and real-time community engagement.",
      solution:
        "Created reusable motion templates, a 30-day editorial publishing matrix, and automated cross-channel performance reporting.",
      deliverables: [
        "Social Media Branding",
        "Content Calendar",
        "Community Playbook",
        "Analytics Reporting",
      ],
      tools: ["Figma", "Premiere Pro", "Meta Business Suite", "GA4"],
      image: "/images/social-media-showcase.jpg",
      isDemo: true,
      featured: false,
      year: "Demo Concept",
    },
    {
      id: "proj-4",
      title: "Aether Node Hardware & Glass Packaging",
      category: "3D Visualization",
      summary:
        "Sample commercial 3D CGI product visualization and exploded-view animation concept for pre-launch hardware and luxury packaging.",
      challenge:
        "Produce studio-grade product imagery and launch animations before physical tooling and studio photography are finalized.",
      solution:
        "Modeled physically accurate matte aluminum and smoked-glass shaders with dramatic rim lighting and 4K turntables.",
      deliverables: [
        "3D Product Rendering",
        "Packaging Visualization",
        "Product Animation",
        "Launch Keyframes",
      ],
      tools: ["Blender", "Octane Render", "After Effects"],
      image: "/images/3d-viz-showcase.jpg",
      isDemo: true,
      featured: true,
      year: "Demo Concept",
    },
    {
      id: "proj-5",
      title: "NexusFlow AI Lead & WhatsApp Concierge",
      category: "Digital Marketing",
      summary:
        "Sample performance marketing funnel connected to an AI qualification chatbot, WhatsApp Cloud automation, and instant CRM sync.",
      challenge:
        "Bridge paid search/social lead generation with instantaneous 24/7 prospect qualification and automated appointment routing.",
      solution:
        "Combined high-intent Google & Meta Ads creatives with an LLM-assisted WhatsApp & web triage workflow synced directly to CRM stages.",
      deliverables: [
        "Google & Meta Ad Creatives",
        "AI Chatbot Integration",
        "WhatsApp Automation",
        "Funnel Attribution",
      ],
      tools: ["OpenAI API", "WhatsApp Cloud API", "Google Ads", "Webhooks"],
      image: "/images/ai-automation-showcase.jpg",
      isDemo: true,
      featured: true,
      year: "Demo Concept",
    },
  ],
  testimonials: [
    {
      id: "test-1",
      quote:
        "Sample Placeholder Quote — Replace this slot through the Admin CMS once your first client review is approved for publication.",
      authorName: "Client Partner Name (Placeholder)",
      authorRole: "Founder / Executive Role",
      company: "Partner Organization (Demo)",
      isPlaceholder: true,
    },
    {
      id: "test-2",
      quote:
        "Sample Placeholder Quote — Highlight how brand design, web engineering, and automation impacted their launch workflow when verified feedback is ready.",
      authorName: "Marketing Director (Placeholder)",
      authorRole: "Head of Digital Growth",
      company: "Enterprise Client (Demo)",
      isPlaceholder: true,
    },
    {
      id: "test-3",
      quote:
        "Sample Placeholder Quote — Use this third slot for a verified 3D production or AI integration client endorsement managed directly from the dashboard.",
      authorName: "Product Lead (Placeholder)",
      authorRole: "VP of Product",
      company: "Technology Venture (Demo)",
      isPlaceholder: true,
    },
  ],
  enquiries: [],
};
