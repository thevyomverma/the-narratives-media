import {
  Megaphone,
  Landmark,
  Building2,
  Newspaper,
  Share2,
  Clapperboard,
  Compass,
  ShieldCheck,
  Users,
  Vote,
  AlertTriangle,
  BarChart3,
  Plane,
  Rocket,
  Award,
  HeartHandshake,
  Brain,
  Network,
  FileCheck2,
  Database,
  UserCheck,
  Activity,
  Layers,
  Cpu,
  GraduationCap,
  HeartPulse,
  HardHat,
  Briefcase,
  Lightbulb,
  MonitorSmartphone,
  ShoppingBag,
  Home,
  Car,
  type LucideIcon,
} from "lucide-react";

/* ---------------- Stats ---------------- */
export const stats = [
  { value: 1000, suffix: "+", label: "Creators & Influencers" },
  { value: 500, suffix: "M+", label: "Campaign Reach" },
  { value: 100, suffix: "+", label: "Campaigns Executed" },
  { value: 50, suffix: "+", label: "Brands & Organizations Served" },
  { value: 8, suffix: "+", label: "Major Platforms Managed" },
];

export const trustBar = [
  { value: "100+", label: "Campaigns Executed" },
  { value: "1000+", label: "Influencer Network" },
  { value: "500M+", label: "Digital Reach Generated" },
  { value: "20+", label: "States Covered" },
  { value: "8+", label: "Platforms Managed" },
];

/* ---------------- Services ---------------- */
export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  description: string;
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    icon: Megaphone,
    description:
      "End-to-end influencer campaign design and execution across a verified nationwide network of 1000+ creators, from nano voices to celebrity talent.",
    benefits: ["Verified creator network", "Audience-matched selection", "Performance-based execution"],
  },
  {
    slug: "political-communication",
    title: "Political Communication",
    icon: Landmark,
    description:
      "Message architecture, digital outreach and perception management programs for political organizations and public leaders.",
    benefits: ["Constituency-level targeting", "Message discipline frameworks", "Rapid-response capability"],
  },
  {
    slug: "government-outreach",
    title: "Government Outreach Campaigns",
    icon: Building2,
    description:
      "Large-scale citizen communication programs for ministries, departments and public institutions, built for compliance and measurable reach.",
    benefits: ["Multilingual campaign design", "Scheme awareness at scale", "Audit-ready reporting"],
  },
  {
    slug: "digital-pr",
    title: "Digital Public Relations",
    icon: Newspaper,
    description:
      "Earned media, digital press outreach and thought-leadership programs that build authority across news and social ecosystems.",
    benefits: ["Media relationship network", "Narrative-led storytelling", "Measurable share of voice"],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    icon: Share2,
    description:
      "Full-stack management of institutional and brand presences — strategy, content calendars, community and governance across 8+ platforms.",
    benefits: ["Always-on publishing", "Community management", "Platform governance & safety"],
  },
  {
    slug: "content-production",
    title: "Content Production",
    icon: Clapperboard,
    description:
      "In-house studio capability for films, reels, motion graphics, photography and regional-language content engineered for each platform.",
    benefits: ["Platform-native formats", "Regional language production", "Rapid turnaround pipelines"],
  },
  {
    slug: "narrative-strategy",
    title: "Narrative Strategy",
    icon: Compass,
    description:
      "Research-driven narrative architecture: defining what an institution stands for, how it speaks and how its story compounds over time.",
    benefits: ["Audience & sentiment research", "Message house development", "Long-horizon narrative roadmaps"],
  },
  {
    slug: "reputation-management",
    title: "Online Reputation Management",
    icon: ShieldCheck,
    description:
      "Continuous monitoring, search-layer hygiene and structured response systems that protect institutional and leadership reputation.",
    benefits: ["24/7 sentiment monitoring", "Search result management", "Structured escalation protocols"],
  },
  {
    slug: "public-awareness",
    title: "Public Awareness Campaigns",
    icon: Users,
    description:
      "Behaviour-change and civic awareness programs that move public understanding on health, safety, environment and social priorities.",
    benefits: ["Behaviour-science frameworks", "Grassroots creator activation", "Impact measurement"],
  },
  {
    slug: "election-communication",
    title: "Election Communication Strategy",
    icon: Vote,
    description:
      "Integrated war-room capability covering digital strategy, creator ecosystems, ground-truth listening and daily message cycles.",
    benefits: ["War-room operations", "Booth-level digital mapping", "Daily narrative cycles"],
  },
  {
    slug: "crisis-communication",
    title: "Crisis Communication",
    icon: AlertTriangle,
    description:
      "Pre-built playbooks, rapid-response teams and real-time monitoring that contain incidents before they define the story.",
    benefits: ["Crisis playbooks & simulation", "Golden-hour response teams", "Post-crisis recovery plans"],
  },
  {
    slug: "digital-campaign-management",
    title: "Digital Campaign Management",
    icon: BarChart3,
    description:
      "Unified planning, execution and optimization of paid, owned and earned digital campaigns under a single accountable team.",
    benefits: ["Single accountable team", "Cross-platform orchestration", "ROI-driven optimization"],
  },
];

/* ---------------- Platforms ---------------- */
export const platforms = [
  { name: "Instagram", handle: "Reels · Stories · Collabs", reach: "Pan-India youth & urban audiences" },
  { name: "X (Twitter)", handle: "Trends · Spaces · Threads", reach: "Policy, media & opinion leaders" },
  { name: "YouTube", handle: "Long-form · Shorts · Live", reach: "Deep-engagement storytelling" },
  { name: "Facebook", handle: "Pages · Groups · Video", reach: "Mass & semi-urban reach" },
  { name: "LinkedIn", handle: "Thought Leadership", reach: "Enterprise & institutional audiences" },
  { name: "ShareChat", handle: "Regional Content", reach: "15+ Indian languages" },
  { name: "Moj", handle: "Short Video", reach: "Bharat-first creator economy" },
  { name: "Josh", handle: "Short Video", reach: "Tier 2/3 audience engagement" },
];

export const platformPillars = ["Strategy", "Creator Network", "Content Distribution", "Analytics"];

/* ---------------- Solutions ---------------- */
export type Solution = {
  slug: string;
  title: string;
  icon: LucideIcon;
  description: string;
  outcomes: string[];
};

export const solutions: Solution[] = [
  {
    slug: "government-communication",
    title: "Government Communication",
    icon: Landmark,
    description:
      "Integrated communication programs that help ministries and departments inform citizens, build trust and demonstrate delivery.",
    outcomes: ["Scheme awareness uplift", "Citizen trust indices", "Verified reach reporting"],
  },
  {
    slug: "tourism-promotion",
    title: "Tourism Promotion",
    icon: Plane,
    description:
      "Destination storytelling powered by travel creators, cinematic content and seasonal campaign waves for state tourism boards.",
    outcomes: ["Destination search growth", "Creator-led itineraries", "Season-on-season visitor lift"],
  },
  {
    slug: "public-awareness-campaigns",
    title: "Public Awareness Campaigns",
    icon: Users,
    description:
      "Multi-phase awareness programs on health, safety, environment and civic priorities, measured against behaviour outcomes.",
    outcomes: ["Message recall measurement", "Multilingual penetration", "Community amplification"],
  },
  {
    slug: "election-campaign-management",
    title: "Election Campaign Management",
    icon: Vote,
    description:
      "Full-spectrum digital election infrastructure: war rooms, creator networks, listening systems and daily narrative operations.",
    outcomes: ["Constituency intelligence", "Daily narrative dominance", "Rapid-response coverage"],
  },
  {
    slug: "corporate-brand-building",
    title: "Corporate Brand Building",
    icon: Building2,
    description:
      "Long-term reputation and visibility programs for enterprises — leadership profiling, employer brand and category authority.",
    outcomes: ["Executive visibility", "Category share of voice", "Talent brand strength"],
  },
  {
    slug: "product-launch-campaigns",
    title: "Product Launch Campaigns",
    icon: Rocket,
    description:
      "High-velocity launch systems combining creator seeding, coordinated content drops and conversion-focused amplification.",
    outcomes: ["Launch-day saturation", "Creator seeding waves", "Conversion attribution"],
  },
  {
    slug: "reputation-management-solution",
    title: "Reputation Management",
    icon: Award,
    description:
      "Continuous protection of institutional and leadership reputation across search, social and news ecosystems.",
    outcomes: ["Sentiment stabilization", "Search-layer hygiene", "Crisis readiness"],
  },
  {
    slug: "citizen-engagement",
    title: "Citizen Engagement Programs",
    icon: HeartHandshake,
    description:
      "Participatory digital programs — contests, co-creation and feedback loops — that turn citizens into active stakeholders.",
    outcomes: ["Participation volume", "UGC generation", "Feedback intelligence"],
  },
];

/* ---------------- Why choose us ---------------- */
export const whyUs: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Strategic Thinking", description: "Every campaign begins with research, audience intelligence and a narrative thesis — not a content calendar.", icon: Brain },
  { title: "Nationwide Influencer Ecosystem", description: "1000+ verified creators across languages, regions and niches, managed under structured contracts.", icon: Network },
  { title: "Government Communication Expertise", description: "Teams experienced in public-sector procurement, compliance and institutional communication protocols.", icon: Landmark },
  { title: "Transparent Reporting", description: "Audit-ready dashboards with verified reach, engagement and spend visibility at every stage.", icon: FileCheck2 },
  { title: "Data-Driven Campaign Execution", description: "Audience modelling, sentiment tracking and A/B-tested creative inform every decision.", icon: Database },
  { title: "Dedicated Campaign Teams", description: "A single accountable pod — strategist, creator manager, analyst and producer — per engagement.", icon: UserCheck },
  { title: "Real-Time Monitoring", description: "Live listening across platforms with escalation protocols measured in minutes, not days.", icon: Activity },
  { title: "Scalable Execution Capability", description: "From a single-city pilot to simultaneous multi-state programs without losing message discipline.", icon: Layers },
  { title: "Technology-Enabled Operations", description: "Proprietary campaign OS for tracking creators, deliverables, billing and performance in one place.", icon: Cpu },
];

/* ---------------- Workflow ---------------- */
export const workflow = [
  { step: "01", title: "Research & Strategy", description: "Audience mapping, sentiment baselines and competitive narrative analysis define the campaign thesis." },
  { step: "02", title: "Narrative Development", description: "Message house, story arcs and language frameworks tailored to each audience segment." },
  { step: "03", title: "Creator Selection", description: "Data-backed shortlisting from our verified network — audience overlap, credibility and brand safety scored." },
  { step: "04", title: "Content Planning", description: "Platform-native formats, publishing cadence and creative direction locked into a single calendar." },
  { step: "05", title: "Campaign Execution", description: "Coordinated content drops, amplification waves and community activation managed by a dedicated pod." },
  { step: "06", title: "Monitoring", description: "Real-time listening across platforms with live dashboards and structured escalation protocols." },
  { step: "07", title: "Optimization", description: "Creative, targeting and budget rebalanced continuously against performance signals." },
  { step: "08", title: "Reporting", description: "Verified reach, engagement, sentiment shift and ROI delivered in audit-ready reports." },
];

/* ---------------- Case studies ---------------- */
export type CaseStudy = {
  slug: string;
  sector: string;
  title: string;
  objective: string;
  strategy: string;
  platforms: string[];
  deliverables: string;
  reach: string;
  engagement: string;
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "state-tourism-revival",
    sector: "Tourism Board",
    title: "Reintroducing a Heritage State to Young India",
    objective: "Reposition a heritage-rich state as a first-choice destination for travellers aged 21–35 and lift shoulder-season bookings.",
    strategy: "A three-wave creator program: cinematic anchor films by top travel filmmakers, 60+ mid-tier creator itineraries, and a UGC challenge that turned visitors into advocates.",
    platforms: ["Instagram", "YouTube", "Facebook"],
    deliverables: "6 anchor films · 180+ creator posts · 40 reels series · UGC challenge",
    reach: "92M",
    engagement: "6.8M interactions",
    outcome: "31% rise in destination-related searches and a 22% uplift in shoulder-season hotel enquiries within one quarter.",
  },
  {
    slug: "public-health-awareness",
    sector: "Public Institution",
    title: "Taking a Preventive Health Message to 12 States",
    objective: "Drive awareness and screening sign-ups for a national preventive-health program across urban and rural audiences.",
    strategy: "Doctor-creators and regional voices delivered the message in 9 languages, sequenced city-by-city with on-ground screening drives, backed by myth-busting rapid-response content.",
    platforms: ["Facebook", "ShareChat", "YouTube", "Instagram"],
    deliverables: "300+ creator posts · 9-language film suite · live Q&A series",
    reach: "140M",
    engagement: "9.2M interactions",
    outcome: "2.4x increase in screening registrations in campaign districts versus control districts.",
  },
  {
    slug: "civic-participation",
    sector: "Government Department",
    title: "Turning a Civic Program into a Citizen Movement",
    objective: "Convert a city-cleanliness initiative from a government announcement into a participatory citizen movement.",
    strategy: "Hyperlocal creators issued ward-level challenges; a leaderboard mechanic and co-created anthem gave citizens ownership of the narrative.",
    platforms: ["Instagram", "X (Twitter)", "Moj", "Josh"],
    deliverables: "120 hyperlocal activations · anthem video · leaderboard microsite content",
    reach: "48M",
    engagement: "5.1M interactions · 86K UGC entries",
    outcome: "86,000 citizen submissions and sustained week-on-week participation through the full 10-week program.",
  },
  {
    slug: "d2c-launch",
    sector: "Consumer Brand",
    title: "A Category-Defining D2C Launch in 30 Days",
    objective: "Launch a new consumer wellness brand into a crowded category and establish credibility before performance marketing scaled.",
    strategy: "Staggered seeding to 200 nano and micro creators built authentic review volume, followed by macro-creator anchor content timed to the paid launch window.",
    platforms: ["Instagram", "YouTube"],
    deliverables: "200-creator seeding wave · 12 anchor videos · always-on UGC engine",
    reach: "36M",
    engagement: "4.3M interactions",
    outcome: "Sold out first inventory run in 19 days; creator content cut blended CAC by 27% in the launch quarter.",
  },
];

/* ---------------- Industries ---------------- */
export const industries: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Government", description: "Ministries, departments and missions communicating policy and delivery at scale.", icon: Landmark },
  { title: "Tourism", description: "State boards and destinations building traveller demand through storytelling.", icon: Plane },
  { title: "Education", description: "Universities and ed-tech platforms reaching students and parents credibly.", icon: GraduationCap },
  { title: "Healthcare", description: "Hospitals, health-tech and public health programs earning trust at scale.", icon: HeartPulse },
  { title: "Infrastructure", description: "Communicating progress on roads, rail, energy and urban development.", icon: HardHat },
  { title: "Public Sector", description: "PSUs and public institutions modernizing their digital presence.", icon: Briefcase },
  { title: "Startups", description: "High-growth companies building category narratives from day one.", icon: Lightbulb },
  { title: "Technology", description: "Product and platform companies translating complexity into adoption.", icon: MonitorSmartphone },
  { title: "Corporate Enterprises", description: "Large enterprises managing reputation, leadership and employer brand.", icon: Building2 },
  { title: "Consumer Brands", description: "FMCG and D2C brands driving discovery, trust and conversion.", icon: ShoppingBag },
  { title: "Real Estate", description: "Developers building project credibility and buyer confidence.", icon: Home },
  { title: "Automotive", description: "OEMs and mobility brands launching vehicles to digital-first buyers.", icon: Car },
];

/* ---------------- Testimonials ---------------- */
export const testimonials = [
  {
    organization: "State Tourism Board",
    representative: "Director, Marketing & Publicity",
    campaignType: "Tourism Promotion Campaign",
    feedback:
      "The Narratives Media brought a level of strategic discipline we had not seen in digital agencies. Verified reporting, structured creator management and a narrative that genuinely moved perception of the state.",
  },
  {
    organization: "National Public Health Mission",
    representative: "Joint Director, Communications",
    campaignType: "Public Awareness Program",
    feedback:
      "Their multilingual creator network took our message to districts conventional media never reached. The audit-ready reporting made internal approvals effortless.",
  },
  {
    organization: "Leading Consumer Electronics Brand",
    representative: "VP, Brand & Digital",
    campaignType: "Product Launch Campaign",
    feedback:
      "A launch partner that thinks like a consulting firm and executes like a media company. The creator seeding strategy materially lowered our acquisition costs.",
  },
  {
    organization: "Urban Development Authority",
    representative: "Chief Communications Officer",
    campaignType: "Citizen Engagement Program",
    feedback:
      "They converted a government initiative into a citizen movement. Participation numbers exceeded every internal projection, with complete transparency on spend and outcomes.",
  },
];

/* ---------------- Insights ---------------- */
export const insightCategories = [
  "Influencer Marketing",
  "Digital Communication",
  "Political Communication",
  "Government Campaigns",
  "Industry Insights",
  "Social Media Trends",
];

export const insights = [
  {
    slug: "regional-creators-bharat",
    category: "Influencer Marketing",
    title: "Why Regional Creators Are the Next Frontier of Influence in India",
    excerpt: "Bharat-first platforms and vernacular creators now drive deeper trust than metro macro-influencers. Here is how institutions should respond.",
    date: "June 2026",
    readTime: "7 min read",
  },
  {
    slug: "government-digital-playbook",
    category: "Government Campaigns",
    title: "The New Playbook for Government Communication in the Digital Age",
    excerpt: "Citizens expect government communication to be as fast and human as the creators they follow. A framework for modern public-sector outreach.",
    date: "May 2026",
    readTime: "9 min read",
  },
  {
    slug: "narrative-intelligence",
    category: "Digital Communication",
    title: "Narrative Intelligence: Measuring What Audiences Actually Believe",
    excerpt: "Reach tells you who saw the message. Narrative intelligence tells you what they now think. The metrics stack every communicator needs.",
    date: "May 2026",
    readTime: "6 min read",
  },
  {
    slug: "election-digital-infrastructure",
    category: "Political Communication",
    title: "Inside the Digital Infrastructure of a Modern Election Campaign",
    excerpt: "War rooms, listening systems and creator networks — what it takes to run disciplined narrative operations at constituency scale.",
    date: "April 2026",
    readTime: "11 min read",
  },
  {
    slug: "short-video-trends-2026",
    category: "Social Media Trends",
    title: "Short Video in 2026: What ShareChat, Moj and Josh Tell Us About Bharat",
    excerpt: "The short-video ecosystem beyond Instagram is maturing fast. Distribution lessons from India's homegrown platforms.",
    date: "April 2026",
    readTime: "5 min read",
  },
  {
    slug: "measuring-campaign-roi",
    category: "Industry Insights",
    title: "From Impressions to Impact: A Practical Model for Campaign ROI",
    excerpt: "A measurement framework that connects creator content to real-world outcomes — enquiries, registrations, sentiment and sales.",
    date: "March 2026",
    readTime: "8 min read",
  },
];

/* ---------------- Navigation ---------------- */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];
