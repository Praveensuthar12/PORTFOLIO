import { Code, Database, Server, Wrench } from "lucide-react";

export const personalInfo = {
  name: "Praveen Suthar",
  title: "Full Stack Developer",
  subtitle: "MERN Stack Developer",
  email: "praveensuthar2606@gmail.com",
  phone: "+91 70148 74077",
  location: "Ahmedabad, Gujarat, India",
  github: "https://github.com/Praveensuthar12",
  linkedin: "https://www.linkedin.com/in/praveensuthar26/",
  resumeUrl: "/praveen_resume.pdf",
};

export const aboutData = {
  summary:
    "I am a passionate Full Stack Developer specializing in the MERN stack, currently pursuing my B.Tech in Computer Science & Engineering at Silver Oak University. I love building clean, efficient, and user-friendly web applications from the ground up.",
  background:
    "With hands-on experience through internships and training programs at Apna College, Felix-Its System, and Prodigy InfoTech, I have developed strong proficiency in front-end and back-end technologies. I enjoy solving real-world problems through code and continuously expanding my skill set.",
  objective:
    "My goal is to contribute to innovative development teams where I can leverage my full-stack skills, collaborate on impactful projects, and grow as a software engineer while delivering high-quality solutions.",
};

export const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 75 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "REST API", level: 88 },
      { name: "JWT", level: 80 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 78 },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "Postman", level: 85 },
      { name: "Vercel", level: 80 },
      { name: "Netlify", level: 78 },
    ],
  },

  {
    title: "MERN Stack",
    icon: Code,
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "Node.js", level: 85 },
      { name: "React.js", level: 90 },
      { name: "Express.js", level: 85 },
    ],
  },
];

export const educationData = [
  {
    degree: "Bachelor of Technology",
    branch: "Computer Science & Engineering",
    institution: "Silver Oak University",
    location: "Ahmedabad, Gujarat",
    duration: "2022 – 2026",
    cgpa: "8.49",
    description:
      "Pursuing B.Tech with a focus on software development, data structures, algorithms, and web technologies. Actively involved in coding competitions and hackathons.",
  },

  {
    degree: "RBSE (Class XII) – PCM",
    branch: "Physics, Chemistry & Mathematics (PCM)",
    institution: "Govt. Senior Secondary School, Kalandri (Sirohi)",
    location: "Rajasthan, India",
    duration: "June 2021 – June 2022",
    cgpa: "6.54%",
    description:
      "Completed Class 12 education under the RBSE Board with Physics, Chemistry, and Mathematics as core subjects. Developed strong analytical thinking and problem-solving skills while building a solid academic foundation that sparked an interest in technology.",
  },
];

export const experienceData = [
  {
    role: "MERN Stack Trainee",
    company: "Apna College",
    duration: "07 Nov. 2023 - 07 May. 2024",
    type: "Training",
    description:
      "Completed an intensive MERN stack training program covering MongoDB, Express.js, React.js, and Node.js. Built multiple full-stack projects including authentication systems, REST APIs, and dynamic front-end interfaces.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
  },
  {
    role: "MERN Stack Trainee",
    company: "Felix-Its System",
    duration: "02 Feb. 2025 - 01 Oct. 2025",
    type: "Training",
    description:
      "Undertook hands-on training focused on end-to-end web application development using the MERN stack. Gained practical experience in database design, API development, and deploying applications.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Git",
      "Postman",
    ],
  },
  {
    role: "Frontend Intern",
    company: "Prodigy InfoTech",
    duration: "15 Dec 2024 - 15 Jan 2025",
    type: "Internship",
    description:
      "Worked as a Frontend Intern developing responsive and interactive user interfaces. Collaborated with the development team to implement pixel-perfect designs and improve user experience.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
      "Git",
    ],
  },
];

export const projectsData = [
  {
    name: "GreenCart",
    tagline: "MERN Stack Grocery E-Commerce Platform",
    description:
      "A full-featured e-commerce platform for grocery shopping built with the MERN stack. Features include user authentication, product catalog with search and filtering, shopping cart, order management, and a secure checkout process with payment integration.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "Stripe",
    ],
    features: [
      "User authentication with JWT",
      "Product search and category filtering",
      "Shopping cart with persistent storage",
      "Order tracking and history",
      "Admin dashboard for inventory management",
    ],
    github: "https://github.com/Praveensuthar12/GreenKart",
    live: "https://client-flame-omega-83.vercel.app/",
  },
  {
    name: "Doctor Consultation Platform",
    tagline: "Telemedicine Web Application",
    description:
      "A telemedicine platform connecting patients with doctors for online consultations. Supports real-time video consultations, appointment scheduling, prescription management, and secure messaging between patients and healthcare providers.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "WebRTC",
    ],
    features: [
      "Real-time video consultation",
      "Appointment booking system",
      "Digital prescription generation",
      "Patient medical history tracking",
      "Secure messaging system",
    ],
    github: "https://github.com/Praveensuthar12/Doctor-Consultation-Platform",
    live: "https://doctor-consultation-platform-fawn.vercel.app/",
  },
  {
    name: "Job Portal",
    tagline: "Full Stack Job Application System",
    description:
      "A comprehensive job portal application enabling employers to post jobs and manage applications, while job seekers can search, filter, and apply for positions. Features resume upload, application tracking, and an intuitive dashboard for both roles.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
    ],
    features: [
      "Role-based authentication (Employer/Job Seeker)",
      "Job posting and advanced search",
      "Resume upload and management",
      "Application tracking dashboard",
      "Email notifications for application updates",
    ],
    github: "https://github.com/Praveensuthar12/Job_Portal",
    live: "https://job-portal-mjlv.onrender.com/",
  },
  {
    name: "Zoom Clone",
    tagline: "Real-Time Video Conferencing App",
    description:
      "A video conferencing application inspired by Zoom, enabling users to create and join meetings with real-time video and audio communication. Built with WebRTC for peer-to-peer connections and Socket.io for signaling.",
    technologies: ["React.js", "Node.js", "Socket.io", "WebRTC", "Express.js"],
    features: [
      "Create and join video meetings",
      "Screen sharing functionality",
      "Real-time chat during meetings",
      "Mute/unmute audio and video",
      "Meeting room with unique links",
    ],
    github: "https://github.com/Praveensuthar12/zoom-clone",
    live: "#",
  },
  {
    name: "Employee Management System",
    tagline: "CRUD Employee Administration App",
    description:
      "A full-stack employee management system allowing administrators to manage employee records with complete CRUD operations. Features include role-based access, attendance tracking, department management, and comprehensive reporting.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      "Full CRUD operations for employee records",
      "Role-based access control",
      "Department and designation management",
      "Attendance tracking",
      "Exportable reports and analytics",
    ],
    github: "https://github.com/Praveensuthar12/EMS",
    live: "#",
  },
];

export const certificatesData = [
  {
    title: "Full Stack Development",
    issuer: "Apna College",
    description:
      "Comprehensive certification covering MongoDB, Express.js, React.js, and Node.js development including project-based learning and real-world applications.",
    file: "/apna college.pdf",
  },
  {
    title: "MERN Stack Development",
    issuer: "Felix-Its System",
    description:
      "Certified in full-stack web development using the MERN stack with focus on building production-ready applications and RESTful APIs.",
    file: "/felix-tis-sys.pdf",
  },
  {
    title: "C Language Programming",
    issuer: "Spyderwave Technology",
    description:
      "Certified in C programming fundamentals including data types, control structures, functions, pointers, memory management, and file handling.",
    file: "/c-language.pdf",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];
