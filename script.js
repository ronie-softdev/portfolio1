const data = {
  name: "Ronie L. Cabanlit",
  title: "/ BSIT STUDENT /JUNIOR WEB DEVELOPER / ASPIRING DATA ENGINEER",
  contact: {
    phone: "09672740967",
    email: "johnraven010414@gmail.com",
    address: "Manuel Guianga Tugbok, Tugbok, Davao City",
    facebook: "Ronie Lumansoc Cabanlit"
  },
  profile:
    "Proven track record of leading teams to achieve operational excellence. Skilled in problem-solving, decision-making, and optimizing team performance while fostering a positive work environment. Committed to maintaining high standards and achieving company goals through effective leadership.",
  skills: [
    "Project Management",
    "Public Relations",
    "Teamwork",
    "Time Management",
    "Leadership",
    "Effective Communication",
    "Critical Thinking"
  ],
  languages: [
    { name: "Bisaya", level: 100 },
    { name: "Tagalog", level: 95 },
    { name: "English", level: 90 },
    { name: "Chinese Mandarin", level: 30 }
  ],
  experience: [
    {
      company: "Chipbond Technology (Taiwan)",
      role: "TECHNICAL ASSISTANT / SET-UP TEAM",
      period: "2014 – 2023",
      color: "#00c9a7",
      duties: [
        "Coordinate and oversee technical projects within scope, time, and budget constraints.",
        "Liaise with departments and external contractors for successful project execution.",
        "Assist in planning, resource allocation, and project execution from concept to delivery.",
        "Align technical efforts with organizational goals across teams and management.",
        "Communicate effectively with upper management on progress and challenges.",
        "Foster a collaborative environment for knowledge sharing and innovation."
      ]
    },
    {
      company: "MSM Cebu Inc.",
      role: "Jig Controller",
      period: "2009 – 2014",
      color: "#ff6b6b",
      duties: [
        "Team Leadership: Supervise operators, technicians, and maintenance personnel.",
        "Process Optimization: Monitor jig systems to improve efficiency, precision, and safety.",
        "Maintenance & Troubleshooting: Ensure regular maintenance and resolve issues quickly.",
        "Programming & Calibration: Oversee calibration to meet production tolerances.",
        "Safety & Compliance: Enforce safety regulations and train staff in safe practices.",
        "Quality Control: Collaborate to ensure accurate, consistent production results.",
        "Reporting & Documentation: Maintain performance records and production metrics.",
        "Training & Development: Train staff on jig operation, setup, and maintenance."
      ]
    }
  ],
  education: [
    {
      school: "Interface Computer College",
      degree: "BS Information Technology",
      period: "2023 – 2026",
      level: "College"
    },
    {
      school: "The Sisters of Mary School – Boystown",
      degree: "High School / Vocational",
      period: "2003 – 2007",
      level: "Secondary"
    }
  ],
  projects: [
    {
      title: "Personal Portfolio Website",
      category: "Web Development",
      description: "A responsive personal portfolio website built using HTML, CSS, and JavaScript to showcase my profile, experience, education, and skills.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "#"
    },
    {
      title: "Student Record Management System",
      category: "System Project",
      description: "A simple information system for managing student records, profiles, and academic data with an organized interface and easy navigation.",
      tech: ["JavaScript", "HTML", "CSS"],
      link: "#"
    },
    {
      title: "Inventory Monitoring System",
      category: "Database Project",
      description: "A monitoring tool for tracking available stocks, item movement, and inventory updates for small business or school office use.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "#"
    }
  ],
  references: [
    {
      name: "Wu Feijian",
      title: "Person in Charge",
      company: "Chipbond Technology",
      phone: "(03) 567-8788",
      email: "cbweb@chipbond.com.tw"
    },
    {
      name: "Amor A. Gahito",
      title: "HR Manager",
      company: "MSM Cebu Inc.",
      phone: "(032) 340-1396 / (032) 340-1687"
    }
  ]
};

const NAV = ["Profile", "Experience", "Education", "Projects", "Skills", "References"];
const heroName = document.getElementById("heroName");
const heroTitle = document.getElementById("heroTitle");
const emailBtn = document.getElementById("emailBtn");
const phoneBtn = document.getElementById("phoneBtn");
const profileText = document.getElementById("profileText");
const contactPills = document.getElementById("contactPills");
const experienceList = document.getElementById("experienceList");
const educationList = document.getElementById("educationList");
const projectsList = document.getElementById("projectsList");
const skillsList = document.getElementById("skillsList");
const languagesList = document.getElementById("languagesList");
const referencesList = document.getElementById("referencesList");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");


function renderNav() {
  navLinks.innerHTML = NAV.map(item => {
    const id = item.toLowerCase();
    return `<span class="nav-link" data-target="${id}">${item}</span>`;
  }).join("");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("data-target");
      document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderHero() {
  heroName.textContent = data.name;
  heroTitle.textContent = data.title;
  emailBtn.href = `mailto:${data.contact.email}`;
  phoneBtn.href = `tel:${data.contact.phone}`;
  phoneBtn.textContent = data.contact.phone;
}

function renderProfile() {
  profileText.textContent = `"${data.profile}"`;

  const contacts = [
    { icon: "📍", text: data.contact.address },
    { icon: "✉️", text: data.contact.email },
    { icon: "📱", text: data.contact.phone }
  ];

  contactPills.innerHTML = contacts.map((item, index) => `
    <div class="contact-pill fade-in" style="transition-delay:${index * 0.1}s;">
      <span>${item.icon}</span>
      <span>${item.text}</span>
    </div>
  `).join("");
}

function renderExperience() {
  experienceList.innerHTML = data.experience.map((exp, i) => `
    <div class="timeline-item fade-in" style="transition-delay:${i * 0.15}s;">
      <div class="timeline-dot-wrap">
        <div class="timeline-dot" style="background:${exp.color}; box-shadow:0 0 12px ${exp.color}60;"></div>
      </div>

      <div class="card" style="flex:1;">
        <div class="exp-meta">
          <div>
            <div class="exp-role">${exp.role}</div>
            <div class="exp-company" style="color:${exp.color};">${exp.company}</div>
          </div>

          <span class="period-badge" style="background:${exp.color}18; border:1px solid ${exp.color}40; color:${exp.color};">
            ${exp.period}
          </span>
        </div>

        <div class="duties">
          ${exp.duties.map(duty => `
            <div class="duty-item">
              <span class="duty-bullet" style="color:${exp.color};">▸</span>
              <span>${duty}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `).join("");
}

function renderEducation() {
  educationList.innerHTML = data.education.map((edu, i) => `
    <div class="fade-in" style="transition-delay:${i * 0.15}s;">
      <div class="card">
        <div class="edu-level">${edu.level}</div>
        <div class="edu-degree">${edu.degree}</div>
        <div class="edu-school">${edu.school}</div>
        <div class="edu-badge">${edu.period}</div>
      </div>
    </div>
  `).join("");
}

function renderProjects() {
  projectsList.innerHTML = data.projects.map((project, i) => `
    <div class="fade-in" style="transition-delay:${i * 0.15}s;">
      <div class="card project-card">
        <div class="project-category">${project.category}</div>
        <div class="project-title">${project.title}</div>
        <div class="project-description">${project.description}</div>

        <div class="project-tech">
          ${project.tech.map(item => `<span class="project-tech-tag">${item}</span>`).join("")}
        </div>

        <a href="${project.link}" class="project-link">View Project</a>
      </div>
    </div>
  `).join("");
}

function renderSkills() {
  skillsList.innerHTML = data.skills.map(skill => `
    <span class="skill-tag">${skill}</span>
  `).join("");

  languagesList.innerHTML = data.languages.map((lang, i) => `
    <div class="language-item fade-in" style="transition-delay:${i * 0.12}s;">
      <div class="language-top">
        <span class="language-name">${lang.name}</span>
        <span class="language-level">${lang.level}%</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" data-level="${lang.level}"></div>
      </div>
    </div>
  `).join("");
}

function renderReferences() {
  referencesList.innerHTML = data.references.map((ref, i) => `
    <div class="fade-in" style="transition-delay:${i * 0.15}s;">
      <div class="card reference-card">
        <div class="reference-accent"></div>
        <div class="ref-name">${ref.name}</div>
        <div class="ref-title">${ref.title}</div>
        <div class="ref-company">${ref.company}</div>
        <div class="ref-contact">📞 ${ref.phone}</div>
        ${ref.email ? `<div class="ref-contact">✉️ ${ref.email}</div>` : ""}
      </div>
    </div>
  `).join("");
}

function handleNavbarScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

function setActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPosition = window.scrollY + 120;

  let currentSection = "profile";

  sections.forEach(section => {
    if (
      scrollPosition >= section.offsetTop &&
      scrollPosition < section.offsetTop + section.offsetHeight
    ) {
      currentSection = section.id;
    }
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("data-target") === currentSection
    );
  });
}

function setupFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        const bars = entry.target.querySelectorAll(".bar-fill");
        bars.forEach(bar => {
          const level = bar.getAttribute("data-level");
          setTimeout(() => {
            bar.style.width = level + "%";
          }, 120);
        });
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
  document.querySelectorAll(".language-item").forEach(el => observer.observe(el));
}

function init() {
  renderNav();
  renderHero();
  renderProfile();
  renderExperience();
  renderEducation();
  renderProjects();
  renderSkills();
  renderReferences();
  setupFadeIn();
  handleNavbarScroll();
  setActiveNav();

  window.addEventListener("scroll", () => {
    handleNavbarScroll();
    setActiveNav();
  });
}

init();