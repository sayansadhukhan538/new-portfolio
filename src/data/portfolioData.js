// ─── PERSONAL INFO ───────────────────────────────────────────────────────────
export const personal = {
  name: { first: "Sayan", last: "Sadhukhan" },
  email: "sayan.sadhukhan.dev@gmail.com",
  phone: "+91 98516 00162",
  linkedin: "https://www.linkedin.com/in/sayan-sadhukhan-4413801a1/", // ← replace with your actual LinkedIn URL
  location: "Kolkata, West Bengal, India",
  github: "https://github.com/sayansadhukhan538",
  summary:
    "Results-driven developer with 2+ years building scalable, pixel-perfect cross-platform mobile and web applications. Passionate about clean code, great UX, and AI-assisted development.",
};

// ─── STATS ───────────────────────────────────────────────────────────────────
export const stats = [
  { num: "2+", label: "Years Exp." },
  { num: "6+", label: "Apps Built" },
  { num: "36%", label: "Faster Delivery" },
  { num: "8.60", label: "GPA Score" },
];

// ─── TYPING ROLES ─────────────────────────────────────────────────────────────
export const typingRoles = [
  "React Native Developer",
  "Mobile App Developer",
  "React.js Developer",
  "Web Developer",
  "Full Stack Developer",
  "Frontend Engineer",
];

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
export const experience = [
  {
    id: "job-1",
    title: "Associate Software Developer",
    company: "Utkal Labs",
    location: "Remote, India",
    period: "May 2024 – Present",
    projects: [
      {
        id: "proj-e",
        name: "DoorBell – Daily Tracker App (React Native Expo)",
        storeLinks: {
          googlePlay:
            "https://play.google.com/store/apps/details?id=com.utkallabs.doorbell",
          appStore:
            "https://apps.apple.com/in/app/doorbell-daily-tracker/id6786612147",
        },
        bullets: [
          "First end-to-end Play Store & App Store deployment — owned the full lifecycle from development to production release.",
          "Implemented local notifications with Expo Notifications and built a robust reminder system with snooze functionality.",
          "Integrated Google Sign-In (Google Cloud Console) with SQLite local database and Google Drive backup/restore — enabling seamless data migration across devices (similar to WhatsApp backup).",
          "Handled app signing, Play Console setup, release management, and optimized UX for reliable notification edge cases.",
        ],
      },
      {
        id: "proj-d",
        name: "Credit Card Financial Management Fintech App (React Native CLI)",
        storeLinks: {
          googlePlay:
            "https://play.google.com/store/apps/details?id=com.ccperks",
          appStore: "https://apps.apple.com/in/app/ccperk/id6747616846",
        },
        bullets: [
          "Built cashback tracking, expense management, and rewards features with OAuth integration for Gmail, Outlook, and Yahoo to parse email receipts.",
          "Implemented deep linking with referral-code-based sign-up flow and Google AdSense for daily reward claims.",
          "Leveraged GitHub Copilot and GPT-4.1 to accelerate UI component scaffolding.",
        ],
      },
      {
        id: "proj-a",
        name: "AI-Powered Job Search Platform (React.js)",
        bullets: [
          "Built scalable recruiter & candidate portal using React.js, Redux Toolkit, and Tailwind CSS with full responsiveness.",
          "Integrated third-party OAuth 2.0 sign-in (Google, LinkedIn) for streamlined user authentication.",
          "Implemented DnD Kit drag-and-drop kanban board and calendar UI for interview scheduling with Zoom & Google Meet API integration.",
          "Utilized GitHub Copilot and GPT-5 for code generation, debugging, and unit tests — reducing development time by ~30%.",
        ],
      },
      {
        id: "proj-b",
        name: "Referral Tracking Mobile App (React Native CLI)",
        storeLinks: {
          googlePlay:
            "https://play.google.com/store/apps/details?id=com.aifscwmobile",
        },
        bullets: [
          "Developed cross-platform referral management app for a US-based fencing company using React Native (CLI).",
          "Integrated Firebase Authentication and Firestore for real-time data sync and secure user management.",
          "Used Claude AI for generating boilerplate code and Grok for rapid API schema design iterations.",
        ],
      },
      {
        id: "proj-c",
        name: "Student Competitive Exam App (React Native Expo)",
        bullets: [
          "Designed and shipped a location-aware exam-finder app integrating GPS services for nearby exam centers, food, and lodging.",
          "Implemented push notifications and deep linking for better user engagement and retention.",
        ],
      },
    ],
  },
  {
    id: "job-2",
    title: "Trainee Engineer",
    company: "Utkal Labs",
    location: "Remote, India",
    period: "Sep 2023 – Apr 2024",
    projects: [
      {
        id: "proj-e",
        name: "Board's Admin Portal – CSPDCL Electricity Department",
        bullets: [
          "Developed and maintained new features for an enterprise admin panel using React.js and Material UI.",
          "Improved UI/UX patterns and component reusability, enhancing operational efficiency across dashboard modules.",
          "Participated in code reviews, wrote clean ES6+ JavaScript, and maintained Git branching strategies.",
        ],
      },
    ],
  },
];

// ─── FEATURED PROJECTS ───────────────────────────────────────────────────────
export const projects = [
  {
    id: "fp-1",
    num: "01",
    name: "ERP for Photography Business",
    desc: "Full-featured admin portal with CRUD operations for users, tickets, and orders. Interactive dashboards with Recharts visualizing order volume, revenue, and profit trends with monthly filters. Includes employee attendance tracking and RBAC.",
    tags: ["React.js", "Material UI", "Recharts"],
    highlight: "Client Project",
  },
  // {
  //   id: 'fp-2',
  //   num: '02',
  //   name: 'AI-Powered Job Search Platform',
  //   desc: 'Scalable recruiter & candidate portal with drag-and-drop Kanban board, calendar scheduling, Zoom & Google Meet integrations, and OAuth 2.0 authentication. Delivered 30% faster with AI-assisted development.',
  //   tags: ['React.js', 'Redux Toolkit', 'Tailwind', 'OAuth 2.0'],
  //   highlight: null,
  // },
  // {
  //   id: 'fp-3',
  //   num: '03',
  //   name: 'Referral Tracking Mobile App',
  //   desc: 'Cross-platform referral management app for a US-based fencing company. Real-time data sync via Firebase Firestore, secure authentication, and AI-assisted API schema design.',
  //   tags: ['React Native', 'Firebase', 'Firestore'],
  //   highlight: 'US Client',
  // },
  // {
  //   id: 'fp-4',
  //   num: '04',
  //   name: 'Credit Card Financial Manager',
  //   desc: 'Cashback tracking, expense management, and rewards features. OAuth integration with Gmail, Outlook, and Yahoo for email receipt parsing. Deep linking and referral-code-based sign-up flow.',
  //   tags: ['React Native', 'OAuth 2.0', 'Deep Linking', 'Google AdSense'],
  //   highlight: null,
  // },
  // {
  //   id: 'fp-5',
  //   num: '05',
  //   name: 'Student Competitive Exam App',
  //   desc: 'Location-aware exam-finder app integrating GPS services for nearby exam centers, food, and lodging discovery. Push notifications and deep linking for improved user engagement.',
  //   tags: ['React Native Expo', 'Google Maps SDK', 'Push Notifications'],
  //   highlight: null,
  // },
  // {
  //   id: 'fp-6',
  //   num: '06',
  //   name: 'CSPDCL Enterprise Admin Portal',
  //   desc: 'Enterprise-grade admin panel for the CSPDCL Electricity Department. Feature development, UI/UX improvements, and enhanced component reusability across operational dashboard modules.',
  //   tags: ['React.js', 'Material UI', 'ES6+'],
  //   highlight: 'Enterprise',
  // },
];

// ─── SKILLS ──────────────────────────────────────────────────────────────────
export const skillGroups = [
  {
    id: "sg-1",
    title: "Languages",
    skills: ["JavaScript ES6+", "TypeScript", "C++"],
  },
  {
    id: "sg-2",
    title: "Frontend",
    skills: [
      "React.js",
      "React Native CLI",
      "React Native Expo",
      "Next.js",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "sg-3",
    title: "Styling",
    skills: ["Tailwind CSS", "Material UI", "Styled Components", "NativeWind"],
  },
  {
    id: "sg-4",
    title: "State Management",
    skills: ["Redux Toolkit", "Context API", "Zustand"],
  },
  {
    id: "sg-5",
    title: "Backend & APIs",
    skills: [
      "REST APIs",
      "Firebase Auth",
      "Firestore",
      "OAuth 2.0",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
    ],
  },
  {
    id: "sg-6",
    title: "Tools & DevOps",
    skills: ["Git & GitHub", "Docker", "Jira", "Postman", "Figma", "VS Code"],
  },
  {
    id: "sg-7",
    title: "Mobile Specialties",
    skills: [
      "Deep Linking",
      "Push Notifications",
      "Google Cloud Console",
      "SQLite",
      "Zoom SDK",
      "DnD Kit",
      "Recharts",
    ],
  },
  { id: "sg-8", title: "Testing", skills: ["Jest", "React Testing Library"] },
];

export const aiTools = [
  "GitHub Copilot",
  "ChatGPT / GPT-4o",
  "Claude (Anthropic)",
  "Grok (xAI)",
  "Cursor AI",
];

// ─── EDUCATION ───────────────────────────────────────────────────────────────
export const education = [
  {
    id: "edu-1",
    degree: "B.Sc. Computer Science & Information Technology",
    school: "University of Engineering and Management, Kolkata",
    period: "Jul 2019 – May 2023",
    note: "GPA: 8.60 / 10",
  },
  {
    id: "edu-2",
    degree: "Higher Secondary (Science)",
    school: "Krishnanagar Collegiate School",
    period: "Apr 2017 – May 2018",
    note: null,
  },
  {
    id: "edu-3",
    degree: "Secondary",
    school: "Krishnanagar Collegiate School",
    period: "Jan 2015 – Mar 2016",
    note: null,
  },
];
