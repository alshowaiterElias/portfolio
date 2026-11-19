const en = {
  dir: 'ltr' as 'ltr' | 'rtl',
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    resume: 'Resume',
    language: 'العربية',
  },
  hero: {
    greeting: "Hello, I'm",
    name: 'Elias Al-Showaiter',
    roles: ['Full Stack Developer', 'Mobile Engineer', 'Problem Solver'],
    description:
      'I craft elegant digital experiences with modern technologies. Passionate about building products that make a real impact.',
    viewProjects: 'View Projects',
    contactMe: 'Contact Me',
    downloadResume: 'Download CV',
    scrollDown: 'Scroll to explore',
  },
  about: {
    label: 'About Me',
    title: 'Turning Ideas Into',
    titleHighlight: 'Digital Reality',
    description:
      "I'm a passionate software developer with expertise in building modern web and mobile applications. With a strong foundation in full-stack development, I specialize in creating performant, scalable, and user-centric solutions that solve real-world problems.",
    description2:
      'From concept to deployment, I bring technical depth and creative thinking to every project. I thrive in fast-paced environments and love tackling complex challenges with clean, maintainable code.',
    stats: {
      experience: 'Years Experience',
      projects: 'Projects Completed',
      technologies: 'Technologies',
      students: 'Students',
    },
  },
  projects: {
    label: 'Featured Work',
    title: 'Projects That',
    titleHighlight: 'Make an Impact',
    liveDemo: 'Live Demo',
    sourceCode: 'Source Code',
    viewAll: 'View All Projects',
    underDevelopment: 'Under Development',
  },
  skills: {
    label: 'Tech Stack',
    title: 'Skills &',
    titleHighlight: 'Technologies',
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      mobile: 'Mobile',
      database: 'Databases',
      cloud: 'Cloud & DevOps',
      tools: 'AI & Tools',
    },
  },
  experience: {
    label: 'My Journey',
    title: 'Experience &',
    titleHighlight: 'Milestones',
    present: 'Present',
    engineeringTitle: 'Engineering & Milestones',
    teachingTitle: 'Teaching Career',
  },
  contact: {
    label: "Let's Connect",
    title: 'Get In',
    titleHighlight: 'Touch',
    description:
      "Have a project in mind or want to collaborate? I'd love to hear from you. Let's build something extraordinary together.",
    form: {
      name: 'Your Name',
      email: 'Your Email',
      message: 'Your Message',
      send: 'Send Message',
      sending: 'Sending...',
      success: 'Message sent successfully!',
      error: 'Something went wrong. Please try again.',
    },
    info: {
      email: 'Email',
      location: 'Location',
      availability: 'Availability',
      availabilityValue: 'Open to opportunities',
    },
  },
  footer: {
    rights: 'All rights reserved.',
    builtWith: 'Built with',
    and: '&',
  },
};

export default en;
export type Dictionary = typeof en;
