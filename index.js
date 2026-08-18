

function sendEmail() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields.");
    return;
  }

  const subject = encodeURIComponent("Portfolio Contact from " + name);
  const body = encodeURIComponent(
    "Name: " + name + "\n" +
    "Email: " + email + "\n\n" +
    "Message: " + message
  );

  window.location.href =
    "mailto:muthuarchana397@gmail.com?subject=" + subject + "&body=" + body;
}

function sendWhatsApp() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields.");
    return;
  }

  const whatsappMessage = encodeURIComponent(
    "Hello Archana,\n\n" +
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Message: " + message
  );

  window.open(
    "https://wa.me/919790205056?text=" + whatsappMessage,
    "_blank"
  );
}

/* ===========================================================
   Content populated dynamically from Archana's latest resume
   =========================================================== */

const resumeSkills = [
  {
    name: "HTML",
    desc: "Strong knowledge of HTML5 for creating semantic and accessible web pages."
  },
  {
    name: "CSS",
    desc: "Skilled in CSS3 for styling layouts and building responsive designs."
  },
  {
    name: "JavaScript",
    desc: "Good understanding of JavaScript (ES6+) for interactivity and dynamic content."
  },
  {
    name: "Bootstrap",
    desc: "Experienced in creating mobile-first responsive layouts using Bootstrap."
  },
  {
    name: "Tailwind CSS",
    desc: "Skilled in building clean, utility-first responsive UIs with Tailwind CSS."
  },
  {
    name: "React.js",
    desc: "Proficient in building component-based user interfaces using React.js."
  },
  {
    name: "Node.js",
    desc: "Experienced in building back-end services and REST APIs using Node.js."
  },
  {
    name: "Express.js",
    desc: "Skilled in building REST APIs and server-side logic using Express.js."
  },
  {
    name: "MongoDB",
    desc: "Experienced in designing schemas and handling data using MongoDB."
  },
  {
    name: "GitHub",
    desc: "Experienced in using GitHub for version control, repository management, code collaboration, and project workflows."
  },
  {
    name: "VS Code",
    desc: "Experienced in using Visual Studio Code for coding, debugging, extensions, and efficient project development."
  },
  {
    name: "React Native",
    desc: "Skilled in developing cross-platform mobile applications using React Native, reusable components, navigation, and responsive mobile UI."
  }
];
const resumeProjects = [
  {
    img: "./food.png",
    title: "UMS – User Management System",
    desc: "Developed a full-stack User Management System with secure authentication, user creation, updating, deletion, profile management, and RESTful API integration. Tech: MongoDB, Express.js, React.js, Node.js, JavaScript, HTML5, CSS3.",
  },
  {
    img: "./jio.png",
    title: "LMS – Learning Management System",
    desc: "Developed a full-stack Learning Management System with course management, student and instructor dashboards, video lessons, quizzes, progress tracking, and secure authentication. Tech: MongoDB, Express.js, React.js, Node.js, JavaScript, HTML5, CSS3.",
  },
  {
    img: "./sports.png",
    title: "Salford – Ecommerce Website",
    desc: "Developed a full-stack food delivery platform with user authentication, restaurant management, cart functionality, and order management. Tech: MongoDB, Express.js, React.js, Node.js, REST API.",
  },
];

const resumeExperience = [
  {
    company: "Algorian Software Solutions",
    role: "MERN Stack Developer Trainee (May 2026 - Aug 2026)",
    points: [
      "Contributed to a live project (Siomotto) during training",
      "Developed and enhanced web application features",
      "Integrated APIs and fixed bugs in a real-world development workflow",
    ],
  },
  {
    company: "Bluekode Solutions",
    role: "MERN Stack Developer Intern (June 2026 - July 2026)",
    points: [
      "Developed a MERN-based Learning Management System (LMS)",
      "Built course management with student/instructor dashboards",
      "Implemented video lessons, quizzes, and progress tracking",
      "Added secure authentication to the platform",
    ],
  },
];
function populateProjects() {
  const cards = document.querySelectorAll(".project-card");
  const row = document.getElementById("projectsRow");
  if (!row) return;

  cards.forEach((card, i) => {
    const data = resumeProjects[i];
    if (!data) return;
    card.querySelector(".project-img").src = data.img;
    card.querySelector(".project-img").alt = data.title;
    card.querySelector(".project-title").textContent = data.title;
    card.querySelector(".project-desc").textContent = data.desc;
  });

  // Add any remaining projects that don't have a pre-built card
  for (let i = cards.length; i < resumeProjects.length; i++) {
    const data = resumeProjects[i];
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4 project-card";
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${data.img}" class="card-img-top project-img" alt="${data.title}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title project-title">${data.title}</h5>
          <p class="card-text flex-grow-1 project-desc">${data.desc}</p>
          <div class="mt-auto">
            <a href="#" class="btn btn-primary btn-sm me-2">Live Demo</a>
            <a href="#" class="btn btn-outline-secondary btn-sm">GitHub</a>
          </div>
        </div>
      </div>`;
    row.appendChild(col);
  }
}

function populateExperience() {
  const items = document.querySelectorAll(".exp-item");
  items.forEach((item, i) => {
    const data = resumeExperience[i];
    if (!data) return;
    item.querySelector(".exp-company").textContent = data.company;
    item.querySelector(".exp-role").textContent = data.role;
    const list = item.querySelector(".exp-list");
    list.innerHTML = "";
    data.points.forEach((p) => {
      const li = document.createElement("li");
      li.textContent = p;
      list.appendChild(li);
    });
  });
}
function populateSkills() {
  const row = document.getElementById("skillsRow");

  if (!row) return;

  row.innerHTML = "";

  resumeSkills.forEach((skill) => {
    const col = document.createElement("div");

    col.className = "col-12 col-md-6 col-lg-4";

    col.innerHTML = `
      <div class="skill-box">
        <div class="skill-content">
          <h5 class="fw-bold">${skill.name}</h5>
          <p>${skill.desc}</p>
        </div>
      </div>
    `;

    row.appendChild(col);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  populateSkills();
  populateProjects();
  populateExperience();
});
