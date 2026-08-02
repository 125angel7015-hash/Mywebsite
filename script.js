/* ==========================================================================
   COMPASS — script.js
   All interactivity: navigation, theme, chat UI, data rendering, filters
   ========================================================================== */

/* ---------- 1. SAMPLE DATA -------------------------------------------- */
const rooms = [
  { code: "A-101", building: "A Block", floor: "1st", type: "Lecture Hall", status: "Free" },
  { code: "A-204", building: "A Block", floor: "2nd", type: "Lab", status: "Busy" },
  { code: "B-214", building: "B Block", floor: "2nd", type: "Lecture Hall", status: "Free" },
  { code: "B-310", building: "B Block", floor: "3rd", type: "Seminar Room", status: "Busy" },
  { code: "C-002", building: "C Block", floor: "Ground", type: "Computer Lab", status: "Free" },
  { code: "C-118", building: "C Block", floor: "1st", type: "Lecture Hall", status: "Busy" },
  { code: "M-001", building: "Main Block", floor: "Ground", type: "Auditorium", status: "Free" },
  { code: "M-215", building: "Main Block", floor: "2nd", type: "Lecture Hall", status: "Free" },
];

const faculty = [
  { name: "Dr. A. Rao", dept: "Computer Science", subject: "Data Structures", cabin: "B-05", hours: "Mon–Fri, 2–4 PM" },
  { name: "Dr. S. Mehta", dept: "Electronics", subject: "Digital Circuits", cabin: "C-12", hours: "Tue & Thu, 11 AM–1 PM" },
  { name: "Prof. K. Sharma", dept: "Mathematics", subject: "Linear Algebra", cabin: "A-08", hours: "Mon, Wed, Fri, 10–11 AM" },
  { name: "Dr. R. Iyer", dept: "Mechanical", subject: "Thermodynamics", cabin: "M-21", hours: "Wed & Fri, 1–3 PM" },
  { name: "Prof. N. Verma", dept: "Computer Science", subject: "Operating Systems", cabin: "B-07", hours: "Daily, 3–4 PM" },
  { name: "Dr. P. Nair", dept: "Electronics", subject: "Signals & Systems", cabin: "C-15", hours: "Mon & Thu, 2–3 PM" },
];

const events = [
  { date: "Aug 5", title: "Robotics Showcase", desc: "Live bot demos on the front lawn, open to all years." },
  { date: "Aug 9", title: "Hackathon 2026", desc: "24-hour build sprint. Teams of 4, prizes for top 3." },
  { date: "Aug 14", title: "Cultural Fest Kickoff", desc: "Opening ceremony followed by inter-dept dance battle." },
];

const clubs = [
  { icon: "🤖", name: "Robotics Club", desc: "Builds and races autonomous bots. Meets Thursdays, Lab C-002." },
  { icon: "💻", name: "Coding Club", desc: "Weekly DSA + competitive programming sessions." },
  { icon: "🎨", name: "Design Circle", desc: "UI/UX, posters, and campus branding projects." },
  { icon: "🎤", name: "Debate Society", desc: "Parliamentary debate, MUNs, and public speaking." },
];

const notices = [
  { pinned: true, title: "Mid-semester exam schedule released", meta: "Academics · Aug 1, 2026", text: "Check the resources section for subject-wise timings and hall allotments." },
  { pinned: true, title: "Library timings extended during exams", meta: "Library · Jul 30, 2026", text: "Open till 11 PM from Aug 3–20." },
  { pinned: false, title: "Hostel Wi-Fi maintenance", meta: "IT Services · Jul 29, 2026", text: "Brief outage expected 2–3 AM on Aug 4." },
  { pinned: false, title: "Guest lecture: AI in Healthcare", meta: "CS Dept · Jul 28, 2026", text: "Auditorium, Aug 7, 4 PM. Open to all branches." },
];

const resources = [
  { sem: "Sem 3", title: "Data Structures — Full Notes", type: "PDF Notes" },
  { sem: "Sem 3", title: "Digital Logic — Past Papers (2021–25)", type: "Past Papers" },
  { sem: "Sem 4", title: "Operating Systems — Slide Deck", type: "Slides" },
  { sem: "Sem 4", title: "Thermodynamics — Formula Sheet", type: "Cheat Sheet" },
  { sem: "Sem 3", title: "Linear Algebra — Video Playlist", type: "External Link" },
  { sem: "Sem 4", title: "Signals & Systems — Lab Manual", type: "PDF Notes" },
];

/* ---------- 2. NAVIGATION / PAGE SWITCHING ------------------------------ */
const navLinks = document.querySelectorAll(".nav-link, [data-target].quick-card, .btn[data-target]");
const pages = document.querySelectorAll(".page");

function goToPage(target) {
  pages.forEach(p => p.classList.toggle("active", p.id === target));
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.target === target);
  });
  document.getElementById("mainContent").scrollIntoView({ behavior: "smooth", block: "start" });
  document.getElementById("primaryNav").classList.remove("open");
}

document.querySelectorAll("[data-target]").forEach(el => {
  el.addEventListener("click", () => goToPage(el.dataset.target));
});

/* hamburger menu (mobile) */
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("primaryNav").classList.toggle("open");
});

/* ---------- 3. DARK / LIGHT MODE --------------------------------------- */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

function applyTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  themeIcon.textContent = mode === "dark" ? "☀️" : "🌙";
  localStorage.setItem("compass-theme", mode);
}

const savedTheme = localStorage.getItem("compass-theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* ---------- 4. AI ASSISTANT (simulated chat) ---------------------------- */
const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function addMessage(text, from) {
  const msg = document.createElement("div");
  msg.className = `chat-msg ${from}`;
  msg.innerHTML = `
    <span class="chat-avatar">${from === "bot" ? "📍" : "🧑"}</span>
    <div class="chat-bubble">${text}</div>
  `;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function botReply(question) {
  const q = question.toLowerCase();
  let reply = "I'm a UI demo, but here's a sample answer: try asking about a room, a professor, events, or notices!";

  if (q.includes("room") || q.includes("b-214") || q.includes("classroom") || /[a-c]-?\d{3}/.test(q)) {
    reply = "Room <strong>B-214</strong> is on the 2nd floor of <strong>B Block</strong>, currently marked <strong>Free</strong>. Check the Classroom Finder for the full list.";
  } else if (q.includes("prof") || q.includes("faculty") || q.includes("teacher")) {
    reply = "Dr. A. Rao is available <strong>Mon–Fri, 2–4 PM</strong> in cabin <strong>B-05</strong>. See the Faculty Directory for everyone's hours.";
  } else if (q.includes("event")) {
    reply = "Coming up: <strong>Robotics Showcase</strong> on Aug 5, and <strong>Hackathon 2026</strong> on Aug 9. Full list under Events & Clubs.";
  } else if (q.includes("club")) {
    reply = "We've got Robotics, Coding, Design, and Debate clubs active right now — check the Clubs tab for meeting times.";
  } else if (q.includes("notice") || q.includes("exam") || q.includes("announcement")) {
    reply = "Top pinned notice: <strong>Mid-semester exam schedule released</strong>. Head to Notices for the full board.";
  } else if (q.includes("resource") || q.includes("notes") || q.includes("paper")) {
    reply = "Study Resources has notes, past papers, and slide decks sorted by semester — take a look!";
  } else if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    reply = "Hey there! Ask me about classrooms, faculty, events, clubs, notices, or resources.";
  }
  return reply;
}

function handleUserQuestion(question) {
  if (!question.trim()) return;
  addMessage(question, "user");
  chatInput.value = "";

  const typing = document.createElement("div");
  typing.className = "chat-msg bot typing";
  typing.innerHTML = `
    <span class="chat-avatar">📍</span>
    <div class="chat-bubble">
      <span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>
    </div>`;
  chatWindow.appendChild(typing);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  setTimeout(() => {
    typing.remove();
    addMessage(botReply(question), "bot");
  }, 700 + Math.random() * 500);
}

chatForm.addEventListener("submit", e => {
  e.preventDefault();
  handleUserQuestion(chatInput.value);
});

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => handleUserQuestion(chip.dataset.q));
});

/* ---------- 5. CLASSROOM FINDER ----------------------------------------- */
const roomTableBody = document.querySelector("#roomTable tbody");
const roomSearch = document.getElementById("roomSearch");
const buildingFilter = document.getElementById("buildingFilter");

function renderRooms() {
  const query = roomSearch.value.toLowerCase();
  const building = buildingFilter.value;

  const filtered = rooms.filter(r => {
    const matchesQuery = r.code.toLowerCase().includes(query) || r.type.toLowerCase().includes(query);
    const matchesBuilding = building === "all" || r.building === building;
    return matchesQuery && matchesBuilding;
  });

  roomTableBody.innerHTML = filtered.length
    ? filtered.map(r => `
        <tr>
          <td class="room-code">${r.code}</td>
          <td>${r.building}</td>
          <td>${r.floor}</td>
          <td>${r.type}</td>
          <td><span class="status-badge ${r.status === "Free" ? "status-free" : "status-busy"}">${r.status}</span></td>
        </tr>`).join("")
    : `<tr><td colspan="5" style="text-align:center; color:var(--text-secondary); padding:2rem;">No rooms match your search.</td></tr>`;
}

roomSearch.addEventListener("input", renderRooms);
buildingFilter.addEventListener("change", renderRooms);

/* ---------- 6. FACULTY DIRECTORY ---------------------------------------- */
const facultyGrid = document.getElementById("facultyGrid");
const facultySearch = document.getElementById("facultySearch");
const deptFilter = document.getElementById("deptFilter");

function initials(name) {
  return name.replace(/^(Dr\.|Prof\.)\s*/, "").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function renderFaculty() {
  const query = facultySearch.value.toLowerCase();
  const dept = deptFilter.value;

  const filtered = faculty.filter(f => {
    const matchesQuery = f.name.toLowerCase().includes(query) || f.subject.toLowerCase().includes(query);
    const matchesDept = dept === "all" || f.dept === dept;
    return matchesQuery && matchesDept;
  });

  facultyGrid.innerHTML = filtered.length
    ? filtered.map(f => `
        <div class="info-tile">
          <div class="faculty-avatar">${initials(f.name)}</div>
          <h3>${f.name}</h3>
          <p class="tile-meta">${f.subject} · ${f.dept}</p>
          <p class="tile-meta">Cabin ${f.cabin} · ${f.hours}</p>
        </div>`).join("")
    : `<p style="color:var(--text-secondary);">No faculty match your search.</p>`;
}

facultySearch.addEventListener("input", renderFaculty);
deptFilter.addEventListener("change", renderFaculty);

/* ---------- 7. EVENTS & CLUBS -------------------------------------------- */
const eventsTab = document.getElementById("eventsTab");
const clubsTab = document.getElementById("clubsTab");

eventsTab.innerHTML = events.map(e => `
  <div class="info-tile">
    <span class="event-date">${e.date}</span>
    <h3>${e.title}</h3>
    <p class="tile-meta">${e.desc}</p>
  </div>`).join("");

clubsTab.innerHTML = clubs.map(c => `
  <div class="info-tile">
    <span class="club-icon">${c.icon}</span>
    <h3>${c.name}</h3>
    <p class="tile-meta">${c.desc}</p>
  </div>`).join("");

document.querySelectorAll(".pill-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".pill-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    eventsTab.classList.toggle("hidden", tab.dataset.tab !== "eventsTab");
    clubsTab.classList.toggle("hidden", tab.dataset.tab !== "clubsTab");
  });
});

/* ---------- 8. NOTICE BOARD ---------------------------------------------- */
const noticeBoard = document.getElementById("noticeBoard");

function renderNotices() {
  const sorted = [...notices].sort((a, b) => (b.pinned === true) - (a.pinned === true));
  noticeBoard.innerHTML = sorted.map(n => `
    <div class="notice-item ${n.pinned ? "pinned" : ""}">
      <span class="notice-pin">📌</span>
      <div class="notice-body">
        <div class="notice-title">${n.title}</div>
        <div class="notice-meta">${n.meta}</div>
        <p class="notice-text">${n.text}</p>
      </div>
    </div>`).join("");
}
renderNotices();

/* ---------- 9. STUDY RESOURCES -------------------------------------------- */
const resourceGrid = document.getElementById("resourceGrid");
const semFilter = document.getElementById("semFilter");

function renderResources() {
  const sem = semFilter.value;
  const filtered = sem === "all" ? resources : resources.filter(r => r.sem === sem);
  resourceGrid.innerHTML = filtered.map(r => `
    <div class="info-tile">
      <span class="tag">${r.type}</span>
      <h3 style="margin-top:0.6rem;">${r.title}</h3>
      <p class="tile-meta">${r.sem}</p>
    </div>`).join("");
}
semFilter.addEventListener("change", renderResources);

/* ---------- 10. CONTACT FORM ---------------------------------------------- */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", e => {
  e.preventDefault();
  formStatus.textContent = "Thanks! Your message has been noted (demo only — not actually sent).";
  contactForm.reset();
  setTimeout(() => (formStatus.textContent = ""), 5000);
});

/* ---------- 11. SCROLL-TO-TOP BUTTON --------------------------------------- */
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- 12. INITIAL RENDER --------------------------------------------- */
renderRooms();
renderFaculty();
renderResources();