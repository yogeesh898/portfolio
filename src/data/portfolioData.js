// ─────────────────────────────────────────────
//  PORTFOLIO DATA — Edit this file to update
//  all content across the entire website.
// ─────────────────────────────────────────────

// ── Personal Info ────────────────────────────
export const personalInfo = {
  name: "Yogeesh",
  initials: "YG",
  role: "QA Intern",
  tagline: "Ensuring Quality is a Priority",
  location: "Bangalore, India",
  email: "yogeesh@gmail.com",
  phone: "+91 98765 43210",
  github: "https://github.com/yogeesh",
  linkedin: "https://linkedin.com/in/yogeesh",
  githubDisplay: "github.com/yogeesh",
  linkedinDisplay: "linkedin.com/in/yogeesh",
  degree: "B.E. / B.Tech",
  availabilityText: "Available for Opportunities",
  heroBadgeText: "Available for Opportunities",
  avatarBadge: "QA Expert",
  bio: [
    "I'm <strong>Yogeesh</strong>, a passionate QA Intern with a keen eye for detail and a commitment to delivering flawless software. I specialize in Manual Testing, Test Case Design, and Bug Reporting, with hands-on experience in agile development environments.",
    "My approach to quality assurance goes beyond just finding bugs — I believe in understanding the user experience deeply to ensure software not only works but <em>works beautifully</em>. I enjoy collaborating with development teams to implement test strategies that catch issues early in the SDLC.",
    "When I'm not testing software, I'm sharpening my skills in automation tools like Selenium and exploring modern testing methodologies to stay current with industry best practices."
  ],
  traits: ["Detail-Oriented", "Problem Solver", "Team Player", "Fast Learner", "QA Advocate"],
  heroDesc: "Passionate about delivering flawless software experiences. Skilled in manual & automated testing, finding bugs before users do, and ensuring every release meets the highest quality standards."
};

// ── Navigation Links ─────────────────────────
export const navLinks = [
  { label: "Home",       href: "#hero" },
  { label: "About",      href: "#about" },
  { label: "Experience", href: "#experience" },
//   { label: "Skills",     href: "#skills" },
//   { label: "Education",  href: "#education" },
//   { label: "Projects",   href: "#projects" },
//   { label: "Courses",    href: "#courses" },
  { label: "Contact",    href: "#contact" }
];

// ── Hero Stats ────────────────────────────────
export const heroStats = [
  { value: "50+",  label: "Test Cases Written" },
  { value: "100%", label: "Bug Detection Rate" },
  { value: "5+",   label: "Projects Tested" }
];

// ── Hero Floating Cards ───────────────────────
export const heroFloatingCards = [
  { icon: "faBug",         title: "Bug Found!",    sub: "Critical — Fixed",   cssClass: "fc-1" },
  { icon: "faCircleCheck",  title: "Tests Passed",  sub: "48 / 48",            cssClass: "fc-2" },
  { icon: "faBolt",         title: "QA Automation", sub: "Selenium · Cypress", cssClass: "fc-3" }
];

// ── About Quick Info ──────────────────────────
// icon field is used as a key to lookup the actual React icon in the component
export const aboutQuickInfo = [
  { iconKey: "user",     label: "Name",     value: "Yogeesh" },
  { iconKey: "brief",    label: "Role",     value: "QA Intern" },
  { iconKey: "location", label: "Location", value: "India" },
  { iconKey: "book",     label: "Degree",   value: "B.E. / B.Tech" }
];

// ── Experience ────────────────────────────────
export const experiences = [
  {
    id: 1,
    role: "QA Intern",
    company: "Tech Solutions Pvt. Ltd.",
    location: "Bangalore, India",
    period: "Jan 2025 – Present",
    type: "Internship",
    color: "#0ea5e9",
    achievements: [
      "Designed and executed 200+ manual test cases for web and mobile applications",
      "Identified and documented 40+ critical bugs using JIRA, reducing post-release defects by 30%",
      "Collaborated with developers in Agile/Scrum sprints for continuous quality improvement",
      "Created detailed test plans and test reports for stakeholder review",
      "Performed regression, smoke, and sanity testing across multiple environments"
    ],
    skills: ["Manual Testing", "JIRA", "Agile", "Regression Testing", "Bug Reporting"]
  },
  {
    id: 2,
    role: "Software Testing Trainee",
    company: "QualityFirst Institute",
    location: "Remote",
    period: "Jul 2024 – Dec 2024",
    type: "Training",
    color: "#10b981",
    achievements: [
      "Completed intensive QA training covering SDLC, STLC, and testing methodologies",
      "Built automated test scripts using Selenium WebDriver with Java",
      "Practiced API testing using Postman and REST Assured",
      "Worked on real-world projects simulating enterprise QA environments"
    ],
    skills: ["Selenium", "Java", "Postman", "API Testing", "SDLC/STLC"]
  }
];

// ── Skills ────────────────────────────────────
export const skillCategories = [
  {
    title: "Testing Skills",
    color: "#0ea5e9",
    icon: "faFlask",
    skills: [
      { name: "Manual Testing",    level: 92 },
      { name: "Test Case Design",  level: 88 },
      { name: "Bug Reporting",     level: 90 },
      { name: "Regression Testing",level: 85 },
      { name: "API Testing",       level: 80 }
    ]
  },
  {
    title: "Tools & Platforms",
    color: "#10b981",
    icon: "faScrewdriverWrench",
    skills: [
      { name: "JIRA",               level: 88 },
      { name: "Selenium WebDriver", level: 75 },
      { name: "Postman",            level: 82 },
      { name: "TestNG",             level: 70 },
      { name: "Git / GitHub",       level: 78 }
    ]
  },
  {
    title: "Programming",
    color: "#6366f1",
    icon: "faLaptopCode",
    skills: [
      { name: "Java",               level: 75 },
      { name: "Python",             level: 65 },
      { name: "SQL",                level: 72 },
      { name: "HTML / CSS",         level: 80 },
      { name: "JavaScript Basics",  level: 60 }
    ]
  },
  {
    title: "Methodologies",
    color: "#f59e0b",
    icon: "faClipboardList",
    skills: [
      { name: "Agile / Scrum",   level: 85 },
      { name: "SDLC / STLC",    level: 90 },
      { name: "Smoke Testing",   level: 88 },
      { name: "Sanity Testing",  level: 86 },
      { name: "UAT",             level: 78 }
    ]
  }
];

export const toolsList = [
  "Selenium", "JIRA", "Postman", "TestNG", "Git", "GitHub",
  "Eclipse IDE", "VS Code", "MySQL", "Excel", "Cypress", "BrowserStack"
];

// ── Education ─────────────────────────────────
export const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science & Engineering",
    institution: "Visvesvaraya Technological University",
    period: "2021 – 2025",
    grade: "CGPA: 7.8 / 10",
    icon: "faGraduationCap",
    color: "#0ea5e9",
    highlights: [
      "Software Engineering & Testing coursework",
      "Database Management Systems",
      "Object-Oriented Programming with Java",
      "Web Technologies & Application Development"
    ]
  },
  {
    degree: "Pre-University (12th Grade)",
    field: "PCMB – Physics, Chemistry, Mathematics, Biology",
    institution: "Karnataka State Board",
    period: "2019 – 2021",
    grade: "Score: 88%",
    icon: "faBookOpen",
    color: "#10b981",
    highlights: [
      "Strong foundation in Mathematics and Sciences",
      "Developed analytical and logical skills"
    ]
  }
];

// ── Projects ──────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "E-Commerce QA Framework",
    description: "Built a comprehensive manual testing framework for an e-commerce platform. Designed 150+ test cases covering functional, UI, and regression testing. Identified 35 critical bugs before production deployment.",
    tags: ["Manual Testing", "JIRA", "Test Management", "Regression"],
    category: "Testing",
    color: "#0ea5e9",
    icon: "faCartShopping",
    github: "#",
    demo: "#",
    status: "Completed"
  },
  {
    id: 2,
    title: "Selenium Automation Suite",
    description: "Developed an automated test suite using Selenium WebDriver and TestNG for a banking web application. Achieved 80% test coverage with data-driven testing and parallel execution.",
    tags: ["Selenium", "Java", "TestNG", "Automation"],
    category: "Automation",
    color: "#10b981",
    icon: "faRobot",
    github: "#",
    demo: "#",
    status: "Completed"
  },
  {
    id: 3,
    title: "API Testing with Postman",
    description: "Created a comprehensive API testing collection for a RESTful microservices backend. Includes environment variables, pre-request scripts, and automated assertions for 90+ endpoints.",
    tags: ["Postman", "REST API", "JSON", "Automation"],
    category: "API Testing",
    color: "#6366f1",
    icon: "faPlug",
    github: "#",
    demo: "#",
    status: "Completed"
  },
  {
    id: 4,
    title: "Mobile App Testing Report",
    description: "Performed end-to-end testing for an Android fitness tracking app. Covered functional, performance, and compatibility testing across 10+ device configurations.",
    tags: ["Mobile Testing", "Android", "BrowserStack", "Performance"],
    category: "Mobile",
    color: "#f59e0b",
    icon: "faMobileScreen",
    github: "#",
    demo: "#",
    status: "Completed"
  },
  {
    id: 5,
    title: "Bug Tracking Dashboard",
    description: "Designed a custom bug tracking dashboard using Excel and JIRA macros to visualize defect trends, sprint velocity, and testing metrics for team leads.",
    tags: ["JIRA", "Excel", "Reporting", "Analytics"],
    category: "Tools",
    color: "#ec4899",
    icon: "faChartBar",
    github: "#",
    demo: "#",
    status: "Completed"
  },
  {
    id: 6,
    title: "Performance Testing with JMeter",
    description: "Conducted load and stress testing for a healthcare portal using Apache JMeter. Identified bottlenecks at 500+ concurrent users, resulting in 40% performance improvement.",
    tags: ["JMeter", "Performance", "Load Testing", "Stress Testing"],
    category: "Performance",
    color: "#8b5cf6",
    icon: "faBolt",
    github: "#",
    demo: "#",
    status: "In Progress"
  }
];

// ── Certificates & Courses ────────────────────
export const certificates = [
  {
    title: "Software Testing Fundamentals",
    issuer: "ISTQB",
    date: "Nov 2024",
    icon: "faBullseye",
    color: "#0ea5e9",
    id: "ISTQB-FL-2024",
    desc: "Foundation Level certification covering core testing principles, techniques, and processes.",
    badge: "ISTQB Certified"
  },
  {
    title: "Selenium WebDriver with Java",
    issuer: "Udemy",
    date: "Sep 2024",
    icon: "faRobot",
    color: "#10b981",
    id: "UC-SE-001",
    desc: "Complete automation testing using Selenium WebDriver, TestNG, and Maven.",
    badge: "Automation"
  },
  {
    title: "API Testing with Postman",
    issuer: "Coursera",
    date: "Aug 2024",
    icon: "faPlug",
    color: "#6366f1",
    id: "CORS-API-2024",
    desc: "End-to-end API testing, documentation, and automation with Postman Collections.",
    badge: "API Testing"
  },
  {
    title: "Agile Testing & Scrum",
    issuer: "LinkedIn Learning",
    date: "Jul 2024",
    icon: "faPersonRunning",
    color: "#f59e0b",
    id: "LL-AGILE-2024",
    desc: "Agile QA methodologies, user story testing, and working effectively in Scrum teams.",
    badge: "Agile"
  },
  {
    title: "SQL for Testers",
    issuer: "Udemy",
    date: "Jun 2024",
    icon: "faDatabase",
    color: "#ec4899",
    id: "UC-SQL-2024",
    desc: "Database testing, SQL queries, data validation and backend testing techniques.",
    badge: "Database"
  },
  {
    title: "Performance Testing with JMeter",
    issuer: "Udemy",
    date: "May 2024",
    icon: "faBolt",
    color: "#8b5cf6",
    id: "UC-JM-2024",
    desc: "Load testing, stress testing, and performance analysis using Apache JMeter.",
    badge: "Performance"
  }
];

// ── Contact Info ──────────────────────────────
export const contactInfoList = [
  {
    iconKey: "mail",
    label: "Email",
    value: "yogeesh@gmail.com",
    href: "mailto:yogeesh@gmail.com",
    color: "#0ea5e9"
  },
  {
    iconKey: "phone",
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    color: "#10b981"
  },
  {
    iconKey: "location",
    label: "Location",
    value: "Bangalore, India",
    href: "#",
    color: "#6366f1"
  },
  {
    iconKey: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/yogeesh",
    href: "https://linkedin.com",
    color: "#0ea5e9"
  }
];
