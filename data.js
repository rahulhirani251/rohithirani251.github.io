const portfolioData = {
  name: "Rohit Hirani",
  title: "Full Stack Developer",
  tagline: "Building real things that actually work — from Java desktop apps to client websites.",

  about: `Fourth-year Software Engineering student at SZABIST Hyderabad. Most of what I know came from building actual projects — a Java e-commerce app, a Python music player, and real client websites.

I pick things up quickly and I'm looking for an internship where I can do real work and learn from people better than me. I thrive at the intersection of design and engineering — obsessing over both user experience and clean code.`,

  skills: [
    { name: "C++", icon: "⚙️" },
    { name: "Java", icon: "☕" },
    { name: "Python", icon: "🐍" },
    { name: "JavaScript", icon: "⚡" },
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "React Native", icon: "⚛️" },
    { name: "WordPress", icon: "🔷" },
    { name: "MySQL", icon: "🗄️" },
    { name: "Git & GitHub", icon: "🐙" },
    { name: "Arduino", icon: "🔌" },
    { name: "REST APIs", icon: "🔗" }
  ],

  projects: [
    {
      title: "ShopEase",
      description: "Desktop e-commerce app with product listings, cart, checkout, and order tracking. Designed the MySQL schema and wrote all queries for products, users, and orders. Kept logic separate from UI — easier to add features without breaking things.",
      tech: ["Java", "MySQL"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
      live: "#",
      github: "#"
    },
    {
      title: "PyMelody — Music Player",
      description: "Music player with play/pause, skip, volume control, and a full playlist — all built in Python. Used Tkinter for the UI and Pygame for audio. Took a bit to get the two libraries talking properly.",
      tech: ["Python", "Tkinter", "Pygame"],
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&q=80",
      live: "#",
      github: "#"
    },
    {
      title: "Client Websites",
      description: "Built websites for actual clients — theme customization, CSS, plugins, going live. Had to manage client expectations while keeping the sites clean and functional.",
      tech: ["WordPress", "CSS", "PHP"],
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80",
      live: "#",
      github: "#"
    }
  ],

  education: [
    {
      degree: "B.S. Software Engineering",
      institution: "SZABIST — Hyderabad Campus",
      year: "2023 — 2027",
      status: "4th Year",
      subjects: ["Data Structures", "OOP", "Web Engineering", "Databases", "Discrete Math"]
    },
    
  ],

  certifications: [
    {
      name: "Home Automation with Arduino & Bluetooth",
      issuer: "IEEE SZABIST Hyderabad Student Branch",
      year: "2023",
      description: "Built a working home automation demo with Arduino and Bluetooth during the workshop."
    }
  ],

  languages: ["English", "Urdu", "Sindhi"],

  // CV PDF file name — place your CV PDF in the same folder as index.html
  cvFileName: "Rohit_Hirani.pdf",

  contact: {
    email: "rahulhirani251@gmail.com",
    phone: "+92 333 139 9521",
    whatsapp: "923331399521",
    whatsappMessage: "Hi Rohit! I visited your portfolio and I'd love to connect with you regarding a project opportunity.",
    github: "https://github.com/manikrahuja4",
    linkedin: "https://linkedin.com/in/rohithirani",
    city: "Hyderabad, Pakistan"
  }
};
