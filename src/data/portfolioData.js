const assetUrl = (path) => {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return encodeURI(`${cleanBase}${cleanPath}`);
};

export const portfolioData = {
  personal: {
    name: "Ebi Theodore G",
    initials: "ET",
    title: "AI Full-Stack Developer",
    subtitle: "Computer Science Engineering Student & Creative Problem Solver",
    statusBadge: "Second-Year B.E. Computer Science Student",
    location: "Chennai, India",
    institution: "Easwari Engineering College (SRM Group)",
    profileImage: assetUrl("assets/profile_pic.png"),
    bio: [
      "I hold a Diploma in Computer Science and am currently pursuing my B.E. in Computer Science and Engineering. My focus is on building intelligent, full-stack web applications that solve practical problems—combining modern front-end design with smart back-end logic.",
      "With hands-on experience spanning Python AI systems, Java desktop applications, responsive web interfaces, and modern data workflows, I actively ship practical software that bridges real-world needs with computational elegance."
    ],
    highlights: [
      { label: "Academic Standing", value: "8.40 CGPA (Diploma) · Pursuing B.E." },
      { label: "Core Specialty", value: "AI Integration & Full-Stack Systems" },
      { label: "Projects Shipped", value: "Desktop, Web & AI Utilities" },
      { label: "Verified Credentials", value: "28 Official Certifications" }
    ],
    social: {
      github: "https://github.com/ebi-theodore",
      linkedin: "https://www.linkedin.com/in/ebitheodore",
      email: "gebitheodore10a@gmail.com",
      credly: "https://www.credly.com/badges/2251ebcf-63b1-4999-a944-28ed55e75ae1/public_url",
      google: "https://edu.google.accredible.com/e3bf0ba5-34a5-45c0-a052-0a153e6eccad#acc.NgtuT4kZ",
      coursera: "https://www.coursera.org/account/accomplishments/verify/TGVLXNR4Z42V",
      hackerrank: "https://www.hackerrank.com"
    },
    communication: {
      email: "gebitheodore10a@gmail.com",
      location: "Chennai, Tamil Nadu, India",
      institution: "Easwari Engineering College (SRM Group)",
      availability: "Open to Full-Time Roles, AI Projects & Internships",
      responseTime: "Typically replies within 24 hours",
      timezone: "IST (UTC +5:30)",
      quickTopics: [
        { label: "Software Engineering Role", subject: "Opportunity: Software Engineering Role" },
        { label: "AI & Full-Stack Project", subject: "Project Collaboration: AI / Full-Stack" },
        { label: "Internship Inquiry", subject: "Inquiry: Internship Opportunity" },
        { label: "Say Hello / Quick Chat", subject: "Connecting from Portfolio: Hello Ebi!" }
      ]
    },
    connectPlatforms: [
      {
        id: "linkedin",
        name: "LinkedIn",
        username: "in/ebitheodore",
        description: "Professional networking, updates, recommendations, and direct messaging.",
        url: "https://www.linkedin.com/in/ebitheodore",
        badge: "Professional Network",
        color: "text-sky-400",
        tag: "Career & Network",
        actionText: "Connect on LinkedIn"
      },
      {
        id: "github",
        name: "GitHub",
        username: "ebi-theodore",
        description: "Source code, Java 17 algorithms, Python AI utilities, and web engineering.",
        url: "https://github.com/ebi-theodore",
        badge: "Code Repositories",
        color: "text-cyan-400",
        tag: "Open Source",
        actionText: "Explore GitHub"
      },
      {
        id: "credly",
        name: "Credly",
        username: "MongoDB Certified",
        description: "Official verified badge for MongoDB CRUD Operations Associate certification.",
        url: "https://www.credly.com/badges/2251ebcf-63b1-4999-a944-28ed55e75ae1/public_url",
        badge: "Industry Credential",
        color: "text-amber-400",
        tag: "MongoDB Certified",
        actionText: "Verify on Credly"
      },
      {
        id: "google",
        name: "Google for Education",
        username: "Gemini Certified Student",
        description: "Accredible-verified certification in Gemini and Generative AI.",
        url: "https://edu.google.accredible.com/e3bf0ba5-34a5-45c0-a052-0a153e6eccad#acc.NgtuT4kZ",
        badge: "Google Verified",
        color: "text-emerald-400",
        tag: "Generative AI",
        actionText: "View Certificate"
      },
      {
        id: "coursera",
        name: "Coursera",
        username: "Data Visualization",
        description: "Verified academic credential in Data Visualization concepts and analytical charting.",
        url: "https://www.coursera.org/account/accomplishments/verify/TGVLXNR4Z42V",
        badge: "Data Analytics",
        color: "text-blue-400",
        tag: "Specialization",
        actionText: "View Credential"
      },
      {
        id: "hackerrank",
        name: "HackerRank",
        username: "Problem Solving",
        description: "Verified assessment certificates in JavaScript and computational logic.",
        url: "https://www.hackerrank.com",
        badge: "Skill Assessment",
        color: "text-teal-400",
        tag: "Code Practice",
        actionText: "View Platform"
      }
    ]
  },

  skills: {
    categories: [
      {
        id: "ai-backend",
        name: "AI & Back-End Systems",
        description: "Intelligent logic, APIs, and algorithmic back-ends",
        skills: [
          { name: "Python", level: "Core Language", highlight: "AI & Automation" },
          { name: "Gemini API", level: "Specialized", highlight: "AI Assistants" },
          { name: "Prompt Engineering", level: "Certified", highlight: "LLM Orchestration" },
          { name: "Java 17", level: "Proficient", highlight: "OOP & Algorithmic Logic" },
          { name: "JavaFX 19", level: "Experienced", highlight: "Desktop Architecture" },
          { name: "Pandas & Matplotlib", level: "Experienced", highlight: "Data Analysis & Visuals" }
        ]
      },
      {
        id: "frontend",
        name: "Front-End & UI Engineering",
        description: "Modern, responsive, user-centered web interfaces",
        skills: [
          { name: "HTML5 & Semantic Web", level: "Advanced", highlight: "Accessible Structure" },
          { name: "Tailwind CSS", level: "Advanced", highlight: "Modern Utility-First Design" },
          { name: "JavaScript (ES6+)", level: "Proficient", highlight: "Interactive Client Logic" },
          { name: "Responsive Web Design", level: "Core", highlight: "Mobile-First Layouts" },
          { name: "UI/UX & Glassmorphism", level: "Design", highlight: "Clean Visual Hierarchy" },
          { name: "Three.js / 3D Web", level: "Interactive", highlight: "Immersive Experiences" }
        ]
      },
      {
        id: "database-tools",
        name: "Data, Databases & Cloud",
        description: "Reliable storage, persistence, and workflow tools",
        skills: [
          { name: "MongoDB", level: "Certified", highlight: "CRUD & Document Stores" },
          { name: "CSV & File Pipelines", level: "Core", highlight: "Lightweight Storage" },
          { name: "Git & GitHub", level: "Essential", highlight: "Version Control" },
          { name: "Cloud Computing Basics", level: "Certified", highlight: "Cloud Architecture" },
          { name: "Tkinter & ttkbootstrap", level: "Desktop", highlight: "GUI Development" },
          { name: "CLI Tooling", level: "Practical", highlight: "Shell & Terminal Systems" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "smart-outfit-matcher",
      title: "Smart OutFit Matcher",
      subtitle: "Intelligent Wardrobe Assistant & Algorithmic Stylist",
      category: "Desktop & Algorithms",
      tags: ["Java 17", "JavaFX 19", "Mathematical Model", "Algorithmic Styling"],
      description: "A modern, high-performance desktop software application developed in Java 17 and JavaFX 19. It serves as an intelligent personal wardrobe assistant and automated algorithmic stylist designed to eliminate daily decision fatigue and personal styling indecision. The application allows users to digitize and categorize their personal clothing items (Tops, Bottoms, Footwear), analyzes outfit combinations via a deterministic 4-factor multi-criteria mathematical scoring model, and recommends context-aware, color-harmonized outfits for any occasion, style, and season.",
      features: [
        "Deterministic 4-factor multi-criteria mathematical scoring engine",
        "Context-aware recommendations based on occasion, style & seasonal palette",
        "Interactive wardrobe digitization for Tops, Bottoms & Footwear",
        "Clean, responsive desktop UI built with modern JavaFX components"
      ],
      image: assetUrl("assets/projects/smartoutfit.png"),
      github: "https://github.com/ebi-theodore/Smartoutfit_matcher",
      demo: null,
      featured: true
    },
    {
      id: "expense-tracker",
      title: "Expense Tracker CLI App",
      subtitle: "Data-Driven Personal Finance & Visual Analytics",
      category: "Python & Data",
      tags: ["Python", "Pandas", "Matplotlib", "Tabulate", "UUID", "CSV Engine"],
      description: "A simple and efficient Python-based Expense Tracker that helps users record, manage, and analyze their daily expenses through a command-line interface. It uses CSV files to store expense records permanently and provides features such as adding expenses, viewing records, searching by expense name, and generating visual spending summaries using pie charts. Simplifies data handling, visualization, and unique expense identification.",
      features: [
        "Permanent, zero-bloat persistence using structured CSV data storage",
        "Visual analytics with automated Matplotlib spending pie charts",
        "Formatted CLI tables via Tabulate with search & filtering by title",
        "UUID generation ensuring collision-free transaction tracking"
      ],
      image: null,
      customPreview: "cli-tracker",
      github: "https://github.com/ebi-theodore/expenses_tracker",
      demo: null,
      featured: true
    },
    {
      id: "fastlearn",
      title: "FastLearn E-Learning Platform",
      subtitle: "Interactive Tech Course Exploration Portal",
      category: "Web Applications",
      tags: ["HTML5", "Tailwind CSS", "JavaScript", "Responsive Design", "Dark/Light Mode"],
      description: "FastLearn is a responsive online learning platform developed using HTML, Tailwind CSS, and JavaScript. It helps students explore technology courses such as Web Development, Generative AI, Cloud Computing, Data Science, Blockchain, and Machine Learning. The platform features a user-friendly interface, course listings, an About Us section, Contact Us section, and dark/light mode functionality.",
      features: [
        "Curated exploration tracks for AI, Web, Cloud, Blockchain & Data Science",
        "Instant Dark/Light theme switching with persisted user preference",
        "Fluid responsive design fine-tuned across mobile, tablet, and desktop",
        "Interactive course cards, smooth navigation, and contact integrations"
      ],
      image: null,
      customPreview: "fastlearn-web",
      github: "https://github.com/ebi-theodore/e-learning_landing_page",
      demo: "https://ebi-theodore.github.io/e-learning_landing_page/",
      featured: true
    },
    {
      id: "modern-qr",
      title: "Modern QR Generation",
      subtitle: "Customizable Desktop QR Studio with Real-Time Preview",
      category: "Desktop & Algorithms",
      tags: ["Python", "Tkinter", "ttkbootstrap", "QR Code Engine", "PNG Export"],
      description: "A modern desktop QR Code Generator built using Python, Tkinter, and ttkbootstrap (Bootstrap-themed UI for Tkinter). Users can enter any text or URL, customize QR properties (size, border, foreground/background color, and error correction level), and preview the generated QR code instantly. The app also allows saving the QR code as a PNG file.",
      features: [
        "Instant real-time QR code generation and live interactive preview",
        "Full color customization for both foreground and background palettes",
        "Configurable size, border spacing, and Reed-Solomon error correction",
        "High-resolution PNG export for digital and print distribution"
      ],
      image: assetUrl("assets/projects/modern_qr.png"),
      github: "https://github.com/ebi-theodore/QR_generate-",
      demo: null,
      featured: true
    }
  ],

  education: [
    {
      institution: "Easwari Engineering College (SRM Group)",
      degree: "Bachelor of Engineering (B.E.)",
      field: "Computer Science and Engineering",
      period: "Jul 2026 – May 2029",
      current: true,
      description: "Focusing on advanced algorithms, artificial intelligence, software engineering paradigms, and distributed systems. Actively building projects and competing in university hackathons.",
      highlights: [
        "Specialization in Computer Science & Engineering",
        "Active participant in technical symposiums and AI buildathons",
        "Developing hands-on intelligent full-stack applications"
      ]
    },
    {
      institution: "Central Polytechnic College",
      degree: "Diploma of Education",
      field: "Computer Engineering",
      period: "Jun 2023 – May 2026",
      current: false,
      grade: "8.40 CGPA",
      description: "Rigorous technical foundation in computer programming, database concepts, computer networks, hardware architecture, and front-end web engineering.",
      highlights: [
        "Graduated with distinction (8.40 CGPA)",
        "Solid grounding in systems, algorithms, and web technologies",
        "Practical laboratory problem-solving and software project execution"
      ]
    }
  ],

  // ALL 28 OFFICIAL CERTIFICATES EQUIPPED WITH HIGH-RESOLUTION SCREENSHOTS OR OFFICIAL BRAND BADGE IMAGES
  certifications: [
    // 1
    {
      id: "nptel-iot",
      title: "Introduction to the Internet of Things",
      issuer: "NPTEL",
      image: assetUrl("assets/certificate/image.png"),
      link: null,
      category: "IoT & Systems",
      badge: "NPTEL Elite"
    },
    // 2
    {
      id: "msft-genai",
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft & LinkedIn",
      image: assetUrl("assets/brands/carrer_essentials_ai.png"),
      link: "https://www.linkedin.com/learning/certificates/c1c8d8c0fb4b50ec70d75af1e7426e79091a59ea9dc8c315337bdbfa4e6de132?contentTrackingId=i59xnDYESyCGxM0Mzux%2F4A%3D%3D&viewName=premium-nav-upsell-text&upsellOrderOrigin=Tracking%3Av1%3Apremium_nav_upsell_text%3ANav%3AIn-Product+",
      category: "AI & GenAI",
      badge: "Microsoft Certified"
    },
    // 3
    {
      id: "li-copilot-work",
      title: "Learning Microsoft 365 Copilot for Work",
      issuer: "LinkedIn Learning",
      image: assetUrl("assets/brands/Learning_Microsoft_365.png"),
      link: "https://www.linkedin.com/learning/certificates/3f03ebaf79ede0a183365c4cad6a0cd715e9ed0ebda8cd35e7bd9275588bef50?contentTrackingId=AyJW4n1sQnqsvQSElw%2FFmQ%3D%3D&viewName=premium-nav-upsell-text&upsellOrderOrigin=Tracking%3Av1%3Apremium_nav_upsell_text%3ANav%3AIn-Product",
      category: "AI & GenAI",
      badge: "Microsoft 365"
    },
    // 4
    {
      id: "li-genai-ethics",
      title: "Ethics in the Age of Generative AI",
      issuer: "LinkedIn Learning",
      image: assetUrl("assets/brands/Ethics_in _the_Age.png"),
      link: "https://www.linkedin.com/learning/certificates/83e4545a971c0ed8bcab5fa13b3d64fe235e46b90dad8366787415b5bfdf26f9?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BojbLQTZSTpudiq%2FPdb9HqA%3D%3D",
      category: "AI & GenAI",
      badge: "AI Ethics"
    },
    // 5
    {
      id: "li-genai-partnership",
      title: "Generative AI: From Prompts to Partnership",
      issuer: "LinkedIn Learning",
      image: assetUrl("assets/brands/Generative_AI.png"),
      link: "https://www.linkedin.com/learning/certificates/96bb99db31a14b389dcf5f7e7161997af96e6a83d8d5599a14e38485867f57dc?contentTrackingId=nB5dEfqmQw%2BkmM3dOx4s%2BA%3D%3D&viewName=premium-nav-upsell-text&upsellOrderOrigin=Tracking%3Av1%3Apremium_nav_upsell_text%3ANav%3AIn-Product",
      category: "AI & GenAI",
      badge: "Prompt Engineering"
    },
    // 6
    {
      id: "li-ai-literacy",
      title: "Your Top AI Questions Answered: AI Literacy for Everyone",
      issuer: "LinkedIn Learning",
      image: assetUrl("assets/brands/Your_Top_AI_Questions.png"),
      link: "https://www.linkedin.com/learning/certificates/171844bae229211834ed983872c6bb8277db2ad4153699352147bdc2add69cee?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BeC%2F444r7Tyq43j%2FIk98miQ%3D%3D",
      category: "AI & GenAI",
      badge: "AI Literacy"
    },
    // 7
    {
      id: "nptel-mis",
      title: "Management Information System",
      issuer: "NPTEL",
      image: assetUrl("assets/certificate/mis.png"),
      link: null,
      category: "IoT & Systems",
      badge: "NPTEL Verified"
    },
    // 8
    {
      id: "li-everyday-ai",
      title: "Everyday AI Concepts",
      issuer: "LinkedIn Learning",
      image: assetUrl("assets/brands/Everyday_AI_Concepts.png"),
      link: "https://www.linkedin.com/learning/certificates/696f651f88eec1371a10bc1a9f88999052c09ab058283333a869ec8a5f80dfac?contentTrackingId=SxrjlJNIRVm5MoycPE%2Fb1w%3D%3D&viewName=premium-nav-upsell-text&upsellOrderOrigin=Tracking%3Av1%3Apremium_nav_upsell_text%3ANav%3AIn-Product",
      category: "AI & GenAI",
      badge: "AI Fundamentals"
    },
    // 9
    {
      id: "stanford-codeinplace",
      title: "Introduction to Programming Using Python",
      issuer: "Code in Place (Stanford University)",
      image: assetUrl("assets/certificate/codeinplace.png"),
      link: null,
      category: "Programming & Web",
      badge: "Stanford Community"
    },
    // 10
    {
      id: "tamil-tech-gemini",
      title: "Build Your First AI Assistant with Python & Gemini API",
      issuer: "Tamil Technology",
      image: assetUrl("assets/certificate/tamiltech.png"),
      link: null,
      category: "AI & GenAI",
      badge: "Gemini API Assistant"
    },
    // 11
    {
      id: "google-gemini",
      title: "Gemini Certified University Student",
      issuer: "Google for Education",
      image: assetUrl("assets/brands/gemini_university.png"),
      link: "https://edu.google.accredible.com/e3bf0ba5-34a5-45c0-a052-0a153e6eccad#acc.NgtuT4kZ",
      category: "AI & GenAI",
      badge: "Google Certified"
    },
    // 12
    {
      id: "guvi-chatgpt",
      title: "ChatGPT for Everyone",
      issuer: "HCL GUVI",
      image: assetUrl("assets/brands/ChatGPT_for_Everyone.png"),
      link: "https://www.guvi.in/share-certificate/Vx5L59575847112peA",
      category: "AI & GenAI",
      badge: "GUVI Certified"
    },
    // 13
    {
      id: "anna-univ-kode-wars",
      title: "Kurukshetra 2026 (K!26) K!ode Wars",
      issuer: "Anna University Chennai",
      image: assetUrl("assets/certificate/anna.png"),
      link: null,
      category: "Competitions & Honors",
      badge: "Anna University"
    },
    // 14
    {
      id: "ai-impact-summit",
      title: "Certificate of Participation — AI Impact Summit Buildathon",
      issuer: "India AI Impact Summit 2026 / GUVI",
      image: assetUrl("assets/brands/AI_Impact_Summit_Buildathon.png"),
      link: "https://www.guvi.in/share-certificate/8M7nA1T7F86206k8Pt",
      category: "Competitions & Honors",
      badge: "National Summit"
    },
    // 15
    {
      id: "coursera-dataviz",
      title: "Overview of Data Visualization",
      issuer: "Coursera",
      image: assetUrl("assets/brands/Data_visualization.png"),
      link: "https://www.coursera.org/account/accomplishments/verify/TGVLXNR4Z42V",
      category: "Programming & Web",
      badge: "Coursera Verified"
    },
    // 16
    {
      id: "harvard-cs50p",
      title: "CS50P – Introduction to Programming with Python",
      issuer: "Harvard University",
      image: assetUrl("assets/certificate/harvard.png"),
      link: null,
      category: "Programming & Web",
      badge: "Harvard Verified"
    },
    // 17
    {
      id: "guvi-star",
      title: "HCL GUVI STaR (Scholarship Test and Rewards)",
      issuer: "HCL GUVI",
      image: assetUrl("assets/brands/HCL_GUVI_STAR.png"),
      link: "https://www.guvi.in/share-certificate/H3131s063g85737Wl6",
      category: "Competitions & Honors",
      badge: "GUVI STaR Scholar"
    },
    // 18
    {
      id: "guvi-cloud",
      title: "Introduction to Cloud Computing",
      issuer: "HCL GUVI",
      image: assetUrl("assets/brands/Introduction_to_cloud_computer.png"),
      link: "https://www.guvi.in/share-certificate/143CIj06h7S561WE48",
      category: "Programming & Web",
      badge: "Cloud Certified"
    },
    // 19
    {
      id: "simplilearn-prompt",
      title: "Introduction to Prompt Engineering",
      issuer: "Simplilearn",
      image: assetUrl("assets/certificate/simplelearn.png"),
      link: null,
      category: "AI & GenAI",
      badge: "Simplilearn"
    },
    // 20
    {
      id: "guvi-html-css-project",
      title: "HTML CSS Project",
      issuer: "HCL GUVI",
      image: assetUrl("assets/brands/HTML&CSS.png"),
      link: "https://www.guvi.in/share-certificate/113Q4q69ncYk4G3978",
      category: "Programming & Web",
      badge: "Web Project"
    },
    // 21
    {
      id: "mongodb-crud",
      title: "CRUD Operations in MongoDB",
      issuer: "MongoDB (Credly)",
      image: assetUrl("assets/brands/CRUD_opertion.png"),
      link: "https://www.credly.com/badges/2251ebcf-63b1-4999-a944-28ed55e75ae1/public_url",
      category: "Programming & Web",
      badge: "MongoDB Credly"
    },
    // 22
    {
      id: "iit-bombay-html",
      title: "HTML Web Development",
      issuer: "IIT Bombay (Spoken Tutorial, EduPyramids, SINE)",
      image: assetUrl("assets/certificate/iitbom.png"),
      link: null,
      category: "Programming & Web",
      badge: "IIT Bombay"
    },
    // 23
    {
      id: "guvi-python",
      title: "Python Programming",
      issuer: "HCL GUVI",
      image: assetUrl("assets/brands/Python_Programmer.png"),
      link: "https://www.guvi.in/share-certificate/831b0K684nN7LZ5X73",
      category: "Programming & Web",
      badge: "Python Certified"
    },
    // 24
    {
      id: "guvi-copilot",
      title: "Microsoft Copilot Certification",
      issuer: "HCL GUVI",
      image: assetUrl("assets/brands/Microsofr_copilot.png"),
      link: "https://www.guvi.in/verify-certificate.html?id=8B730mT6wF3d151Pe9&course=microsoftcopilot",
      category: "AI & GenAI",
      badge: "Copilot Specialist"
    },
    // 25
    {
      id: "li-copilot-bizchat",
      title: "Learning Microsoft 365 Copilot and Business Chat",
      issuer: "LinkedIn Learning",
      image: assetUrl("assets/brands/Learning_Microsoft_Chat.png"),
      link: "https://www.linkedin.com/learning/certificates/161697816ebb8757f27e03298ebc91b7153b3059ae80cbfba63d9da9e984d5af/",
      category: "AI & GenAI",
      badge: "Business Chat"
    },
    // 26
    {
      id: "udemy-html",
      title: "Become HTML Hero",
      issuer: "Udemy",
      image: assetUrl("assets/certificate/Udemy.png"),
      link: null,
      category: "Programming & Web",
      badge: "Udemy Verified"
    },
    // 27
    {
      id: "hp-ai-beginner",
      title: "AI for Beginners",
      issuer: "HP LIFE",
      image: assetUrl("assets/certificate/HP.png"),
      link: null,
      category: "AI & GenAI",
      badge: "HP Foundation"
    },
    // 28
    {
      id: "hackerrank-js",
      title: "JavaScript (Basic) Skill Assessment",
      issuer: "HackerRank",
      image: assetUrl("assets/certificate/hackrack.png"),
      link: null,
      category: "Programming & Web",
      badge: "HackerRank Gold"
    }
  ]
};
