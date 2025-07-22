// Portfolio Configuration File
// Update this file with your personal information

export const portfolioConfig = {
  // Personal Information
  personal: {
    name: "Alex Johnson",
    title: "Full Stack Developer",
    subtitle: "Building digital experiences that matter",
    description:
      "I'm a passionate full-stack developer with 5+ years of experience creating web applications that solve real-world problems. I specialize in React, Node.js, and modern web technologies.",
    location: "San Francisco, CA",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    avatar: "/placeholder.svg?height=400&width=400&text=Profile+Photo",
  },

  // Social Links
  social: {
    github: "https://github.com/alexjohnson",
    linkedin: "https://linkedin.com/in/alexjohnson",
    twitter: "https://twitter.com/alexjohnson",
    portfolio: "https://alexjohnson.dev",
    resume: "/resume.pdf",
  },

  // Navigation
  navigation: [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ],

  // Skills & Technologies
  skills: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "HTML5", "CSS3", "JavaScript"],
    backend: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB", "Redis", "GraphQL"],
    tools: ["Git", "Docker", "AWS", "Vercel", "Figma", "VS Code", "Postman", "Jest"],
  },

  // Projects
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include user authentication, product management, and order processing.",
      image: "/placeholder.svg?height=300&width=500&text=E-Commerce+Platform",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      liveUrl: "https://ecommerce-demo.vercel.app",
      githubUrl: "https://github.com/alexjohnson/ecommerce-platform",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "/placeholder.svg?height=300&width=500&text=Task+Management+App",
      technologies: ["Next.js", "TypeScript", "Prisma", "Socket.io", "PostgreSQL"],
      liveUrl: "https://taskmanager-demo.vercel.app",
      githubUrl: "https://github.com/alexjohnson/task-manager",
      featured: true,
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description:
        "A responsive weather dashboard with location-based forecasts, interactive charts, and weather alerts using OpenWeather API.",
      image: "/placeholder.svg?height=300&width=500&text=Weather+Dashboard",
      technologies: ["Vue.js", "Chart.js", "OpenWeather API", "CSS3"],
      liveUrl: "https://weather-dashboard-demo.vercel.app",
      githubUrl: "https://github.com/alexjohnson/weather-dashboard",
      featured: false,
    },
  ],

  // About Section
  about: {
    title: "About Me",
    content: [
      "I'm a passionate full-stack developer with over 5 years of experience building web applications that make a difference. My journey started with a Computer Science degree, but my real education came from countless hours of coding, learning, and solving complex problems.",
      "I specialize in modern JavaScript frameworks like React and Next.js, and I'm equally comfortable working with backend technologies like Node.js and Python. I believe in writing clean, maintainable code and creating user experiences that are both beautiful and functional.",
      "When I'm not coding, you can find me contributing to open-source projects, mentoring junior developers, or exploring the latest web technologies. I'm always excited to take on new challenges and collaborate with talented teams.",
    ],
    stats: [
      { label: "Years Experience", value: "5+" },
      { label: "Projects Completed", value: "50+" },
      { label: "Happy Clients", value: "25+" },
      { label: "Code Commits", value: "2000+" },
    ],
  },

  // Contact Information
  contact: {
    title: "Let's Work Together",
    subtitle: "Have a project in mind? Let's discuss how we can bring your ideas to life.",
    availability: "Available for freelance work",
    responseTime: "Usually responds within 24 hours",
  },

  // Theme Colors (Tailwind CSS classes)
  theme: {
    primary: "blue",
    secondary: "gray",
    accent: "purple",
  },
}
