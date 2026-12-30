/* EDIT THIS FILE to update your portfolio. Leave a value as "" if you don't have it yet. */
const SITE = {
  // true: show dimmed buttons and "add this" cards so you can see what is missing.
  // false: hide everything you haven't filled in. Set to false before you publish.
  showPlaceholders: true,

  name: "Somanath Sara",
  email: "somanathsaras@gmail.com",
  github: "https://github.com/somanathsara",
  linkedin: "https://www.linkedin.com/in/somanath-sara-77b317423/",
  resume: "assets/certificates/Resume.pdf",         // "assets/resume.pdf"

  welcomeText: "Hey there! Welcome to my portfolio. Explore my projects, skills, and journey!",
  welcomeAudio: "",   // optional recording, e.g. "assets/welcome.mp3". Empty = browser voice.

  web3formsKey: "d871ae3f-961e-4818-a306-5723c1a744b7",   // free key from https://web3forms.com (makes the contact form send)

  projects: [
    {
      title: "Mini Linux Shell",
      description: "Developed a mini Linux shell that provides a command-line interface for executing basic shell commands and understanding fundamental operating system concepts.",
      tech: ["Python", "Linux", "OS"],       // e.g. ["C", "Linux"]
      scene: "shell", repo: "https://github.com/somanathsara/MINI-LINUX-SHELL", demo: ""
    },
    {
      title: "Calculator",
      description: "Developed a calculator application that performs basic arithmetic operations through a simple and user-friendly interface.",
      tech: ["Python", "Logic"],
      scene: "calculator", repo: "https://github.com/somanathsara/Calculator.git", demo: ""
    },
    {
      title: "AI-Powered Phishing Link Detector",
      description: "Developed an AI-powered phishing URL detection application that analyzes website links and identifies potentially suspicious or malicious URLs to improve online security.",
      tech: ["HTML", "CSS", "Javascript", "React", "Talwind CSS", "Python", "AI/ML",],
      scene: "phishing", repo: "https://github.com/somanathsara/AI-PHISHING-URL-DETECTOR", demo: ""
    },
    {
      title: "AI-Powered Web Scraping",
      description: "Developed an AI-powered Web Scraper that extract, collect, and process data from web sources with the help of python automation & structural analysis with data handling.",
      tech: ["Python", "BeautifulSoup", "Requests", "Web Scraping", "Data Processing"],
      scene: "scraper", repo: "https://github.com/somanathsara/WEB-SCRAPING.git", demo: ""
    }
  ],

  // Hackathons, competitions, innovation activities, other achievements.
  achievements: [
    // { type: "Hackathon", title: "Event name", date: "Mar 2026", description: "What you built and your role." }
    {
      type: "Competition", title: "Coding In Chirstmas",
      date: "25 Dec 2026",
      description: "Participated in a two-stage coding competition featuring a technical quiz and an online project-building challenge, demonstrating programming skills, logical thinking, and rapid development abilities. "
    },
    {
      type: "Hackathon", title: "Nasa Space  Challenge",
      date: "15 Nov 2026",
      description: "Participated in the global NASA Space Apps Challenge, collaborating on innovative solutions inspired by space exploration and real-world challenges. Contributed to LunaScope, a project featuring interactive 2D/3D visualizations. "
    },
    {
      type: "Hackathon", title: "RAGNAROK of TantraFiesta'26",
      date: "10 Nov 2026",
      description: "Participated in RAGNAROK, an agentic AI hackathon organized as part of TantraFiesta at IIIT Nagpur, exploring intelligent systems, autonomous agents, problem-solving, and innovative technology development."
    },
    {
      type: "Hackathon", title: "IIT Dhanbad of Concetto'26",
      date: "25 Oct 2026",
      description: "Participated in CONCETTO, IIT (ISM) Dhanbad's annual techno-management fest, engaging with a platform that brings together technical innovation, coding, engineering challenges, and creative problem-solving. "
    },
    {
      type: "Hackathon", title: "Adoraxe Web Scraping",
      date: "01 Oct 2026",
      description: "Secured 4th position in a Python Web Scraper Challenge, testing practical skills in web analysis, HTML parsing, automated data extraction, data processing, and Python-based problem-solving."
    }
  ],

  certificates: [
    // { title: "Certificate title", event: "Hackathon name", date: "Mar 2026",
    //   file: "assets/certificates/my-certificate.pdf",
    //   preview: "" }   // optional image for the card; needed only for a picture preview of a PDF
    {
      title: "GALACTIC PROBLEM SOLVER", event: "Hackathon", date: "15 Nov 2026",
      file: "assets/certificates/NASA_Space_Certificate.pdf",
      preview: "assets/certificates/Nasa_Space_challenge.jpeg"
    },
    {
      title: "CODING IN CHRISTMAS", event: "Competition", date: "25 Dec 2026",
      file: "assets/certificates/coding_in_christmas.pdf",
      preview: "assets/certificates/coding_in_christmas.jpg"
    },
    {
      title: "ADORAXE WEB SCRAPING",
      event: "Hackathon", date: "01 Oct 2026",
      file: "assets/certificates/python web scraping certificate.pdf",
      preview: "assets/certificates/python web scraping.jpg"
    },
    {
      title: "RAGNAROK of TantraFiesta'26",
      event: "Hackathon", date: "10 Nov 2026",
      file: "assets/certificates/Rangnarok certificate.pdf",
      preview: "assets/certificates/Ragnarok certificate.jpg"
    },
    {
      title: "IIT Dhanbad of Concetto'26",
      event: "Hackathon", date: "25 Oct 2026",
      file: "assets/certificates/IIT dhanbad certificate.pdf",
      preview: "assets/certificates/IIT dhanbad.jpg"
    }
  ],

  education: [
    { college: "Nalanda Institute of Technology", degree: "B.tech", department: "CSE", duration: "4 Year" }
  ]
};
