export const projects = [
  {
    id: "brand-campaign",
    title: "Aura Brand Campaign",
    subtitle: "Coordinated Product Launch",
    shortDescription: "A multi-platform brand launch combining programmatic image synthesis and custom copy models to coordinate weekly media assets.",
    category: "AI Social Media Campaign",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    tags: ["Stable Diffusion", "Claude 3.5", "n8n", "React"],
    problem: "A luxury lifestyle brand needed to launch its new product line across three major social platforms simultaneously. Traditional media agencies quoted a 4-week timeline and a high budget, which did not align with the client's goal of launching in 48 hours.",
    solution: "We designed a programmatic marketing pipeline. The workflow ingested brand assets, generated high-fidelity product placement graphics using Stable Diffusion, drafted channel-specific caption copy with Claude, and scheduled the assets automatically through an n8n webhook framework.",
    aiStack: "Stable Diffusion XL, Claude 3.5 Sonnet, n8n Orchestration.",
    businessImpact: "Programmatic campaign launched in under 36 hours. Brand reach increased by 180% and engagement rates exceeded the historical baseline by 2.4x within the first 7 days.",
    architecture: `[Brand Media Upload]
       ↓
[Stable Diffusion Model] ( programu-based placement synthesis )
       ↓
[Claude 3.5 Copywriter] ( captions and tone adaptation )
       ↓
[n8n Automation Hub]
       ↓
[Scheduled Channel Dispatches (LinkedIn, Instagram, X)]`,
    timeline: "2 Weeks",
    technologies: ["React", "Python", "n8n", "Stable Diffusion API", "Claude API", "Buffer API"],
    challenges: "Maintaining accurate product proportions and matching branding color codes across synthetic environments.",
    lessons: "Conditioning generation outputs with specific control net boundaries prevented visual drift and secured brand design specs.",
    demoUrl: "https://example.com/aura-campaign-demo",
    githubUrl: "https://github.com/example/aura-campaign",
    metrics: [
      { label: "Assets Created", value: "40+", highlight: true },
      { label: "Reach Jump", value: "+180%", highlight: true },
      { label: "Cost Efficiency", value: "85%", highlight: false }
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80", caption: "programmatic content generation and scheduling flow overview." }
    ]
  },
  {
    id: "saas-video-promo",
    title: "Stratos SaaS Promo",
    subtitle: "Cinematic Product Trailer",
    shortDescription: "An Apple-style video ad for a SaaS launch, designed and developed using advanced video generation models and synchronized voiceover synthesis.",
    category: "AI Video Advertising",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    tags: ["Runway Gen-3", "ElevenLabs", "Sora", "Luma"],
    problem: "A software startup required a premium product reveal video for their launch. Hiring a traditional film production crew, renting studio gear, and hiring voice actors was cost-prohibitive and slow.",
    solution: "We engineered a modular video compilation workflow. The process used Sora and Runway Gen-3 to generate high-resolution abstract interface animations, ElevenLabs to synthesize realistic script narrations, and custom editing protocols to combine the assets dynamically.",
    aiStack: "Runway Gen-3 Alpha, Sora, ElevenLabs Voice Synthesis, Luma Dream Machine.",
    businessImpact: "Generated a professional 60-second product trailer in 5 days. Post-launch demo signups increased by 45%, and the trailer received 250,000 organic views on social networks.",
    architecture: `[Launch Script & Storyboard]
       ↓
[ElevenLabs Audio Generator]
       ↓
[Runway & Sora Video Synthesizer] ( frame-matching and animations )
       ↓
[Programmatic Compilation & Sync]
       ↓
[High-Resolution MP4 Trailer]`,
    timeline: "3 Weeks",
    technologies: ["Runway API", "ElevenLabs SDK", "Python Scripting", "React Player Interface"],
    challenges: "Syncing voiceover pacing with moving video assets programmatically to avoid awkward visual transitions.",
    lessons: "Parsing vocal timestamps using script phonemes allowed video generation pacing to adjust automatically to voice shifts.",
    demoUrl: "https://example.com/stratos-promo-demo",
    githubUrl: "https://github.com/example/stratos-video",
    metrics: [
      { label: "Development Time", value: "5 Days", highlight: true },
      { label: "Organic Views", value: "250k", highlight: true },
      { label: "Trailer Signups", value: "+45%", highlight: false }
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80", caption: "trailer timeline timeline matching script outputs with visuals." }
    ]
  },
  {
    id: "operations-automation",
    title: "Logix Logistics Engine",
    subtitle: "Enterprise Operations Workflow Hub",
    shortDescription: "An automated workflow engine that parses vendor paperwork, maps records, and coordinates business tools.",
    category: "AI Automation",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    tags: ["n8n", "Gemini 1.5", "FastAPI", "PostgreSQL"],
    problem: "A global distribution business spent 40 employee hours per week manually auditing shipping bills, verifying database entries, and updating client trackers. Mismatched fields regularly caused delivery delays.",
    solution: "We built an automation engine using n8n and FastAPI. The engine triggers upon new email invoices, executes Gemini 1.5 Pro to extract key metadata, matches rows in a PostgreSQL database, and coordinates warnings to Slack.",
    aiStack: "Gemini 1.5 Pro (document ingestion), n8n workflow engine.",
    businessImpact: "Reduced manual operations by 92%. Saved 36 staff hours weekly while bringing data entry accuracy to 100%.",
    architecture: `[Vendor Bill Email]
       ↓
[n8n Webhook Listener]
       ↓
[FastAPI Extraction Engine] ( calls Gemini 1.5 Pro with custom schema )
       ↓
[PostgreSQL Database Audit]
       ↓
[Slack Alert System & HubSpot Sync]`,
    timeline: "4 Weeks",
    technologies: ["n8n", "FastAPI", "Python", "PostgreSQL", "Redis", "Slack API"],
    challenges: "Handling highly distorted scanned bill images and complex multi-page PDF documents.",
    lessons: "Applying pre-filtering passes to PDFs (contrast adjustments, resizing) before model ingestion reduced token extraction failures to nearly 0%.",
    demoUrl: "https://example.com/logix-demo",
    githubUrl: "https://github.com/example/logix-engine",
    metrics: [
      { label: "Operations Cost", value: "-92%", highlight: true },
      { label: "Staff Time Saved", value: "36h/wk", highlight: true },
      { label: "Parser Accuracy", value: "100%", highlight: false }
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80", caption: "operations dashboard listing real-time bill ingestion stats." }
    ]
  },
  {
    id: "context-intelligence",
    title: "Clarify Doc Analyzer",
    subtitle: "Compliance Auditing Portal",
    shortDescription: "An intuitive web dashboard where teams audit documents, run compliance checks, and index semantic findings.",
    category: "AI Product",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "FastAPI", "Claude 3.5", "Pinecone"],
    problem: "Corporate compliance officers spent hours searching thousands of legal pages to locate non-standard terms. Manual searches often missed critical liability clauses, leading to legal risks.",
    solution: "We designed a document analysis platform. The frontend processes drag-and-drop uploads, segments PDFs in FastAPI, queries Pinecone to identify anomalous clauses, and displays results in a side-by-side compliance editor.",
    aiStack: "Claude 3.5 Sonnet, Pinecone VectorDB, OpenAI Embeddings.",
    businessImpact: "Audit speeds increased by 8.5x. Legal teams flagged 100% of compliance mismatches within the first 2 minutes of document ingestion.",
    architecture: `[PDF Upload Interface]
       ↓
[FastAPI Ingestion] ( chunks PDF pages )
       ↓
[Pinecone Vector Store query] ( isolates anomalous liability clauses )
       ↓
[Claude 3.5 Sonnet evaluator]
       ↓
[React Side-by-Side Highlights Dashboard]`,
    timeline: "6 Weeks",
    technologies: ["React", "FastAPI", "Pinecone VectorDB", "Python", "AWS S3", "Vercel"],
    challenges: "Connecting LLM compliance output targets to precise text coordinates inside the browser PDF reader.",
    lessons: "Adding a layout-aware PDF indexing parser in Python allowed the backend to pass coordinate maps to the React interface.",
    demoUrl: "https://example.com/clarify-demo",
    githubUrl: "https://github.com/example/clarify",
    metrics: [
      { label: "Audit Acceleration", value: "8.5x", highlight: true },
      { label: "Risk Mitigation", value: "100%", highlight: true },
      { label: "Doc Load Speed", value: "< 2s", highlight: false }
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=800&q=80", caption: "compliance highlight dashboard comparing sections." }
    ]
  }
];
