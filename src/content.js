export const profile = {
  name: "Bhavik Jain",
  title: "Software Engineer",
  tagline: "Backend · Integrations · Full-Stack",
  pitch: "I build reliable backend systems and integrations, and ship full-stack products that solve real problems.",
  location: "Indore, Madhya Pradesh, India",
  email: "jbhavik015@gmail.com",
  resumeUrl:
    "https://drive.google.com/uc?export=download&id=1YpFB6zTKWyYBWZrZwiAGOUuoRe__uS0F",
  resumeViewUrl:
    "https://drive.google.com/file/d/1YpFB6zTKWyYBWZrZwiAGOUuoRe__uS0F/view?usp=sharing",
  photo: "/profile.png"
}

export const socials = [
  { name: "GitHub", url: "https://github.com/sudobhavik" },
  { name: "LinkedIn", url: "https://linkedin.com/in/sudobhavik" },
  { name: "Email", url: "mailto:jbhavik015@gmail.com" }
]

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" }
]

export const stats = [
  {
    value: 6,
    prefix: "Top ",
    suffix: "",
    label: "Finalist, Smart India Hackathon 2024",
    note: "among 500+ teams"
  },
  {
    value: 150,
    prefix: "",
    suffix: "+",
    label: "DSA problems solved",
    note: "LeetCode and Codeforces"
  },
  {
    value: 100,
    prefix: "",
    suffix: "+",
    label: "Juniors mentored",
    note: "5+ workshops"
  },
  {
    value: 200,
    prefix: "",
    suffix: "+",
    label: "Students coordinated",
    note: "campus placements"
  }
]

export const about = {
  paragraphs: [
    "I'm a Software Engineer who enjoys building the parts of a product that have to work every time: APIs, integrations, authentication and backend workflows.",
    "I've built third-party integrations at Walkover's viaSocket platform, reached the Smart India Hackathon 2024 Grand Finale, and I teach and mentor other developers along the way."
  ],
  focus: [
    {
      title: "Backend & Integrations",
      text: "REST, GraphQL, OAuth 2.0, pagination and rate-limited APIs.",
      icon: "server"
    },
    {
      title: "Full-Stack Web",
      text: "React frontends with Go, Flask and FastAPI backends.",
      icon: "code"
    },
    {
      title: "DevOps",
      text: "Docker, AWS, Linux, Git and GitHub.",
      icon: "container"
    },
    {
      title: "Teaching & Mentoring",
      text: "Workshops and classes on web development and UI/UX.",
      icon: "users"
    }
  ]
}

export const experience = [
  {
    role: "Integration Software Engineer Intern",
    company: "Walkover Web Solutions",
    product: "viaSocket Automation Platform",
    location: "Indore, India",
    type: "Internship",
    start: "Jan 2026",
    end: "Mar 2026",
    current: false,
    points: [
      "Developed integrations between viaSocket and external platforms across CRM, project management and productivity tools using REST APIs and GraphQL.",
      "Handled large-scale APIs involving complex payloads, nested fields, pagination and rate-limited endpoints.",
      "Implemented OAuth 2.0 authentication for third-party integrations, debugged external API issues and improved integration reliability.",
      "Built backend automation workflows by connecting multiple third-party SaaS applications through viaSocket."
    ],
    tags: ["REST", "GraphQL", "OAuth 2.0", "Automation"]
  },
  {
    role: "Web Developer & UI/UX Faculty (Part-Time)",
    company: "Arena Animation",
    product: "CrayonInfotech Pvt. Ltd.",
    location: "Indore, India",
    type: "Part-time",
    start: "Oct 2025",
    end: "Dec 2025",
    current: false,
    points: [
      "Delivered hands-on training in **React, JavaScript, and UI/UX design** to **30+ students** through technical sessions.",
      "Taught web development (HTML, CSS, JavaScript, React) and UI/UX, guiding students through practical, project-based learning.",
      "Improved internal training modules and contributed to enhancements in the company's **study curriculum**.",
      "Mentored students on **project development, Git workflows, and modern frontend practices**."
    ],
    tags: ["React", "JavaScript", "HTML", "CSS", "UI/UX", "Git", "Mentoring"]
  }
]

/* HOW TO ADD A PROJECT: copy this object to the end of `projects`. Nothing else needs to change.
{
  title: "Project name",
  subtitle: "One line: what it is",
  period: "Mon YYYY – Mon YYYY",
  featured: false,        // true = full-width card shown first
  badge: "",              // optional, e.g. an award or hackathon result
  icon: "terminal",       // any icon name from src/icons.js
  description: "One or two sentences.",
  points: ["2 to 4 bullets, **bold** supported"],
  stack: ["React", "Go"],
  github: "TODO", live: "TODO", image: "TODO"   // image example: "/projects/name.png" (file in public/projects/)
}
*/
export const projects = [
  {
    title: "GUPTCHARA",
    subtitle: "Privacy-first local multimodal AI companion",
    tagline: "Observe Locally → Protect Locally → Reason Intelligently → Execute Safely",
    period: "TODO",
    featured: true,
    badge: "",
    icon: "terminal",
    description:
      "A privacy-first local multimodal AI assistant by Team Dark Matrix (Malaysia), running entirely on-device for visual understanding, voice, and task execution.",
    points: [
      "Combines lightweight vision-language and speech-to-text models to perceive surroundings and understand spoken input on-device.",
      "Builds local perception, risk assessment, local reasoning, and action execution into a single ecosystem.",
      "Runs fully offline and local-first, keeping users' visual and audio data on their own device."
    ],
    stack: ["Python", "Flask", "PyTorch", "OpenCV", "Whisper", "Firebase", "ONNX"],
    github: "TODO",
    live: "https://guptchara-demo.malaysiawest.cloudapp.azure.com/",
    image: "TODO"
  },
  {
    title: "TechSarthi",
    icon: "users",
    subtitle: "Assistive system for deaf-blind navigation",
    period: "Aug 2024 – Nov 2024",
    featured: true,
    badge: "Smart India Hackathon 2024 · Top 6 Finalist",
    description:
      "A real-time assistive platform for deaf-blind users, with Braille-to-text communication and a GPS tracking dashboard for caretakers.",
    points: [
      "Built a real-time Braille-to-text communication module.",
      "Integrated Firebase Realtime Database for live GPS tracking and user-caretaker communication.",
      "Implemented OSRM-based route generation for optimized navigation and assistance.",
      "Selected as a Top 6 finalist among 500+ teams (8.9L+ participants)."
    ],
    stack: ["React", "JavaScript", "Flask", "Firebase"],
    github: "TODO",
    live: "TODO",
    image: "TODO"
  },
  {
    title: "Knowledge Time @ IIPS",
    icon: "terminal",
    subtitle: "Centralized timetable management system",
    period: "Apr 2025 – Jun 2025",
    featured: false,
    badge: "",
    description:
      "A role-based timetable platform with automated scheduling-conflict detection for faculty, courses and batches.",
    points: [
      "Built role-based access with automated scheduling-conflict detection.",
      "Developed backend services in Go with Supabase to manage faculty, courses, batches and timetable data.",
      "Added dynamic filtering of schedules by subject, semester and faculty.",
      "Integrated JWT authentication and containerized backend services with Docker."
    ],
    stack: ["React", "Go", "Supabase", "Docker"],
    github: "TODO",
    live: "TODO",
    image: "TODO"
  }
]

export const skills = [
  { group: "Languages", icon: "terminal", items: ["Go", "Python", "Java", "C++", "JavaScript"] },
  { group: "Frontend", icon: "code", items: ["ReactJS", "ThreeJS", "Component Libraries"] },
  { group: "Backend", icon: "server", items: ["FastAPI", "Gin-Gorm", "REST API"] },
  {
    group: "DevOps",
    icon: "container",
    items: ["Git", "GitHub", "Docker", "AWS", "Linux"]
  },
  {
    group: "Databases",
    icon: "database",
    items: ["PostgreSQL", "MySQL", "Firebase Realtime", "Supabase"]
  }
]

/* HOW TO ADD: copy an object, set highlight:false, pick an icon from src/icons.js. metric is optional. */
export const achievements = [
  {
    title: "Smart India Hackathon 2024 Grand Finalist",
    text: "Selected among the top 6 teams from all over India.",
    highlight: true,
    icon: "trophy",
    metric: { value: "Top 6", label: "of 500+ teams" }
  },
  {
    title: "Centralized Placement Cell Coordinator",
    text: "Streamlining campus recruitment for 200+ students and multiple MNCs.",
    highlight: false,
    icon: "briefcase",
    metric: { value: "200+", label: "students" }
  },
  {
    title: "Technical Mentor",
    text: "Conducted 5+ workshops on Git, web development and API design for 50+ juniors.",
    highlight: false,
    icon: "users",
    metric: { value: "50+", label: "juniors mentored and taught" }
  },
  {
    title: "Art Team Lead, TEDxIIPS",
    text: "Managed brand visuals and stage design, and helped run the whole event with the team.",
    highlight: false,
    icon: "palette"
  }
]

/* HOW IT WORKS: web3formsKey is an access key from web3forms.com.
   While it is "TODO" the form opens the visitor's email app via a
   mailto: link instead. responseNote is a soft claim, rendered as
   a small muted mono line. */
export const contact = {
  heading:
    "Have a project in mind, a role to discuss, or just want to say hi? I'd love to hear from you.",
  web3formsKey: "TODO",
  responseNote: "I usually reply within a day or two."
}
