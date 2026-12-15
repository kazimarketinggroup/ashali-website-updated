import { CMSData } from "../types/cms";

export const defaultCmsData: CMSData = {
  version: "1.0.0",
  lastUpdated: new Date().toISOString(),

  hero: {
    eyebrow: "INTERNATIONAL KEYNOTE SPEAKER • FOUNDER • OPERATOR • AUTHOR",
    headlineLine1Prefix: "I co-wrote the book on ",
    headlineLine1Highlight: "unfair advantage.",
    headlineLine2Prefix: "Now I'm using ",
    headlineLine2Highlight1: "sales capability data",
    headlineLine2Middle: " to explore ",
    headlineLine2Highlight2: "what AI changes.",
    headline: "I co-wrote the book on",
    highlightWord: "unfair advantage.",
    headlinePart2: "Now I'm using sales capability data to explore what AI changes.",
    bio: "Ash Ali co-authored the award-winning The Unfair Advantage, was Just Eat UK's first Marketing Director and is co-founder of Uhubs.ai. He brings founder experience and sales capability research to keynotes, workshops and advisory on advantage in an AI-shaped world.",
    location: "Based between London and Kuala Lumpur. Available globally for keynotes, leadership offsites and executive workshops.",
    ctaText: "Work with Ash",
    ctaLink: "/contact",
    ctaSecondaryText: "Get the Index",
    heroImage: "",
    statCard: {
      stat: "76%",
      text: "of sales professionals in the Index dataset rated their capability higher than their manager did.",
      source: "Uhubs Global Sales Capability Index 2026 • first edition • April 2026",
    },
    credibilityCards: [
      {
        id: "cred-1",
        label: "Co-author of",
        title: "The Unfair Advantage",
        icon: "book",
      },
      {
        id: "cred-2",
        label: "Winner, 2021",
        title: "Business Book of the Year",
        icon: "trophy",
      },
      {
        id: "cred-3",
        label: "First Marketing Director at",
        title: "Just Eat",
        icon: "trending",
      },
    ],
    secondaryButtons: [{ label: "Get the Index", to: "#index" }],
  },

  watchAshSpeak: {
    title: "Watch Ash speak",
    youtubeUrl: "https://www.youtube.com/watch?v=rMB2lFUMXpY",
    videoTitle: "What is your unfair advantage? | Ash Ali | TEDxRoyalHolloway",
  },

  helpingLeaders: {
    eyebrow: "What Ash Helps With",
    highlightWord: "Helping leaders",
    titlePart2: "build for the AI era",
    description:
      "Technology is becoming more accessible. Judgement, context, capability, relationships and execution are not. Ash helps leaders understand what AI changes, what remains deeply human and where their organisation can build an advantage that competitors cannot simply copy.",
    cards: [
      {
        id: "hl-1",
        title: "KEYNOTES",
        description:
          "Shift how people see advantage, leadership and opportunity in an AI shaped world. Story led, practical and tailored to the room.",
        buttonLabel: "Explore Keynotes",
        bgImage: "",
        to: "/speaking",
      },
      {
        id: "hl-2",
        title: "EXECUTIVE WORKSHOPS",
        description:
          "Turn the ideas into decisions, priorities and a practical 90 day direction for your leadership team.",
        buttonLabel: "Explore Workshops",
        bgImage: "",
        to: "/workshops",
      },
      {
        id: "hl-3",
        title: "ADVISORY",
        description:
          "Direct strategic advisory for founders, boards and executive leadership teams navigating the AI shift.",
        buttonLabel: "Explore Advisory",
        bgImage: "",
        to: "/advisory",
      },
    ],
  },

  signatureIdeas: {
    heading: "Four ideas built for this moment.",
    buttonText: "See the full keynotes",
    buttonLink: "/speaking",
    ideas: [
      {
        number: "01",
        title: "The Unfair Advantage in the Age of AI",
        description: "Find the assets and capabilities AI can amplify, not erase.",
      },
      {
        number: "02",
        title: "The Human Advantage",
        description:
          "Build teams that retain judgement, curiosity and adaptability as machines get smarter.",
      },
      {
        number: "03",
        title: "From Outsider to Operator",
        description:
          "Turn background, constraint and difference into momentum and commercial advantage.",
      },
      {
        number: "04",
        title: "Sales Capability in the AI Era",
        description:
          "What the data says about how revenue teams really perform, and where AI helps or hurts.",
      },
    ],
  },

  bookShowcase: {
    headline: "The Unfair Advantage",
    highlightWord: "Business Book of the Year 2021",
    description:
      "Co-authored with Hasan Kubba, The Unfair Advantage won Business Book of the Year 2021 and became an international bestseller translated into 8 languages. It introduces the MILES framework to identify and leverage your hidden competitive strengths.",
    bookCoverImage: "",
    amazonLink: "https://www.amazon.co.uk/Unfair-Advantage-Startup-Success-Predict/dp/1788163311",
    academyLink: "https://www.theunfairacademy.com/",
    tags: [
      { label: "Business Book of the Year 2021, The Business Book Awards" },
      { label: "Translated worldwide" },
      { label: "150,000+ copies sold" },
      { label: "Used in MBA & university courses" },
      { label: "The MILES framework" },
    ],
  },

  capabilityIndex: {
    eyebrow: "Operating now",
    headline: "Building the data layer behind sales",
    highlightText: "performance in an AI era.",
    description:
      "Co-founder of Uhubs.ai, where capability data helps revenue leaders understand the people side of sales transformation: where teams are strong, where performance is constrained and which human and AI capabilities matter next. This current operating work keeps Ash's talks grounded in what companies are facing now.",
    ctaStat: "The Global Sales Capability Index 2026 is out.",
    reportYear: "2026",
    visitButtonLabel: "Visit Uhubs",
    visitButtonUrl: "https://www.uhubs.ai",
    downloadButtonLabel: "Download the full report →",
  },

  salesKickoff: {
    eyebrow: "SALES KICKOFF",
    headline: "Give your sales kickoff a",
    highlightText: "clear direction",
    afterHighlight: "for better execution.",
    description:
      "Ash Ali brings founder experience and findings from the Global Sales Capability Index to help your team examine its blindspots, understand where AI can support the work and agree what to improve next.",
    ctaPrimaryLabel: "Discuss your sales kickoff",
    ctaPrimaryLink: "/contact?type=sales-kickoff",
    ctaSecondaryLabel: "Get the Index",
    statValue: "76%",
    statCaption:
      "of sales professionals in the Index dataset rated their capability higher than their manager did.",
    statSource: "Uhubs Global Sales Capability Index 2026",
    statEdition: "first edition • April 2026",
  },

  buildingBridges: {
    regionLabel: "• Malaysia & Southeast Asia",
    headlinePart1: "A global founder's perspective, on the ground in",
    headlineHighlight: "Malaysia and SEA.",
    paragraphs: [
      "A region at an inflection point: young talent, fast AI adoption and rising regional ambition.",
      "Based between London and Kuala Lumpur, Ash brings a global founder/operator perspective to organisations and communities across the UK, Malaysia and Southeast Asia: speaking, advising and supporting the region's next generation of founders and leaders.",
    ],
    primaryButtonLabel: "Read More",
    primaryButtonLink: "/malaysia-sea",
    secondaryButtonLabel: "Work with Ash",
    secondaryButtonLink: "/contact",
    imageAlt: "Ash Ali speaking on stage in Southeast Asia",
  },

  finalCta: {
    heading: "Planning a keynote, leadership offsite or executive workshop?",
    body: "Share the audience, date and outcome you want to create. We'll recommend the most suitable format and confirm availability.",
    ctaLabel: "Enquire now",
    ctaTo: "/contact",
  },

  footer: {
    brandName: "ASH ALI",
    bio: "Ash Ali is a British tech entrepreneur, investor, international keynote speaker and co-author of the award winning The Unfair Advantage. He helps leaders and organisations build practical advantage in an AI shaped world. Based between London and Kuala Lumpur; working globally.",
    locations: "London • Kuala Lumpur • Global",
    newsletterHeading: "Let's keep connected",
    newsletterSubtitle: "Ash's thinking on advantage, AI and growth, straight to your inbox.",
    linkedinUrl: "https://uk.linkedin.com/in/ashali",
    twitterUrl: "https://x.com/Ash_Ali",
    instagramUrl: "https://www.instagram.com/ashaliuk/",
    columns: [
      {
        heading: "Pages",
        links: [
          { label: "About", to: "/about" },
          { label: "Keynotes", to: "/speaking" },
          { label: "Workshops", to: "/workshops" },
          { label: "Book", to: "/unfair-advantage" },
        ],
      },
      {
        heading: "More",
        links: [
          { label: "Advisory", to: "/advisory" },
          { label: "Malaysia & SEA", to: "/malaysia-sea" },
          { label: "Giving Back", to: "/giving-back" },
          { label: "Sales Kickoff", to: "/sales-kickoff" },
        ],
      },
      {
        heading: "Elsewhere",
        links: [
          { label: "Uhubs.ai", to: "https://www.uhubs.ai/", external: true },
          { label: "The Unfair Academy", to: "https://www.theunfairacademy.com/", external: true },
          { label: "Privacy Policy", to: "/privacy" },
          { label: "Terms & Conditions", to: "/terms" },
        ],
      },
    ],
    copyright: "© 2026 Ash Ali. All rights reserved.",
  },

  updates: [
    {
      id: "up-1",
      slug: "how-you-already-have-what-it-takes-to-succeed",
      title: "HOW YOU ALREADY HAVE WHAT IT TAKES TO SUCCEED",
      category: "Featured Podcast",
      date: "4 Apr 2023",
      excerpt:
        "Discover how to leverage your unique strengths for success with Hasan Kubba & Ash Ali in this Talks at Google episode.",
      content:
        "In this acclaimed Talks at Google session, Ash Ali and Hasan Kubba deconstruct the core principles of their award-winning book 'The Unfair Advantage'. They break down the MILES framework and demonstrate why grit and hard work alone are not enough — understanding your individual strengths, resources, and timing gives you an unfair edge.",
      cover: "/press/talks-google.jpg",
      podcastUi: true,
      published: true,
      featured: true,
      readTime: "6 min read",
      author: "Ash Ali & Hasan Kubba",
    },
    {
      id: "up-2",
      slug: "you-might-be-overlooking-your-unfair-advantage-heres-how-to-find-it",
      title: "YOU MIGHT BE OVERLOOKING YOUR UNFAIR ADVANTAGE: HERE'S HOW TO FIND IT",
      category: "Press Release",
      date: "4 Apr 2023",
      excerpt:
        "Many believe proper education, pedigree, and money are paramount to success. If that is the case, billionaires and icons like Oprah Winfrey never would have made their mark.",
      content:
        "Society constantly tells us that success comes down to credentials, high test scores, and deep venture pockets. Yet history consistently proves that the most revolutionary leaders broke through by identifying non-linear strengths. Explore how to audit your personal stack.",
      cover: "/press/ash-press-1.jpg",
      podcastUi: false,
      published: true,
      featured: false,
      readTime: "4 min read",
      author: "Ash Ali",
    },
    {
      id: "up-3",
      slug: "how-the-successful-leverage-their-opportunities-and-how-we-can-use-ours",
      title: "HOW THE SUCCESSFUL LEVERAGE THEIR OPPORTUNITIES AND HOW WE CAN USE OURS",
      category: "Press Release",
      date: "4 Apr 2023",
      excerpt:
        "Realistically, the authors – Ash Ali and Hasan Kubba advocate for a hybrid 'reality growth mindset.'",
      content:
        "Optimism without realism is delusion. High performers develop a Reality Growth Mindset: accepting the raw cards they have been dealt, while maintaining unconditional agency to play them with relentless precision.",
      cover: "/press/ash-press-2.jpg",
      podcastUi: false,
      published: true,
      featured: false,
      readTime: "5 min read",
      author: "Ash Ali",
    },
    {
      id: "up-4",
      slug: "are-billionaires-just-lucky",
      title: "ARE BILLIONAIRES JUST LUCKY? THE TRUTH ABOUT SUCCESS",
      category: "Articles",
      date: "12 May 2023",
      excerpt:
        "Unpacking the role of serendipity, market timing, and prepared capability in modern startup scaleups.",
      content:
        "Is success purely meritocratic, or is it fundamentally down to luck? The answer is both. By understanding how luck operates in ecosystems, founders can create larger surface areas for fortune to strike.",
      cover: "/press/fortune-feature.jpg",
      podcastUi: false,
      published: true,
      featured: false,
      readTime: "7 min read",
      author: "Ash Ali",
    },
  ],

  keynotesSection: {
    // Empty = auto heading driven by how many keynotes are published.
    heading: "",
  },

  keynotes: [
    {
      id: "kn-1",
      number: "01",
      title: "The Unfair Advantage in the age of AI",
      subtitle: "How leaders identify the advantages they already possess, and use AI to amplify rather than erase them.",
      promise: "How leaders identify the advantages they already possess, and use AI to amplify rather than erase them.",
      badge: "Flagship Keynote 01",
      duration: "45–60 mins",
      targetAudience: "Executive audiences, innovation events, founder conferences, strategy days and organisations navigating AI driven change.",
      bestFor: "Executive audiences, innovation events, founder conferences, strategy days and organisations navigating AI driven change.",
      description:
        "AI is changing how advantage is created, but not every organisation needs the same tools or strategy. In this keynote, Ash shows leaders how to identify the assets, context, relationships, judgement and capabilities that competitors cannot easily copy, and how to use AI to multiply their value.",
      takeaways: [
        "Distinguish genuine competitive advantage from AI theatre",
        "Apply the MILES framework to an individual, team or organisation",
        "Identify where AI creates leverage and where it risks eroding differentiation",
        "Choose practical next steps rather than accumulating more tools",
      ],
      outcomes: [
        "Distinguish genuine competitive advantage from AI theatre",
        "Apply the MILES framework to an individual, team or organisation",
        "Identify where AI creates leverage and where it risks eroding differentiation",
        "Choose practical next steps rather than accumulating more tools",
      ],
      published: true,
      order: 1,
    },
    {
      id: "kn-2",
      number: "02",
      title: "The human advantage: leading when AI changes the work",
      subtitle: "What must stay human when machines become faster, cheaper and more capable.",
      promise: "What must stay human when machines become faster, cheaper and more capable.",
      badge: "Flagship Keynote 02",
      duration: "45–60 mins",
      targetAudience: "Leadership conferences, people and talent programmes, future-of-work events, transformation teams and management offsites.",
      bestFor: "Leadership conferences, people and talent programmes, future-of-work events, transformation teams and management offsites.",
      description:
        "AI can increase output while quietly weakening judgement, curiosity and ownership. Ash explores the capabilities leaders must protect and strengthen, and how to build teams that use AI confidently without outsourcing their thinking.",
      takeaways: [
        "Recognise the human capabilities that become more valuable as AI spreads",
        "Separate productive augmentation from passive dependence",
        "Create an environment that rewards curiosity, judgement and experimentation",
        "Translate AI anxiety into practical leadership choices",
      ],
      outcomes: [
        "Recognise the human capabilities that become more valuable as AI spreads",
        "Separate productive augmentation from passive dependence",
        "Create an environment that rewards curiosity, judgement and experimentation",
        "Translate AI anxiety into practical leadership choices",
      ],
      published: true,
      order: 2,
    },
    {
      id: "kn-3",
      number: "03",
      title: "From outsider to operator: building advantage without the usual access",
      subtitle: "A candid founder story about background, reinvention, judgement and creating opportunity before anyone gives permission.",
      promise: "A candid founder story about background, reinvention, judgement and creating opportunity before anyone gives permission.",
      badge: "Flagship Keynote 03",
      duration: "45–60 mins",
      targetAudience: "Company-wide events, talent and inclusion programmes, and leadership development cohorts",
      bestFor: "Company-wide events, talent and inclusion programmes, and leadership development cohorts",
      description:
        "Raised in inner-city Birmingham, Ash left college twice, taught himself digital skills and went on to help build one of the UK's defining technology growth stories. This is not an overnight-success tale. It is a practical account of curiosity, constraint, access, mistakes and learning how to turn difference into momentum.",
      takeaways: [
        "See background and identity as potential sources of advantage",
        "Understand the role of access, timing, networks and self-belief",
        "Take action before certainty or permission arrives",
        "Build a more honest definition of success and resilience",
      ],
      outcomes: [
        "See background and identity as potential sources of advantage",
        "Understand the role of access, timing, networks and self-belief",
        "Take action before certainty or permission arrives",
        "Build a more honest definition of success and resilience",
      ],
      note: {
        text: "Limited availability for Universities and education programmes.",
        href: "/giving-back",
      },
      published: true,
      order: 3,
    },
    {
      id: "kn-4",
      number: "04",
      title: "Sales Capability in the AI Era",
      subtitle: "Future of Work of Sales Leaders",
      promise:
        "What the data says about how revenue teams really perform, and where AI helps or hurts.",
      badge: "Flagship Keynote 04",
      duration: "45\u201360 mins",
      targetAudience: "Enterprise Leaders, C-Suite, Global Summits",
      bestFor: "GTM, marketing, sales and growth audiences",
      description:
        "What the data says about how revenue teams really perform, and where AI helps or hurts. For GTM, marketing, sales and growth audiences.",
      takeaways: [
        "See where perception and performance diverge in their own team",
        "Separate the sales capabilities AI can support from those that must stay human",
        "Choose two or three capability priorities instead of buying more tools",
        "Ask better questions of their own pipeline and coaching data",
      ],
      outcomes: [
        "See where perception and performance diverge in their own team",
        "Separate the sales capabilities AI can support from those that must stay human",
        "Choose two or three capability priorities instead of buying more tools",
        "Ask better questions of their own pipeline and coaching data",
      ],
      published: true,
      order: 4,
    },
  ],

  workshops: [
    {
      id: "ws-1",
      number: "01",
      title: "The AI Advantage Lab",
      tagline: "Identify where your organisation can use AI to create leverage without becoming indistinguishable from everyone else.",
      promise: "Identify where your organisation can use AI to create leverage without becoming indistinguishable from everyone else.",
      duration: "90-minute executive session · Half-day lab · Full-day strategy workshop",
      format: "Executive Strategy Lab",
      formats: "90-minute executive session · Half-day lab · Full-day strategy workshop",
      bestFor: "Executive teams, innovation leaders, transformation teams and strategy offsites.",
      description:
        "Separate genuine business advantage from generic AI adoption. Map the organisation's existing assets using the MILES framework, prioritise AI opportunities by value, differentiation and feasibility, and agree what should remain human-led.",
      helps: [
        "Separate genuine business advantage from generic AI adoption",
        "Map the organisation's existing assets using the MILES framework",
        "Prioritise AI opportunities by value, differentiation and feasibility",
        "Agree what should remain human-led and where AI should augment the work",
      ],
      outputs: [
        "Organisational Advantage Map",
        "AI opportunity and risk matrix",
        "Three to five priority experiments",
        "Draft 90-day action direction",
      ],
      keyOutcomes: [
        "Organisational Advantage Map",
        "AI opportunity and risk matrix",
        "Three to five priority experiments",
        "Draft 90-day action direction",
      ],
      published: true,
    },
    {
      id: "ws-2",
      number: "02",
      title: "The Human Advantage Leadership Lab",
      tagline: "Build the leadership habits and team capabilities that become more valuable as AI changes the work.",
      promise: "Build the leadership habits and team capabilities that become more valuable as AI changes the work.",
      duration: "90-minute leadership session · Half-day lab · Full-day offsite",
      format: "Leadership Lab",
      formats: "90-minute leadership session · Half-day lab · Full-day offsite",
      bestFor: "Leadership teams, people leaders, functional heads and organisations redesigning roles or capability.",
      description:
        "Build the leadership habits and team capabilities that become more valuable as AI changes the work. Recognise where AI is strengthening output but weakening judgement or ownership, define leadership principles for responsible augmentation, and design practical team experiments.",
      helps: [
        "Identify the human capabilities AI makes more, not less, valuable",
        "Recognise where AI is strengthening output but weakening judgement or ownership",
        "Define leadership principles for responsible augmentation",
        "Design practical team experiments that build confidence and capability",
      ],
      outputs: [
        "Human Capability Priority Map",
        "Leadership principles for AI enabled work",
        "Team experiment backlog",
        "30/60/90-day leadership actions",
      ],
      keyOutcomes: [
        "Human Capability Priority Map",
        "Leadership principles for AI enabled work",
        "Team experiment backlog",
        "30/60/90-day leadership actions",
      ],
      published: true,
    },
    {
      id: "ws-3",
      number: "03",
      title: "The AI Era Sales Transformation Lab",
      tagline: "Redesign the people, capability and AI layer of sales performance, not just the tech stack.",
      promise: "Redesign the people, capability and AI layer of sales performance, not just the tech stack.",
      duration: "Half-day leadership lab · Full-day transformation workshop · Diagnostic-led programme",
      format: "Sales Transformation Lab",
      formats: "Half-day leadership lab · Full-day transformation workshop · Diagnostic-led programme",
      bestFor: "CROs, sales leadership teams, enablement leaders, revenue operations and transformation sponsors.",
      description:
        "Many companies are adding AI tools without a shared view of the sales capabilities, behaviours and workflows that need to change. This workshop helps revenue leaders identify the human and AI capabilities that matter next, using the Uhubs Pulse and Global Sales Capability Index where appropriate.",
      helps: [
        "Diagnose the capability constraints behind current sales performance",
        "Map which work should be human-led, AI assisted or increasingly agentic",
        "Prioritise the use cases that create value in the sales workflow",
        "Align leadership, enablement and technology priorities around one roadmap",
      ],
      outputs: [
        "Capability baseline or Pulse diagnostic readout",
        "Human/AI sales-work map",
        "Priority capability and use-case matrix",
        "90-day transformation roadmap",
        "Optional executive debrief and follow-on programme design",
      ],
      keyOutcomes: [
        "Capability baseline or Pulse diagnostic readout",
        "Human/AI sales-work map",
        "Priority capability and use-case matrix",
        "90-day transformation roadmap",
        "Optional executive debrief and follow-on programme design",
      ],
      published: true,
    },
  ],

  faqs: [
    {
      id: "tailored",
      question: "How tailored is the session?",
      answer:
        "Every workshop is adapted to the organisation, audience and decisions that need to be made. Preparation may include stakeholder interviews, a short pre-session questionnaire or an Uhubs capability diagnostic.",
      category: "Workshops",
      published: true,
    },
    {
      id: "virtual",
      question: "Can the workshop be delivered virtually?",
      answer:
        "Yes. Workshops can be delivered in person or virtually, although leadership labs involving complex decisions generally work best in person.",
      category: "Format",
      published: true,
    },
    {
      id: "combined",
      question: "Can a keynote and workshop be combined?",
      answer:
        "Yes. The Keynote-to-Action format gives a wider audience the big idea and then takes a smaller leadership group into facilitated application.",
      category: "Speaking",
      published: true,
    },
    {
      id: "fees",
      question: "How are fees determined?",
      answer:
        "Fees depend on the format, preparation, audience, location and level of follow-on support. Share your date, objectives and indicative budget and we will recommend the most suitable option.",
      category: "Pricing",
      published: true,
    },
  ],

  testimonials: [
    {
      id: "t1",
      quote:
        "Ash delivered an outstanding keynote at our Innova event, sharing valuable insights from Just Eat. Professional, insightful, and a pleasure to work with, many thanks!",
      fullName: "Freddie Monk",
      jobTitle: "",
      organisation: "EY",
      event: "Innova Event",
      rating: 5,
      avatarUrl: "/avatars/freddie.png",
      logoUrl: "/logos/ey.png",
      published: true,
      featuredOnHome: true,
    },
    {
      id: "t2",
      quote:
        "Ash Ali's talk at Salesforce Tower was exceptional, sharing his experience as an entrepreneur and marketing director at Just Eat. His insights on the Unfair Advantage made it one of our best events.",
      fullName: "Cyrus Hessabi",
      jobTitle: "",
      organisation: "Salesforce",
      event: "Salesforce Tower",
      rating: 5,
      avatarUrl: "/avatars/cyrus.png",
      logoUrl: "/logos/salesforce.png",
      published: true,
      featuredOnHome: true,
    },
    {
      id: "t3",
      quote:
        "I've attended many entrepreneur events, but Ash's talk at TechItalia was by far one of the most authentic, inspiring, and engaging.",
      fullName: "Andrea Angella",
      jobTitle: "",
      organisation: "TechItalia",
      event: "TechItalia",
      rating: 5,
      avatarUrl: "/avatars/angella.png",
      logoUrl: "/logos/techitalia.png",
      published: true,
      featuredOnHome: true,
    },
  ],

  metrics: [
    {
      id: "m-1",
      icon: "BookOpen",
      label: "Co-author of",
      title: "The Unfair Advantage",
      sub: "Published by Profile Books & translated into 8 languages",
      row: 1,
      published: true,
    },
    {
      id: "m-2",
      icon: "Trophy",
      label: "Winner",
      title: "Business Book of the Year 2021",
      sub: "The Business Book Awards",
      row: 1,
      published: true,
    },
    {
      id: "m-3",
      icon: "Briefcase",
      label: "Former First Marketing Director at",
      title: "Just Eat",
      sub: "Scaled from seed stage to IPO valuation",
      row: 1,
      published: true,
    },
    {
      id: "m-4",
      icon: "MapPin",
      label: "International Bases",
      title: "London & Kuala Lumpur",
      sub: "Global engagement capability",
      row: 2,
      published: true,
    },
    {
      id: "m-5",
      icon: "Users",
      label: "Co-founder of",
      title: "Uhubs",
      sub: "AI-driven skills intelligence platform",
      row: 2,
      published: true,
    },
    {
      id: "m-6",
      icon: "Mic",
      label: "Global",
      title: "Keynote Speaker",
      sub: "Over 150+ worldwide keynotes",
      row: 2,
      published: true,
    },
    {
      id: "m-7",
      icon: "Sparkles",
      label: "Spoken at",
      title: "TEDx, Salesforce, EY",
      sub: "Audiences from 50 to 5,000+",
      row: 2,
      published: true,
    },
  ],

  portfolio: [
    {
      id: "p-1",
      name: "Just Eat UK",
      role: "First Marketing Director",
      metrics: "Seed to £1.5B IPO",
      description:
        "Led early growth and digital customer acquisition strategy, cementing Just Eat as the undisputed market leader in online food delivery across the UK.",
      url: "https://www.just-eat.co.uk/",
      status: "Exited",
      published: true,
    },
    {
      id: "p-2",
      name: "Uhubs.ai",
      role: "Co-Founder",
      metrics: "Enterprise Upskilling Platform",
      description:
        "AI-powered skills intelligence engine helping enterprise teams pinpoint human capability gaps and train workforces in high-impact competencies.",
      url: "https://www.uhubs.ai/",
      status: "Active",
      published: true,
    },
    {
      id: "p-3",
      name: "The Unfair Academy",
      role: "Founder",
      metrics: "Global Learning Community",
      description:
        "Masterclasses and community helping ambitious founders and high performers decode and build their unfair advantage.",
      url: "https://www.theunfairacademy.com/",
      status: "Active",
      published: true,
    },
    {
      id: "p-4",
      name: "WashPlus",
      role: "Advisor & Board Member",
      metrics: "Sustainable Tech Laundromat Chain",
      description:
        "Disrupting traditional urban laundromats with eco-friendly IoT connected infrastructure and automated retail operations.",
      url: "/portfolio",
      status: "Advising",
      published: true,
    },
  ],

  previousProjects: [
    {
      id: "proj-1",
      name: "Just Eat",
      years: "2008 – 2011",
      description: "First Marketing Director leading early digital acquisition, direct response and rapid national brand scale.",
      outcome: "Scaled from startup to £1.5B IPO on the London Stock Exchange",
      url: "/portfolio/just-eat",
      logoUrl: "/assets/about/justeat.png",
      published: true,
    },
    {
      id: "proj-2",
      name: "Fare Exchange",
      years: "2012 – 2016",
      description: "Co-founded performance-based lead generation platform for phone call tracking across commercial transport.",
      outcome: "Scaled the business to a successful seven-figure exit",
      url: "/portfolio/fare-exchange",
      logoUrl: "/assets/about/fare-exchange-logo.png",
      published: true,
    },
    {
      id: "proj-3",
      name: "WashPlus",
      years: "2015 – 2018",
      description: "Co-founded on-demand eco-friendly laundry and dry cleaning startup bringing tech innovation to the sector.",
      outcome: "Scaled operations and completed a successful acquisition",
      url: "/portfolio/wash-plus",
      logoUrl: "/assets/about/washplus-logo.png",
      published: true,
    },
  ],

  media: [
    {
      id: "med-1",
      title: "Talks at Google: How to Find Your Unfair Advantage",
      publication: "Google",
      type: "Video",
      url: "https://www.youtube.com/watch?v=gT8y7qQ2U0k",
      date: "2023",
      published: true,
    },
    {
      id: "med-2",
      title: "TEDx Talk: The Hidden Currency of High Performance",
      publication: "TEDx",
      type: "Video",
      url: "https://www.ted.com/",
      date: "2022",
      published: true,
    },
    {
      id: "med-3",
      title: "BBC Radio: The Changing Nature of Work and AI",
      publication: "BBC",
      type: "Podcast",
      url: "https://www.bbc.co.uk/",
      date: "2023",
      published: true,
    },
    {
      id: "med-4",
      title: "Forbes Feature: Redefining Startup Moats in an AI World",
      publication: "Forbes",
      type: "Article",
      url: "https://www.forbes.com/",
      date: "2024",
      published: true,
    },
  ],

  siteSettings: {
    siteTitle: "Ash Ali | Entrepreneur, Investor & Keynote Speaker",
    tagline: "Helping leaders & organisations turn unfair advantage into performance.",
    contactEmail: "contact@ashali.com",
    bookingEmail: "speaking@ashali.com",
    linkedinUrl: "https://www.linkedin.com/in/ashali/",
    twitterUrl: "https://twitter.com/ashali",
    instagramUrl: "https://www.instagram.com/ashaliuk/",
    youtubeUrl: "https://www.youtube.com/@AshAliOfficial",
    seoTitle: "Ash Ali | Entrepreneur, Investor & Keynote Speaker",
    seoDescription:
      "Ash Ali is an entrepreneur, investor, keynote speaker and co-author of The Unfair Advantage, helping founders, leaders and organisations build AI-ready businesses.",
    seoKeywords:
      "Ash Ali, The Unfair Advantage, Keynote Speaker, AI Strategy, Just Eat, Startup Growth, London, Kuala Lumpur",
    announcementBanner: {
      enabled: false,
      text: "Now accepting Keynote & Advisory Engagements for 2026/2027",
      link: "/contact",
    },
  },

  inquiries: [
    {
      id: "inq-101",
      name: "Marcus Vance",
      email: "m.vance@techsummit.org",
      type: "Keynotes",
      message:
        "We are organizing our annual Tech Global Summit in Singapore for November 2026 (approx 1,800 delegates). We would love to check Ash's availability for the opening morning keynote on AI & Unfair Advantage.",
      date: "2026-10-04 14:22",
      status: "New",
      details: {
        Organization: "Tech Global Summit",
        "Event Date": "November 18, 2026",
        Location: "Singapore",
      },
    },
    {
      id: "inq-102",
      name: "Sarah Jenkins",
      email: "sarah.j@vertexventures.com",
      type: "Advisory",
      message:
        "Interested in discussing an advisory engagement for our portfolio companies preparing for Series B scale in Southeast Asia.",
      date: "2026-10-02 09:45",
      status: "In Review",
      details: {
        Company: "Vertex Ventures",
        Focus: "Scaleup Go-To-Market",
      },
    },
    {
      id: "inq-103",
      name: "David Chen",
      email: "david@innovatecorp.com",
      type: "Workshops",
      message:
        "We want to book a half-day Unfair Advantage Strategic Workshop for our top 25 senior executives.",
      date: "2026-09-28 17:10",
      status: "Replied",
      details: {
        Company: "InnovateCorp UK",
        Delegates: "25 C-Suite / VPs",
      },
    },
  ],

  subscribers: [
    {
      id: "sub-1",
      email: "j.miller@fintechgroup.co.uk",
      name: "James Miller",
      date: "2026-10-04",
      source: "Homepage Footer",
      status: "Active",
    },
    {
      id: "sub-2",
      email: "elena.rostova@venture.de",
      name: "Elena Rostova",
      date: "2026-10-03",
      source: "Book Page",
      status: "Active",
    },
    {
      id: "sub-3",
      email: "tariq.almansoor@dubai-tech.ae",
      name: "Tariq Al Mansoor",
      date: "2026-10-01",
      source: "Updates Page",
      status: "Active",
    },
  ],

  privacyPolicy: {
    title: "Privacy Policy",
    lastUpdated: "April 2026",
    intro:
      "This Privacy Policy explains how Ash Ali ('we', 'us', or 'our') collects, uses, and protects your personal information when you visit ashali.com or interact with our services.",
    content: `## 1. Information We Collect
We collect information that you voluntarily provide to us when you fill out contact forms, book a keynote speech, enquire about executive workshops, subscribe to our newsletter, or request the Global Sales Capability Index. This may include your full name, business email address, company or organisation name, job title, and event requirements.

## 2. How We Use Your Information
We use the information we collect solely to:
- Respond to your inquiries, keynote booking requests, and workshop proposals
- Deliver our research insights, newsletter updates, and articles you have subscribed to
- Provide resources you have requested, including the Global Sales Capability Index dataset
- Improve our website content, user experience, and digital services

## 3. Data Protection and Security
We implement strict technical and organisational measures to ensure your personal data is stored securely and protected against unauthorised access, alteration, disclosure, or destruction. We do not sell, rent, or trade your personal data to any third party for marketing or advertising purposes.

## 4. Third-Party Service Providers
We may share limited data with trusted third-party service providers who assist us in operating our website, processing newsletter subscriptions, and delivering analytics. All third-party providers are subject to strict confidentiality and data protection obligations in compliance with applicable privacy regulations.

## 5. Cookies and Privacy
Our website uses essential and privacy-focused performance cookies to ensure proper site navigation and understand how visitors interact with our content. You may configure your browser settings to reject cookies if you prefer.

## 6. Your Rights Under GDPR and UK Data Protection Laws
If you are located in the UK or EEA, you have the right to access, rectify, or request the deletion of your personal data held by us. You may also withdraw your consent to receive communications at any time. To exercise any of these rights, please contact us directly at contact@ashali.com.

## 7. Updates to This Policy
We may periodically update this Privacy Policy to reflect changes in our operational or legal practices. Any updates will be posted directly to this page with an updated revision date.

## 8. Contact Information
If you have any questions, concerns, or requests regarding this Privacy Policy, please email contact@ashali.com.`,
  },

  termsConditions: {
    title: "Terms & Conditions",
    lastUpdated: "April 2026",
    intro:
      "Please review these Terms & Conditions carefully before using ashali.com or engaging Ash Ali for keynotes, workshops, or advisory services.",
    content: `## 1. Agreement to Terms
By accessing, browsing, or using ashali.com, you confirm that you have read, understood, and agreed to be bound by these Terms & Conditions. If you do not agree, please discontinue using this website.

## 2. Intellectual Property Rights
All content published on this website—including but not limited to written articles, keynote outlines, frameworks (including the MILES Framework), proprietary sales capability index metrics, photographs, graphics, and branding—is the exclusive intellectual property of Ash Ali and protected by international copyright and trademark laws. No content may be reproduced, redistributed, or repurposed without express prior written consent.

## 3. Keynote and Workshop Bookings
Inquiries submitted through this website do not constitute a confirmed speaking or workshop engagement. Keynotes, advisory sessions, and executive workshops are formally confirmed only upon execution of a written agreement detailing dates, deliverables, commercial fees, cancellation policies, and logistical requirements.

## 4. Permitted Website Use
You agree to use this site strictly for legitimate, lawful purposes. You shall not attempt to breach security, transmit harmful code, interfere with system performance, or extract data via automated scrapers without written permission.

## 5. Accuracy of Information & Disclaimer
While we strive to ensure that all information on ashali.com is accurate and up to date, the content is provided for general informational and educational purposes only. It does not constitute formal legal, financial, or investment advice.

## 6. Limitation of Liability
To the fullest extent permitted under applicable law, Ash Ali and affiliated entities shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your access to or reliance on any materials on this website.

## 7. Governing Law and Jurisdiction
These Terms & Conditions are governed by and construed in accordance with the laws of England and Wales. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the English courts.

## 8. Modifications to Terms
We reserve the right to revise these Terms & Conditions at our discretion. Any modifications become effective immediately upon being published on this page.`,
  },
};
