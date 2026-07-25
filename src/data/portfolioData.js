

export const personalInfo = {
  name: 'Tanish Singh',
  firstName: 'Tanish',
  roles: [
    'Software Engineer',
    'Full Stack Developer',
    'React Developer',
    'Problem Solver',
  ],
  tagline:
    "Passionate about building scalable, user-centric web applications with modern technologies. I specialize in creating responsive frontends, robust backend systems, and efficient software solutions that deliver exceptional user experiences.",
  location: 'Ghaziabad, Uttar Pradesh, India',
  email: 'tanishsingh866@gmail.com',
  phone: '+91 9045262279',
  resumeUrl: '/resume.pdf',
  avatarUrl: '/assets/avatar-placeholder.png',
}

export const socialLinks = {
  github: 'https://github.com/Tanish866',
  linkedin: 'https://www.linkedin.com/in/tanish-singh-818a46323/',
  leetcode: 'https://leetcode.com/u/singh866/',
  email: 'mailto:tanishsingh866@gmail.com',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const aboutMe = {
  introduction:
    "I'm a Computer Science undergraduate with a passion for designing and developing modern web applications. I enjoy building scalable, user-focused solutions using technologies like React, Next.js, Node.js, Express, and MongoDB, while continuously strengthening my problem-solving skills through Data Structures and Algorithms.",

  journey:
    "My journey into software development began with programming and algorithmic problem solving, which sparked my interest in building real-world applications. Over time, I expanded my expertise from frontend development to backend engineering, allowing me to develop complete full-stack solutions from concept to deployment.",

  currentFocus:
    "Currently, I'm focused on mastering system design, backend architecture, cloud technologies, and DevOps practices while building production-ready applications that emphasize performance, scalability, maintainability, and clean code.",

  careerGoals:
    "My goal is to contribute to high-impact engineering teams where I can solve complex technical challenges, build products that create meaningful user value, and continuously grow as a software engineer.",

  stats: [
    { label: "Projects Completed", value: 10, suffix: "+" },
    { label: "DSA Problems Solved", value: 500, suffix: "+" },
    { label: "Technologies", value: 20, suffix: "+" },
    { label: "GitHub Repositories", value: 25, suffix: "+" },
  ],
};

export const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Responsive Web Design",
    ],
  },

  {
    title: "Backend & Databases",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "MongoDB",
      "MySQL",
      "Mongoose",
      "JWT Authentication",
      "OAuth",
      "WebSockets",
    ],
  },

  {
    title: "Programming & Computer Science",
    skills: [
      "Java",
      "JavaScript",
      "TypeScript",
      "Python",
      "C",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "System Design",
    ],
  },

  {
    title: "Tools, DevOps & Practices",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Linux",
      "Vercel",
      "Render",
      "Postman",
      "VS Code",
      "Performance Optimization",
    ],
  },
];

export const projects = [
  {
    id: "proj-01",

    name: "Shop Cart",

    category: "Frontend",

    tags: ["Featured", "Frontend"],

    image: "/assets/projects/shop-cart.png",

    description:
      "A modern e-commerce frontend built with React featuring authentication, product filtering, shopping cart management, and seamless REST API integration.",
    features: [
      "JWT-based user authentication",
      "Product search and filtering",
      "Real-time shopping cart",
      "Protected routes",
      "Responsive user interface",
      "REST API integration"
    ],

    techStack: [
      "React",
      "Vite",
      "React Router",
      "Context API",
      "Axios",
      "Bootstrap",
      "Reactstrap"
    ],

    githubUrl: "https://github.com/Tanish866/Ecommerce-React",

    liveUrl: "https://shop-cart-theta-gules.vercel.app",
  },
    {
    id: "proj-02",

    name: "BookShelf",

    category: "Frontend",

    tags: ["Featured", "Frontend"],

    image: "/assets/projects/bookshelf.png",

    description:
      "A modern book tracking application that enables users to discover books, organize personal bookshelves, and search efficiently with real-time suggestions.",

    features: [
      "JWT-based authentication",
      "Debounced & throttled search",
      "Personal reading shelves",
      "Redux Toolkit state management",
      "Responsive UI with Tailwind CSS",
      "REST API integration"
    ],

    techStack: [
      "React",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "DaisyUI",
      "Axios",
      "React Hot Toast",
      "Vite"
    ],

    githubUrl: "https://github.com/Tanish866/GoodRead_Frontend",

    liveUrl: "https://book-shelf-eosin-three.vercel.app",
  },
  {
    id: "proj-03",

    name: "WeatherApp",

    category: "Frontend",

    tags: ["Featured", "Frontend"],

    image: "/assets/projects/weather-app.png",

    description:
      "A modern weather forecasting application that provides real-time weather conditions, hourly and weekly forecasts, and location-based weather insights.",

    features: [
      "City-based weather search",
      "7-day weather forecast",
      "24-hour hourly forecast",
      "Geolocation support",
      "Temperature unit conversion",
      "Redux Toolkit state management"
    ],

    techStack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Axios",
      "WeatherAPI",
      "Vite"
    ],

    githubUrl: "https://github.com/Tanish866/Weather_App",

    liveUrl: "https://weather-app-three-kappa-12.vercel.app",
  },

];

export const achievements = [
  {
    id: "ach-01",
    title: "500+ LeetCode Problems Solved",
    organization: "LeetCode",
    date: "2025",
    description:
      "Strengthened problem-solving skills by solving 350+ coding challenges covering data structures and algorithms.",
    type: "Coding",
  },
  {
    id: "ach-02",
    title: "AWS Certified Cloud Practitioner",
    organization: "Amazon Web Services",
    date: "2025",
    description:
      "Earned the AWS Cloud Practitioner certification, demonstrating knowledge of cloud concepts, AWS services, security, and pricing.",
    type: "Certification",
  }

];

export const education = [
  {
    id: 'edu-01',
    institution: 'KIET Group of Institutions',
    degree: 'B.Tech in Computer Science & Information Technology',
    duration: '2024 — 2028',
    location: 'Ghaziabad, Uttar Pradesh, India',
    achievements: [
      'CGPA: 7.5 / 10',
    ],
  },
  {
    id: 'edu-02',
    institution: 'Kendriya Vidyalaya',
    degree: 'Senior Secondary (PCM)',
    duration: '2021 — 2023',
    location: 'Bareilly, Uttar Pradesh, India',
    achievements: [
      'Scored 85% in Class XII board examinations',
    ],
  },
]

export const codingProfiles = [
  {
    platform: "GitHub",
    username: "Tanish866",
    url: (socialLinks) => socialLinks.github,
  },

  {
    platform: 'LeetCode',
    username: 'tanishsingh',
    url: socialLinks => socialLinks.leetcode,
  },
  {
    platform: 'GeeksforGeeks',
    username: 'tanishsingh',
    url: () => 'https://geeksforgeeks.org/user/tanishsingh',
  },
  {
    platform: 'CodeChef',
    username: 'tanish_singh',
    url: () => 'https://www.codechef.com/users/tanish_866',
  },

]


export const contactInfo = {
  email: personalInfo.email,
  phone: personalInfo.phone,
  location: personalInfo.location,
}

export const emailjsConfig = {
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
}
