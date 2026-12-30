// Everything here is taken from the owner's resume; nothing is invented.
export const profile = {
  name: "Bommaganti Varshini",
  initials: "BV",
  title: "Final-year B.Tech Student · ECE",
  tagline: "Interested in software development, problem-solving, and learning new technologies.",
  summary:
    "Final-year B.Tech student with knowledge of Java, HTML, and CSS, along with a good understanding of object-oriented programming and SQL fundamentals. Interested in software development, problem-solving, and learning new technologies. Familiar with developing web applications and eager to apply technical skills while gaining practical industry experience.",
  email: "varshinibommaganti@gmail.com",
  phone: "9381229604",
  location: "Penumantra",
  linkedin: "https://linkedin.com/in/varshini-bommaganti",
  linkedinLabel: "linkedin.com/in/varshini-bommaganti",
  github: "https://github.com/varshinibommaganti-debug",
  githubLabel: "github.com/varshinibommaganti-debug",
};

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech) in ECE",
    institution: "Swarandhra College of Engineering and Technology",
    place: "Narsapuram",
    years: "2023 – Present",
  },
  {
    degree: "Board of Intermediate Education",
    institution: "Pragati Junior College",
    place: "Tanuku",
    years: "2021 – 2023",
  },
  {
    degree: "Board of Secondary Education",
    institution: "R.A.Z.P High School",
    place: "Penumantra",
    years: "2020 – 2021",
  },
];

export const skillGroups = [
  { key: "languages", label: "Programming Languages", items: ["Java", "Python (basics)"] },
  { key: "web", label: "Web Technologies", items: ["HTML", "CSS"] },
  { key: "database", label: "Database", items: ["SQL", "Relational Database Concepts"] },
  {
    key: "core",
    label: "Core Computer Science",
    items: ["Problem-Solving", "Object-Oriented Programming (OOP)", "Debugging", "Analytical Thinking"],
  },
  { key: "tools", label: "Tools", items: ["Git", "GitHub", "Postman"] },
  {
    key: "soft",
    label: "Soft Skills",
    items: ["Communication", "Teamwork", "Time Management", "Quick Learning", "Adaptability"],
  },
] as const;

export const projects = [
  {
    title: "MedSecure Insurance",
    year: "",
    stack: ["Java", "Spring Boot", "Spring Data JPA", "REST APIs", "Postman", "Git", "GitHub"],
    points: [
      "Developed a web application for insurance plan registration and profile management.",
      "Built REST APIs using Java, Spring Boot, and Spring Data JPA for admin management, user authentication, application registration, data collection, and eligibility determination.",
      "Tested APIs using Postman and managed version control with Git and GitHub.",
    ],
  },
  {
    title: "Vehicle Accident Alert System using GPS and GSM",
    year: "2024",
    stack: ["Arduino", "C", "GPS/GSM"],
    points: [
      "Engineered an IoT-based vehicle accident detection and alert system using NEO-6M GPS and SIM800L GSM modules with Arduino Uno.",
      "Programmed accident detection algorithms in C using ADXL335 accelerometer threshold data, triggering automatic SMS alerts with GPS coordinates.",
      "Achieved rapid emergency response capability with sub-10-second alert transmission times under varying network conditions.",
    ],
  },
];

export const certificates = [
  {
    title: "Java Programming – NPTEL",
    meta: "May 2025",
    text: "Completed a 3-month online course with a score of 60%, covering Java fundamentals, OOP, and exception handling.",
  },
  {
    title: "Certified Implementation Specialist – Data Foundations (CMDB and CSDM)",
    meta: "September 2026",
    text: "Successfully completed the certification requirements.",
  },
  {
    title: "NPTEL – Cloud Computing",
    meta: "Indian Institute of Technology (IIT), SWAYAM Platform · 2025",
    text: "Completed comprehensive coursework covering cloud architecture, virtualization, distributed computing, Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and cloud security.",
  },
  {
    title: "PCB Design Workshop",
    meta: "Hands-on Training in PCB Layout and Fabrication · 2025",
    text: "Gained practical experience in schematic capture, PCB layout design, component footprint creation, Design Rule Check (DRC), and Gerber file generation.",
  },
];
