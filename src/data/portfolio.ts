export interface SocialLinks {
  linkedin: string;
  github: string; // Add verified GitHub profile URL when ready
  email: string;
  showPhone: boolean;
  phone: string;
}

export interface StatHighlight {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel?: string;
  accent?: "gold" | "violet" | "sage" | "plum";
  isStatic?: boolean;
  staticText?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  featuredLabel?: string;
  statusLabel?: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  myContribution: string;
  techStack: string[];
  skillIds: string[];
  keyFeatures: string[];
  outcomes: string[];
  workflowSteps?: string[];
  architectureNote?: string;
  theme: "sage" | "lavender" | "azure" | "retro";
  githubUrl?: string;
  liveDemoUrl?: string;
  imageUrl?: string;
  isFlagship?: boolean;
  isPrototype?: boolean;
}

export interface SkillNode {
  id: string;
  name: string;
  categoryId: string;
  relatedIds: string[];
  projectIds: string[];
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "violet" | "sage" | "gold" | "plum";
  skills: SkillNode[];
}

export interface CodingProfile {
  id: string;
  platform: string;
  metric: string;
  metricValue?: number;
  metricSuffix?: string;
  detail: string;
  secondaryDetail?: string;
  url: string; // Leave empty to hide external link until verified
  accent: "gfg" | "leetcode" | "hackerrank";
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Academic Award" | "Hackathon" | "Certificate" | "Technical Event" | "Leadership";
  caption: string;
  date?: string;
  imageUrl: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  degree: string;
  specialization?: string;
  scoreLabel: string;
  scoreValue: string;
  graduationNote?: string;
  highlight?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  date: string;
  imageUrl?: string;
  credentialUrl?: string;
  credentialNote?: string;
  tags: string[];
}

export const portfolioConfig = {
  meta: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sowmyakumari.vercel.app",
    title: "Sowmya Kumari | Data Science, AI & Innovation",
    description:
      "Explore Sowmya Kumari's portfolio featuring artificial intelligence, data science, software development, academic excellence, award-winning innovation and technical leadership.",
  },
  personal: {
    firstName: "Sowmya",
    lastName: "Kumari",
    fullName: "Sowmya Kumari",
    monogram: "SK",
    roleHeadline: "I like making ideas work.",
    introLabel: "HELLO, I'M SOWMYA.",
    supportingDescription:
      "Building intelligent solutions at the intersection of data, technology and creativity.",
    identities: [
      "Data Science Engineer",
      "AI Developer",
      "Creative Problem Solver",
      "Technical Mentor",
      "Technology Enthusiast",
    ],
    aboutHeading: "Curiosity drives me. Building defines me.",
    aboutDescription:
      "I'm Sowmya, a Computer Science and Engineering student specializing in Data Science. I enjoy turning ideas into meaningful solutions through artificial intelligence, data analytics and software development. I believe technology becomes valuable when it solves real problems. Beyond coding, I enjoy mentoring, collaborating and continuously exploring new possibilities.",
    resumeUrl: "/resume/Sowmya_Kumari_Resume.pdf",
    resumeFilename: "Sowmya_Kumari_Resume.pdf",
    /**
     * Drop authentic photos in `public/images/` and set paths below.
     * When empty, tasteful editorial visuals are rendered instead of fabricated photos.
     */
    portraitUrl: "/images/portrait.jpg",
    aboutPhotoUrl: "",
    location: "Hyderabad, India",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/sowmya-kumari-264482295/",
    github: "https://github.com/samkumari",
    email: "sowmyakumari612@gmail.com",
    showPhone: false,
    phone: "",
  } satisfies SocialLinks,
  navItems: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "work", label: "Work", href: "#work" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "achievements", label: "Achievements", href: "#achievements" },
    { id: "journey", label: "Journey", href: "#journey" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  aboutHighlights: [
    {
      id: "cgpa",
      value: 8.9,
      decimals: 1,
      suffix: "/10",
      label: "Cumulative CGPA",
      sublabel: "B.Tech CSE (Data Science)",
      accent: "violet",
    },
    {
      id: "award-gpa",
      value: 9.6,
      decimals: 1,
      suffix: "/10",
      label: "Academic Excellence Award",
      sublabel: "Award-associated GPA",
      accent: "gold",
    },
    {
      id: "problems",
      value: 450,
      suffix: "+",
      label: "Coding Problems Solved",
      sublabel: "GeeksforGeeks & LeetCode",
      accent: "sage",
    },
    {
      id: "hackathon",
      value: 5.0,
      decimals: 1,
      prefix: "MSME ",
      suffix: "",
      label: "Hackathon Winner",
      sublabel: "Team ₹15L dev grant",
      accent: "gold",
      isStatic: true,
      staticText: "MSME 5.0",
    },
    {
      id: "certs",
      value: 5,
      suffix: "",
      label: "Professional Certifications",
      sublabel: "IBM, NPTEL & Power BI",
      accent: "violet",
    },
    {
      id: "leadership",
      value: 1,
      suffix: "",
      label: "Technical Head & Mentor",
      sublabel: "e-DAM • Aug 2025 – Present",
      accent: "plum",
      isStatic: true,
      staticText: "e-DAM Lead",
    },
  ] satisfies StatHighlight[],
  projects: [
    {
      id: "recyclox",
      number: "01",
      title: "RecycloX",
      category: "Sustainability & Innovation",
      featuredLabel: "MSME 5.0 Hackathon Winner",
      statusLabel: "31 March 2026 • Flagship",
      shortDescription:
        "RecycloX (Waste to Worth. The Smart 3R Way) — an innovative sustainability-focused solution addressing waste management challenges through product innovation.",
      overview:
        "RecycloX (Waste to Worth. The Smart 3R Way) is a sustainability-driven innovation developed for the MSME Idea Hackathon 5.0 (Idea Reference No. IDEATS035770) under the mentorship of Dr. K. Rajendra Prasad, HoD, CSE (Data Science), IARE. Created by a five-member team, it was sanctioned a ₹15 lakh product development grant on 31 March 2026.",
      problemStatement:
        "Waste management presents pressing environmental and operational challenges that demand practical, scalable product innovation rather than short-term workarounds.",
      proposedSolution:
        "A sustainability-focused product concept designed to address waste management challenges with a structured, impact-oriented approach aligned with MSME innovation priorities.",
      myContribution:
        "Collaborated as part of the five-member team contributing to problem framing, ideation, and hackathon development. Detailed individual task breakdowns can be added in the portfolio configuration.",
      techStack: ["Sustainability Innovation", "Product Design", "Team Collaboration"],
      skillIds: ["python", "powerbi"],
      keyFeatures: [
        "Sustainability-centered approach to waste management",
        "Structured for product development under MSME 5.0",
        "Built collaboratively by a five-member interdisciplinary team",
      ],
      outcomes: [
        "Winner of MSME Idea Hackathon 5.0 (Sanctioned 31 March 2026)",
        "Idea Reference No. IDEATS035770 • Mentor: Dr. K. Rajendra Prasad, HoD, CSE (Data Science)",
        "Secured a ₹15 lakh product development grant (awarded to the five-member team)",
      ],
      theme: "sage",
      imageUrl: "/images/msme-hackathon.jpg",
      isFlagship: true,
    },
    {
      id: "lifeloop",
      number: "02",
      title: "LifeLoop",
      category: "Agentic AI & Productivity",
      featuredLabel: "Hackathon Prototype",
      statusLabel: "Conceptual Workflow",
      shortDescription:
        "An intelligent personal co-pilot designed to help users manage goals, habits and daily activities through AI-driven workflows.",
      overview:
        "LifeLoop is a hackathon prototype exploring how agentic AI and LLM-based workflows can support personal goal planning, habit building, and adaptive day-to-day scheduling.",
      problemStatement:
        "Managing long-term goals alongside daily tasks and habits often breaks down across disconnected checklists that lack context and adaptive guidance.",
      proposedSolution:
        "An agentic AI co-pilot workflow that translates user goals into structured plans, schedules tasks intelligently, monitors progress, and adapts recommendations over time.",
      myContribution:
        "Contributed to designing the conceptual agentic workflow and feature scope as a hackathon prototype. Editable in src/data/portfolio.ts.",
      techStack: ["LLM-Based Agents", "LangChain", "LangGraph", "Agentic Workflows"],
      skillIds: ["langchain", "langgraph", "python", "n8n"],
      keyFeatures: [
        "Personalized goal planning",
        "Intelligent task scheduling",
        "Habit tracking & progress monitoring",
        "Contextual reminders",
        "Adaptive recommendations via LLM-based agents",
      ],
      outcomes: [
        "Completed conceptual hackathon prototype showcasing an end-to-end agentic AI planning loop",
      ],
      workflowSteps: [
        "User Goals",
        "AI Agent",
        "Personalized Plan",
        "Task Management",
        "Progress Tracking",
        "Adaptive Recommendations",
      ],
      theme: "lavender",
      isPrototype: true,
    },
    {
      id: "diabetes-predictor",
      number: "03",
      title: "Diabetes Predictor",
      category: "Machine Learning & Cloud Deployment",
      featuredLabel: "ML + Docker + AWS",
      statusLabel: "End-to-End Deployment",
      shortDescription:
        "A machine learning-powered web application developed using Python and Streamlit, containerized using Docker and deployed on AWS EC2.",
      overview:
        "A full-cycle machine learning web application demonstrating data science modeling paired with interactive web delivery, containerization, and cloud hosting on AWS EC2.",
      problemStatement:
        "Machine learning models often remain confined to notebooks rather than being packaged into accessible, reproducible web applications ready for cloud deployment.",
      proposedSolution:
        "Wrapped a Scikit-learn prediction pipeline inside an interactive Streamlit application, containerized the runtime with Docker for consistency, and deployed it on AWS EC2.",
      myContribution:
        "Built the application workflow spanning model integration, Streamlit interface, Docker containerization, and AWS EC2 deployment configuration. (Not clinically validated; educational/portfolio ML project.)",
      techStack: ["Python", "Streamlit", "Scikit-learn", "Docker", "AWS EC2"],
      skillIds: ["python", "scikit-learn", "streamlit", "docker", "aws-ec2", "pandas", "numpy"],
      keyFeatures: [
        "Interactive Streamlit input interface",
        "Scikit-learn machine learning prediction pipeline",
        "Reproducible Docker containerization",
        "Cloud hosting setup on AWS EC2",
      ],
      outcomes: [
        "Successfully bridged ML modeling with reproducible cloud deployment architecture",
        "Note: Educational ML application — no clinical validation claimed",
      ],
      workflowSteps: ["User", "Streamlit Application", "Machine Learning Model"],
      architectureNote: "Deployment environment: Docker on AWS EC2",
      theme: "azure",
    },
    {
      id: "java-fungames",
      number: "04",
      title: "Java FunGames",
      category: "Software Development",
      featuredLabel: "OOP & Event-Driven UI",
      statusLabel: "Mini-Game Collection",
      shortDescription:
        "A collection of interactive Java mini-games demonstrating object-oriented programming, graphical interfaces and event-driven development.",
      overview:
        "Java FunGames brings together multiple interactive mini-games built with Java Swing and Applets to practice and demonstrate object-oriented design, GUI layouts, and event handling.",
      problemStatement:
        "Applying abstract OOP concepts—encapsulation, inheritance, and event listeners—becomes far more tangible when building responsive, user-driven graphical programs.",
      proposedSolution:
        "Designed a suite of lightweight Java mini-games using Swing components and event-driven loops to deliver immediate visual feedback and clean modular logic.",
      myContribution:
        "Developed the mini-games exploring Java Swing/Applets UI construction, game state management, and event-handling patterns.",
      techStack: ["Java", "Java Swing", "Applets", "OOP", "Event Handling"],
      skillIds: ["java", "git", "github"],
      keyFeatures: [
        "Object-oriented modular architecture",
        "Graphical interfaces built with Java Swing & Applets",
        "Responsive keyboard/button event handling",
      ],
      outcomes: [
        "Strengthened core Java, OOP, and desktop GUI engineering fundamentals",
        "Desktop Java Swing/Applet implementation (connect repository link to inspect source)",
      ],
      theme: "retro",
    },
  ] satisfies ProjectItem[],
  skillCategories: [
    {
      id: "programming",
      title: "Programming",
      subtitle: "Core languages & OOP foundations",
      accent: "violet",
      skills: [
        { id: "java", name: "Java", categoryId: "programming", relatedIds: ["python", "git", "github"], projectIds: ["java-fungames"], note: "Primary language for DSA, OOP, and e-DAM mentoring" },
        { id: "python", name: "Python", categoryId: "programming", relatedIds: ["pandas", "numpy", "scikit-learn", "streamlit", "langchain"], projectIds: ["diabetes-predictor", "lifeloop", "recyclox"], note: "Core language for ML, data analytics, and AI workflows" },
        { id: "javascript", name: "JavaScript", categoryId: "programming", relatedIds: ["html", "css", "n8n"], projectIds: [], note: "Interactive web development and scripting" },
      ],
    },
    {
      id: "data-science",
      title: "Data Science & ML",
      subtitle: "Wrangling, modeling & visual insights",
      accent: "sage",
      skills: [
        { id: "pandas", name: "Pandas", categoryId: "data-science", relatedIds: ["python", "numpy", "matplotlib", "seaborn", "scikit-learn"], projectIds: ["diabetes-predictor"], note: "Tabular data analysis and preprocessing" },
        { id: "numpy", name: "NumPy", categoryId: "data-science", relatedIds: ["python", "pandas", "scikit-learn"], projectIds: ["diabetes-predictor"], note: "Numerical computing and array pipelines" },
        { id: "scikit-learn", name: "Scikit-learn", categoryId: "data-science", relatedIds: ["python", "pandas", "numpy", "streamlit", "docker"], projectIds: ["diabetes-predictor"], note: "Supervised ML modeling and evaluation" },
        { id: "seaborn", name: "Seaborn", categoryId: "data-science", relatedIds: ["python", "matplotlib", "pandas"], projectIds: [], note: "Statistical data visualization" },
        { id: "matplotlib", name: "Matplotlib", categoryId: "data-science", relatedIds: ["python", "seaborn", "numpy"], projectIds: [], note: "Exploratory plotting and visual storytelling" },
      ],
    },
    {
      id: "ai-automation",
      title: "AI & Automation",
      subtitle: "Agentic pipelines & LLM orchestration",
      accent: "violet",
      skills: [
        { id: "langchain", name: "LangChain", categoryId: "ai-automation", relatedIds: ["python", "langgraph", "n8n"], projectIds: ["lifeloop"], note: "LLM application chains and tool integration" },
        { id: "langgraph", name: "LangGraph", categoryId: "ai-automation", relatedIds: ["langchain", "python", "n8n"], projectIds: ["lifeloop"], note: "Stateful, multi-step agentic workflows" },
        { id: "n8n", name: "n8n", categoryId: "ai-automation", relatedIds: ["langchain", "langgraph", "javascript"], projectIds: ["lifeloop"], note: "Workflow automation and connected triggers" },
      ],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      subtitle: "Clean interfaces & interactive apps",
      accent: "gold",
      skills: [
        { id: "html", name: "HTML", categoryId: "frontend", relatedIds: ["css", "javascript"], projectIds: [], note: "Semantic document structure" },
        { id: "css", name: "CSS", categoryId: "frontend", relatedIds: ["html", "javascript"], projectIds: [], note: "Responsive layout and visual polish" },
        { id: "streamlit", name: "Streamlit", categoryId: "frontend", relatedIds: ["python", "scikit-learn", "docker", "aws-ec2"], projectIds: ["diabetes-predictor"], note: "Rapid interactive interfaces for ML models" },
      ],
    },
    {
      id: "cloud-devops",
      title: "Cloud & DevOps",
      subtitle: "Reproducible containers & deployment",
      accent: "plum",
      skills: [
        { id: "docker", name: "Docker", categoryId: "cloud-devops", relatedIds: ["aws-ec2", "streamlit", "scikit-learn", "git"], projectIds: ["diabetes-predictor"], note: "Application containerization for consistent runs" },
        { id: "aws-ec2", name: "AWS EC2", categoryId: "cloud-devops", relatedIds: ["docker", "streamlit", "python"], projectIds: ["diabetes-predictor"], note: "Cloud virtual machine deployment" },
        { id: "git", name: "Git", categoryId: "cloud-devops", relatedIds: ["github", "docker", "java", "python"], projectIds: ["java-fungames"], note: "Version control and collaborative branching" },
        { id: "github", name: "GitHub", categoryId: "cloud-devops", relatedIds: ["git", "java", "python"], projectIds: ["java-fungames"], note: "Repository hosting and code collaboration" },
      ],
    },
    {
      id: "databases",
      title: "Databases & Analytics",
      subtitle: "Structured, NoSQL & BI storytelling",
      accent: "sage",
      skills: [
        { id: "mysql", name: "MySQL", categoryId: "databases", relatedIds: ["python", "powerbi", "mongodb"], projectIds: [], note: "Relational schema design and SQL querying" },
        { id: "mongodb", name: "MongoDB", categoryId: "databases", relatedIds: ["mysql", "javascript", "python"], projectIds: [], note: "Flexible document-oriented storage" },
        { id: "powerbi", name: "Power BI", categoryId: "databases", relatedIds: ["mysql", "pandas", "seaborn"], projectIds: ["recyclox"], note: "Interactive dashboards and visual analytics" },
      ],
    },
  ] satisfies SkillCategory[],
  achievements: {
    academicAward: {
      label: "Academic Excellence",
      title: "Academic Excellence Award",
      gpaValue: 9.6,
      gpaDisplay: "9.6 GPA",
      gpaScale: "9.6/10",
      description:
        "Recognized with the Academic Excellence Award for outstanding academic performance, achieving a GPA of 9.6/10.",
      supportingLine:
        "A reflection of consistency, dedication and a commitment to continuous learning.",
      note: "Distinct from cumulative CGPA of 8.9/10.",
      imageUrl: "", // Add authentic award certificate/photo path in public/images/ to enable View Award lightbox
    },
    hackathon: {
      label: "Innovation & Entrepreneurship",
      title: "MSME 5.0 Hackathon Winner",
      project: "RecycloX (Waste to Worth. The Smart 3R Way)",
      date: "31 March 2026",
      description:
        "Recognized at the MSME Idea Hackathon 5.0 for developing an innovative sustainability-focused solution addressing waste management challenges.",
      highlights: [
        "Idea Ref: IDEATS035770",
        "Five-member team",
        "₹15 lakh product development grant",
      ],
      grantNote:
        "Sanctioned 31 March 2026 as a team product development grant (not an individual cash prize) • Mentor: Dr. K. Rajendra Prasad, HoD, CSE (Data Science).",
      expandedStory:
        "Developed under the mentorship of Dr. K. Rajendra Prasad, HoD, CSE (Data Science) at IARE, RecycloX (Waste to Worth. The Smart 3R Way) earned recognition at the MSME Idea Hackathon 5.0 (Idea Reference No. IDEATS035770). Sanctioned on 31 March 2026, the ₹15 lakh product development grant supports the five-member team in advancing the sustainability concept into a practical solution.",
      imageUrl: "/images/msme-hackathon.jpg",
    },
    competitiveSummary: {
      totalProblems: 450,
      label: "Coding Problems Solved",
      sublabel: "Combined across GeeksforGeeks & LeetCode",
    },
    codingProfiles: [
      {
        id: "gfg",
        platform: "GeeksforGeeks",
        metric: "300+",
        metricValue: 300,
        metricSuffix: "+",
        detail: "Problems Solved",
        secondaryDetail: "Institution Rank: 104",
        url: "", // Add verified GeeksforGeeks profile URL
        accent: "gfg",
      },
      {
        id: "leetcode",
        platform: "LeetCode",
        metric: "150+",
        metricValue: 150,
        metricSuffix: "+",
        detail: "Problems Solved",
        secondaryDetail: "Data Structures & Algorithms",
        url: "", // Add verified LeetCode profile URL
        accent: "leetcode",
      },
      {
        id: "hackerrank",
        platform: "HackerRank",
        metric: "Golden Badge",
        detail: "Verified Recognition",
        secondaryDetail: "Problem Solving Practice",
        url: "", // Add verified HackerRank profile URL
        accent: "hackerrank",
      },
    ] satisfies CodingProfile[],
    /**
     * Populate authentic photographs below. Unavailable entries are hidden automatically.
     */
    gallery: [] as GalleryPhoto[],
  },
  leadership: {
    heading: "Growing together through technology.",
    role: "Technical Head & Mentor — e-DAM",
    organization: "Institute of Aeronautical Engineering",
    period: "August 2025 – Present",
    description:
      "Contributing to a collaborative technical learning environment through mentoring, knowledge sharing and technical sessions.",
    responsibilities: [
      {
        title: "Conducting technical sessions",
        detail: "Leading structured learning discussions that make core engineering concepts approachable.",
      },
      {
        title: "Mentoring students in Java",
        detail: "Guiding peers through language fundamentals, syntax clarity, and practical problem solving.",
      },
      {
        title: "Teaching object-oriented programming",
        detail: "Connecting OOP design principles with clear mental models and clean code habits.",
      },
      {
        title: "Supporting peer learning",
        detail: "Helping classmates debug, reflect, and grow in confidence alongside one another.",
      },
      {
        title: "Encouraging technical collaboration",
        detail: "Fostering a welcoming community built around curiosity and shared momentum.",
      },
    ],
    photos: [] as GalleryPhoto[],
  },
  education: [
    {
      id: "iare",
      institution: "Institute of Aeronautical Engineering",
      period: "2023–2027",
      degree: "Bachelor of Technology",
      specialization: "Computer Science and Engineering — Data Science",
      scoreLabel: "Cumulative CGPA",
      scoreValue: "8.9/10",
      graduationNote: "Expected graduation: May 2027",
      highlight: "Academic Excellence Award — 9.6 GPA",
    },
    {
      id: "sri-chaitanya",
      institution: "Sri Chaitanya, Hyderabad",
      period: "2021–2023",
      degree: "Intermediate",
      scoreLabel: "GPA",
      scoreValue: "9.33/10",
    },
    {
      id: "wisdom-grammar",
      institution: "Wisdom Grammar High School",
      period: "Completed March 2021",
      degree: "SSC",
      scoreLabel: "GPA",
      scoreValue: "10/10",
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      id: "powerbi-2025",
      title: "Data Analysis and Visualization with Power BI",
      issuer: "Microsoft (Coursera)",
      date: "July 13, 2025",
      imageUrl: "/images/cert-powerbi.jpg",
      credentialUrl: "https://coursera.org/verify/X2MLAZN188M2",
      tags: ["Analytics", "Power BI", "Microsoft"],
    },
    {
      id: "dsa-java-nptel",
      title: "Data Structure and Algorithms using Java",
      issuer: "IIT Kharagpur, NPTEL",
      date: "Jul–Oct 2024",
      imageUrl: "/images/cert-nptel-dsa.jpg",
      credentialNote: "Elite • 71% score • 12-week course • Roll: NPTEL24CS96S450202942",
      tags: ["Java", "DSA", "Elite • 71%"],
    },
    {
      id: "data-analysis-python-ibm",
      title: "Data Analysis with Python: From Raw Data to Insights",
      issuer: "IBM (Coursera)",
      date: "September 25, 2024",
      imageUrl: "/images/cert-ibm-python.jpg",
      credentialUrl: "https://coursera.org/verify/X9RLO8ELBG60",
      tags: ["Python", "Data Analysis", "IBM"],
    },
    {
      id: "sql-python-ibm",
      title: "Databases and SQL for Data Science with Python",
      issuer: "IBM (Coursera)",
      date: "August 10, 2024",
      imageUrl: "/images/cert-ibm-sql.jpg",
      credentialUrl: "https://coursera.org/verify/UHLYGERHXMTS",
      tags: ["SQL", "Databases", "IBM"],
    },
    {
      id: "programming-java-nptel",
      title: "Programming in Java",
      issuer: "IIT Kharagpur, NPTEL",
      date: "Jan–Apr 2024",
      imageUrl: "/images/cert-nptel-java.jpg",
      credentialNote: "Elite • 63% score • 12-week course • Roll: NPTEL24CS43S1057403533",
      tags: ["Java", "OOP", "Elite • 63%"],
    },
  ] satisfies CertificationItem[],
  philosophy: {
    statement: "Ideas are only the beginning. What matters is what we build with them.",
    pillars: ["Curiosity.", "Creativity.", "Consistency.", "Impact."],
  },
  contact: {
    heading: "Good ideas start with a conversation.",
    supportingText:
      "Open to internships, collaborations and opportunities to build meaningful technology.",
    /**
     * Formspree endpoint URL, e.g. "https://formspree.io/f/yourFormId"
     * Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local / Vercel, or paste it directly here.
     */
    formspreeEndpoint:
      process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/mzzvdazn",
  },
  footer: {
    tagline: "Designed with curiosity. Built with purpose.",
  },
} as const;
