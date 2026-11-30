import linkedinIcon from "../assets/images/linkdin.png";
import gallerydebugging from "../assets/images/testing.png";
import gallerygit from "../assets/images/gallery/git.jpg";
import galleryreact from "../assets/images/gallery/react.jpg";
import gallerynext from "../assets/images/gallery/next.jpg";
import galleryjavascript from "../assets/images/gallery/javascript.jpg";
import galleryui from "../assets/images/gallery/ui.jpg";
import gallerystate from "../assets/images/gallery/state.jpg";
import galleryapi from "../assets/images/gallery/api.jpg";
import galleryperformance from "../assets/images/stock-market.png";
import galleryai from "../assets/images/translator.png";
import gallerynetwork from "../assets/images/management.png";
import heroImage from "../assets/images/aditya.jpg";
import emailIcon from "../assets/images/email.png";
import githubIcon from "../assets/images/git.png";
import reactIcon from "../assets/images/tech.png";
import uiIcon from "../assets/images/ux-ui.png";
import apiIcon from "../assets/images/api.png";
import performanceIcon from "../assets/images/stock-market.png";
import toolsIcon from "../assets/images/soft.png";
import managementIcon from "../assets/images/management.png";
import testingIcon from "../assets/images/testing.png";
import resumePDF from "../assets/images/Aditya Kumar Sahu.pdf";

export const profile = {
  name: "Aditya Kumar Sahu",
  role: "Frontend Developer | React.js & Next.js",
  heroImage,
  resumePDF,
  email: "sahooaditya370@gmail.com",
  github: "https://github.com/sahooaditya",
  linkedin: "https://www.linkedin.com/in/aditya-kumar-sahu90/",
  location: "Bengaluru, India / Remote",
  summary:
    "Frontend-focused developer with 4+ years of experience building responsive React and Next.js products, now expanding deeper into full-stack development with Node.js, Firebase, APIs, databases, and deployment workflows.",
  highlights: [
    "4+ years experience",
    "React + Next.js",
    "TypeScript",
    "APIs & authentication",
    "Available for roles",
  ],
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Explore", href: "#explore" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    title: "Frontend Engineering",
    icon: reactIcon,
    description:
      "Frontend Development using React.js, Next.js, JavaScript, TypeScript, Redux, Redux Toolkit, REST APIs, Tailwind CSS, Material UI, Ant Design, SCSS, Micro Frontend Architecture, reusable components, responsive UI, state management, performance optimization, authentication, and scalable web application development.",
    stack: [
      "React.js", "Next.js", "JavaScript", "TypeScript", "Redux", "Redux Toolkit",
      "REST APIs", "Tailwind CSS", "Material UI", "Ant Design", "SCSS",
      "Micro Frontend Architecture", "Reusable Components", "Responsive UI",
      "State Management", "Performance Optimization", "Authentication", "Scalable Web Applications",
    ],
    level: 92,
  },
  {
    title: "UI Craft",
    icon: uiIcon,
    description:
      "Responsive layouts, glass UI, micro-interactions, accessibility basics, and polished CSS systems.",
    stack: ["HTML5", "CSS3", "SCSS", "Tailwind", "Bootstrap"],
    level: 90,
  },
  {
    title: "API Integration",
    icon: apiIcon,
    description:
      "REST APIs, Firebase workflows, async states, authentication patterns, validation, and error handling.",
    stack: ["REST", "Axios", "Fetch", "Firebase", "JWT", "Postman"],
    level: 86,
  },
  {
    title: "Full Stack Growth",
    icon: managementIcon,
    description:
      "Learning and building backend features with Node.js, Express, database models, and API-first architecture.",
    stack: ["Node.js", "Express.js", "MongoDB", "Firestore", "Auth"],
    level: 74,
  },
  {
    title: "Performance",
    icon: performanceIcon,
    description:
      "Lazy loading, image optimization, clean state updates, and responsive performance tuning.",
    stack: ["SEO", "Lazy Load", "Memoization", "DevTools"],
    level: 82,
  },
  {
    title: "Tooling",
    icon: toolsIcon,
    description:
      "Git workflows, npm, debugging, clean component boundaries, and maintainable project structure.",
    stack: ["Git", "GitHub", "npm", "ESLint", "VS Code"],
    level: 85,
  },
  {
    title: "Quality & Testing",
    icon: testingIcon,
    description:
      "Debugging, browser testing, form edge cases, API checks, and release-ready UI verification.",
    stack: ["DevTools", "Jest", "Manual QA", "Error States"],
    level: 78,
  },
];

export const exploreTech = [
  {
    title: "Frontend",
    text: "React.js, Next.js, reusable components, responsive layouts, animations, route-based screens, and pixel-polished UI delivery.",
    items: ["React.js", "Next.js", "Redux Toolkit", "GSAP", "Material UI", "Tailwind CSS"],
  },
  {
    title: "Backend",
    text: "Expanding into backend services with clean REST endpoints, validation, authentication, and reusable server logic.",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Middleware", "Postman"],
  },
  {
    title: "Database & Cloud",
    text: "Building data flows with Firebase today and growing toward database design, CRUD APIs, and deployment-ready systems.",
    items: ["Firebase", "Firestore", "MongoDB", "Cloud Storage", "Hosting", "Environment Config"],
  },
  {
    title: "Workflow",
    text: "Comfortable shipping with Git, GitHub, npm scripts, debugging tools, responsive checks, and performance improvements.",
    items: ["Git", "GitHub", "npm", "ESLint", "Chrome DevTools", "Deployment"],
  },
];

export const experiences = [
  {
    role: "React.js Software Developer",
    company: "QSImpACT",
    period: "April 2024 - April 2026",
    location: "United Kingdom / Remote",
    points: [
      "Integrated 10+ REST APIs for content delivery and user management, reducing manual data processing time by 40%.",
      "Built role-based interfaces that improved task efficiency by 30% and reduced page load time by 35%.",
      "Created interactive Highcharts dashboards to make complex datasets easier to understand.",
      "Delivered responsive, cross-browser interfaces that reduced bounce rate by 20%.",
    ],
  },
  {
    role: "React Developer",
    company: "Nativebyte Software LLP",
    period: "January 2023 - March 2024",
    location: "Delhi / Odisha",
    points: [
      "Integrated REST APIs with Axios and Fetch for data-heavy product screens.",
      "Managed complex state with Redux, Context API, and route-driven interfaces.",
      "Handled form flows, request payloads, response mapping, and practical API debugging with backend teams.",
      "Implemented WebSocket updates, Razorpay payment interfaces, and Firebase OTP login with JWT sessions.",
    ],
  },
  {
    role: "Software Developer",
    company: "DivineAI Pvt. Ltd.",
    period: "August 2021 - December 2022",
    location: "Bhubaneswar / Odisha",
    points: [
      "Developed responsive React interfaces and mentored interns on frontend practices.",
      "Debugged UI flows, improved performance, and supported API-driven deployment work.",
      "Contributed to database-backed web application features, reusable interface modules, and CRUD-style workflows.",
    ],
  },
];

export const projects = [
  {
    title: "QS ImpACT",
    type: "Impact Submission Platform",
    description: "Helping users submit their impact stories and helping administrators manage them through clear, role-based workflows.",
    tags: ["Next.js","TypeScript","Ant Design","Redux","REST APIs"],
    image: galleryui,
    contributions: ["Responsive submission forms and Admin/User dashboards.","Draft recovery for in-progress forms after a refresh or return visit.","API-driven content, user management, and interactive impact dashboards."],
  },
  {
    title: "SVS Gold",
    type: "Gold Buying & Pledged Gold Services",
    description: "Making gold-selling and pledged-gold services easier to explore, with clear service pages and straightforward enquiry paths.",
    tags: ["React.js","Tailwind CSS","Google Apps Script","REST APIs"],
    image: galleryapi,
    contributions: ["Responsive layouts and clear service navigation for customers.","Admin features for rate updates and data exports.","API integrations for real-time information and platform operations."],
  },
];

export const freelanceProjects = [
  {
    "title": "Business Websites",
    "category": "A clear first impression",
    "description": "A responsive website that explains your business, makes services easy to find, and gives visitors a straightforward way to get in touch.",
    "outcome": "Landing pages, service sections, mobile layouts, and enquiry forms.",
    "stack": [
      "React",
      "Responsive UI",
      "SEO"
    ]
  },
  {
    "title": "Product & Dashboard UI",
    "category": "Complex data, clear interfaces",
    "description": "Readable dashboards, useful filters, and reliable loading and error states for the people using your product every day.",
    "outcome": "Reusable screens, charts, tables, and API-connected workflows.",
    "stack": [
      "React",
      "Next.js",
      "Highcharts",
      "REST APIs"
    ]
  },
  {
    "title": "Frontend Improvements",
    "category": "Make your existing product better",
    "description": "Help with slow pages, inconsistent components, difficult forms, and layouts that need more care on mobile.",
    "outcome": "Performance tuning, UI fixes, component refactoring, and authentication flows.",
    "stack": [
      "TypeScript",
      "Performance",
      "State Management"
    ]
  }
];

export const galleryFilters = ["All","Professional Profile","Core Technologies","Development Expertise","Projects","Professional Branding"];

export const galleryImages = [
  { title: "Professional Overview", category: "Professional Profile", label: "PROFILE", image: heroImage, imageFit: "cover", description: "4+ years of experience delivering production-ready frontend applications." },
  { title: "React.js Engineering", category: "Core Technologies", label: "TECHNOLOGY", image: galleryreact, imageFit: "contain", description: "Building reusable components, custom hooks, and scalable application architecture." },
  { title: "Next.js Development", category: "Core Technologies", label: "TECHNOLOGY", image: gallerynext, imageFit: "contain", description: "Developing SEO-friendly applications with SSR, SSG, and optimized rendering." },
  { title: "JavaScript & TypeScript", category: "Core Technologies", label: "TECHNOLOGY", image: galleryjavascript, imageFit: "contain", description: "Implementing maintainable, type-safe, and efficient application logic." },
  { title: "UI Engineering", category: "Development Expertise", label: "TECHNOLOGY", image: galleryui, imageFit: "contain", description: "Translating Figma designs into pixel-perfect, responsive interfaces." },
  { title: "State Management", category: "Development Expertise", label: "TECHNOLOGY", image: gallerystate, imageFit: "contain", description: "Managing complex application states using Redux Toolkit and Context API." },
  { title: "API Architecture", category: "Development Expertise", label: "TECHNOLOGY", image: galleryapi, imageFit: "contain", description: "Integrating REST APIs, authentication, and real-time application workflows." },
  { title: "Performance Engineering", category: "Development Expertise", label: "TECHNOLOGY", image: galleryperformance, imageFit: "contain", description: "Improving Core Web Vitals, loading performance, lazy loading, and code splitting." },
  { title: "AI Integration", category: "Development Expertise", label: "TECHNOLOGY", image: galleryai, imageFit: "contain", description: "Integrating AI/ML and LLM APIs with OpenAI, Azure OpenAI, and Claude." },
  { title: "Professional Network", category: "Professional Branding", label: "BRANDING", image: gallerynetwork, imageFit: "contain", description: "Professional presence, networking, and career development." },
  { title: "Git Workflow", category: "Development Expertise", label: "TECHNOLOGY", image: gallerygit, imageFit: "contain", description: "Version control, branching, and collaborative development workflows using Git." },
  {
    title: "Data Visualization with Highcharts",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: galleryperformance,
    imageFit: "contain",
    description: "Building interactive dashboards that turn complex datasets into clear, user-friendly visualizations.",
  },
  {
    title: "Real-Time Applications",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: galleryapi,
    imageFit: "contain",
    description: "Implementing WebSocket updates for live data accuracy and faster user interactions.",
  },
  {
    title: "Secure Authentication",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: galleryapi,
    imageFit: "contain",
    description: "Configuring Firebase OTP login, JWT token handling, and secure user sessions.",
  },
  {
    title: "Payment Integration",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: galleryui,
    imageFit: "contain",
    description: "Building secure Razorpay payment UI flows that reduce transaction failures and user drop-offs.",
  },
  {
    title: "Draft Recovery & Form Workflows",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: gallerystate,
    imageFit: "contain",
    description: "Persisting in-progress form data so users can recover drafts after refreshing or revisiting the page.",
  },
  {
    title: "Testing & Debugging",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: gallerydebugging,
    imageFit: "contain",
    description: "Using React Developer Tools and browser tools to debug interfaces, handle errors, and improve reliability.",
  },
  {
    title: "AI-Assisted Development",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: galleryai,
    imageFit: "contain",
    description: "Using Claude, ChatGPT, and Cursor AI to support faster coding and debugging.",
  },
  {
    title: "Agile Collaboration & Mentorship",
    category: "Professional Profile",
    label: "PROFILE",
    image: gallerynetwork,
    imageFit: "contain",
    description: "Contributing through code reviews, mentorship, sprint planning, technical documentation, and cross-functional collaboration.",
  },
  {
    title: "E-commerce Interfaces",
    category: "Development Expertise",
    label: "TECHNOLOGY",
    image: galleryui,
    imageFit: "contain",
    description: "Building responsive React and Redux shopping interfaces with seamless application state and API-driven data flows.",
  },
  {
    title: "QS ImpACT | Impact Submission Platform",
    category: "Projects",
    label: "PROJECT",
    image: galleryui,
    imageFit: "contain",
    description: "Built Next.js and TypeScript submission workflows, role-based Admin/User dashboards, REST API integrations, and recoverable form drafts using Ant Design, SCSS Modules, and Redux.",
  },
  {
    title: "SVS Gold | Gold Buying & Pledged Gold Services",
    category: "Projects",
    label: "PROJECT",
    image: galleryapi,
    imageFit: "contain",
    description: "Developed responsive service pages, enquiry calls to action, admin rate updates, and data exports using React.js, Tailwind CSS, Google Apps Script, and REST APIs.",
  },
];

export const contactCards = [
  { label: "Email", value: profile.email, icon: emailIcon, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "github.com/sahooaditya", icon: githubIcon, href: profile.github },
  { label: "LinkedIn", value: "Connect with Aditya", icon: linkedinIcon, href: profile.linkedin },
];
