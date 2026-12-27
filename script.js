const COURSES = [
  {
    id: "web-101",
    title: "Responsive Web Development",
    category: "Development",
    duration: "8 Weeks",
    level: "Beginner",
    price: 2999,
    seats: 18,
    rating: "4.8 ★",
    instructor: "Ananya Rao • Senior Frontend Engineer",
    prerequisites: "No prior coding required; basic computer literacy.",
    description: "Master semantic HTML5, modern CSS Grid/Flexbox, and interactive JavaScript DOM apps.",
    syllabus: [
      "Weeks 1–2: Semantic HTML5, Accessibility & Responsive CSS Layouts",
      "Weeks 3–4: CSS Grid, Flexbox, Dark Mode & Design Systems",
      "Weeks 5–6: Modern JavaScript (ES6+), DOM Events & Form Validation",
      "Weeks 7–8: LocalStorage State, Fetch API & Vercel Deployment Capstone"
    ],
    keywords: ["html", "css", "javascript", "frontend", "web", "website", "beginner", "ui"]
  },
  {
    id: "py-201",
    title: "Python & Backend APIs",
    category: "Development",
    duration: "10 Weeks",
    level: "Intermediate",
    price: 3999,
    seats: 12,
    rating: "4.9 ★",
    instructor: "Karthik Nair • Backend Architect",
    prerequisites: "Basic programming logic in any language.",
    description: "Build scalable REST APIs, database schemas, and authentication with Python, FastAPI & SQL.",
    syllabus: [
      "Weeks 1–2: Clean Python, Virtual Environments & Data Modeling",
      "Weeks 3–5: RESTful APIs with FastAPI & Django",
      "Weeks 6–8: SQL Schema Design, Auth (JWT) & Query Optimization",
      "Weeks 9–10: Automated Testing, Dockerization & Cloud Hosting"
    ],
    keywords: ["python", "backend", "api", "fastapi", "django", "sql", "server", "database"]
  },
  {
    id: "ml-301",
    title: "Applied Machine Learning",
    category: "AI & Data",
    duration: "12 Weeks",
    level: "Intermediate",
    price: 4999,
    seats: 10,
    rating: "4.9 ★",
    instructor: "Dr. Meera Kulkarni • Lead ML Scientist",
    prerequisites: "Comfort with Python and basic statistics.",
    description: "Train supervised and deep learning models using Pandas, Scikit-Learn, and TensorFlow.",
    syllabus: [
      "Weeks 1–3: Data Cleaning, EDA & Feature Engineering with Pandas",
      "Weeks 4–6: Regression, Classification & Model Tuning (Scikit-Learn)",
      "Weeks 7–9: Neural Networks, CNNs & Computer Vision (TensorFlow/OpenCV)",
      "Weeks 10–12: Model Evaluation, Explainability & Streamlit Deployment"
    ],
    keywords: ["ml", "machine learning", "deep learning", "data", "tensorflow", "cnn", "vision", "scikit"]
  },
  {
    id: "genai-302",
    title: "Generative AI & RAG Systems",
    category: "AI & Data",
    duration: "6 Weeks",
    level: "Intermediate",
    price: 4499,
    seats: 15,
    rating: "4.9 ★",
    instructor: "Rohan Deshmukh • Applied AI Engineer",
    prerequisites: "Working knowledge of Python and REST APIs.",
    description: "Design LLM workflows, vector embeddings, and grounded document Q&A pipelines from scratch.",
    syllabus: [
      "Weeks 1–2: Prompt Engineering, Structured JSON Outputs & Gemini API",
      "Weeks 3–4: Document Chunking, Embeddings & ChromaDB Vector Search",
      "Week 5: Retrieval-Augmented Generation (RAG) with Grounded Citations",
      "Week 6: Guardrails, Latency Tuning & Production Web Deployment"
    ],
    keywords: ["ai", "genai", "generative", "llm", "rag", "gemini", "chatbot", "nlp", "vector"]
  },
  {
    id: "rn-202",
    title: "React Native Mobile Apps",
    category: "Development",
    duration: "8 Weeks",
    level: "Intermediate",
    price: 3499,
    seats: 14,
    rating: "4.7 ★",
    instructor: "Vikram Shetty • Mobile Tech Lead",
    prerequisites: "Basic JavaScript and React fundamentals.",
    description: "Create cross-platform Android and web apps with Expo, navigation, offline storage, and APIs.",
    syllabus: [
      "Weeks 1–2: Expo Workflow, Core Components & Responsive Mobile Styling",
      "Weeks 3–4: React Navigation (Tabs & Stacks) & Context State",
      "Weeks 5–6: REST API Integration, AsyncStorage & Offline Caching",
      "Weeks 7–8: Web Export, Serverless AI Features & Production Builds"
    ],
    keywords: ["mobile", "android", "ios", "react", "react native", "expo", "app"]
  },
  {
    id: "cld-101",
    title: "Cloud & DevOps Essentials",
    category: "Cloud",
    duration: "8 Weeks",
    level: "Beginner",
    price: 3499,
    seats: 20,
    rating: "4.8 ★",
    instructor: "Siddharth Verma • Cloud DevOps Engineer",
    prerequisites: "Basic command-line and Git familiarity.",
    description: "Deploy containerized web apps using GitHub Actions, Docker, Kubernetes, and cloud platforms.",
    syllabus: [
      "Weeks 1–2: Linux Fundamentals, Git Workflows & Environment Security",
      "Weeks 3–4: Docker Images, Containers & Multi-Service Compose",
      "Weeks 5–6: CI/CD Pipelines with GitHub Actions & Automated Testing",
      "Weeks 7–8: Serverless Deployments, Monitoring & Cloud Scaling"
    ],
    keywords: ["cloud", "devops", "docker", "kubernetes", "ci/cd", "deploy", "aws", "linux"]
  }
];

const PROMO_CODES = {
  STUDENT20: { type: "percent", value: 20, label: "20% Student Discount" },
  EARLY10: { type: "percent", value: 10, label: "10% Early Bird Off" },
  SAVE500: { type: "flat", value: 500, label: "₹500 Flat Discount" }
};

const ADMIN_CRED = {
  email: "admin@learnnicely.in",
  pass: "admin123",
  name: "Administrator"
};

const DEFAULT_STUDENTS = [
  {
    name: "Demo Student",
    email: "student@learnnicely.in",
    pass: "student123"
  }
];

const STORAGE_KEY = "learnnicely_enrollments_v2";
const STUDENTS_KEY = "learnnicely_students_v1";
const SESSION_KEY = "learnnicely_session_v1";
const THEME_KEY = "learnnicely_theme";

let activeCategory = "All";
let searchQuery = "";
let appliedPromoCode = "";
let lastConfirmedRecord = null;

let enrollments = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "null") || DEFAULT_STUDENTS;
let currentSession = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");

// Auth DOM Refs
const authScreen = document.getElementById("authScreen");
const appShell = document.getElementById("appShell");
const authThemeBtn = document.getElementById("authThemeBtn");
const tabStudent = document.getElementById("tabStudent");
const tabAdmin = document.getElementById("tabAdmin");
const studentAuthPanel = document.getElementById("studentAuthPanel");
const adminAuthPanel = document.getElementById("adminAuthPanel");
const studentLoginForm = document.getElementById("studentLoginForm");
const studentSignupForm = document.getElementById("studentSignupForm");
const adminLoginForm = document.getElementById("adminLoginForm");

// Shell DOM Refs
const studentView = document.getElementById("studentView");
const adminView = document.getElementById("adminView");
const studentNavLinks = document.getElementById("studentNavLinks");
const userBadge = document.getElementById("userBadge");
const logoutBtn = document.getElementById("logoutBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");

// Portal DOM Refs
const courseGrid = document.getElementById("courseGrid");
const emptyCoursesMsg = document.getElementById("emptyCoursesMsg");
const searchInput = document.getElementById("searchInput");
const filterBar = document.getElementById("filterBar");
const courseSelect = document.getElementById("courseSelect");
const selectedPreview = document.getElementById("selectedPreview");
const previewTitle = document.getElementById("previewTitle");
const previewMeta = document.getElementById("previewMeta");

const feeSummary = document.getElementById("feeSummary");
const feeBase = document.getElementById("feeBase");
const feeDiscountRow = document.getElementById("feeDiscountRow");
const feeDiscountLabel = document.getElementById("feeDiscountLabel");
const feeDiscountVal = document.getElementById("feeDiscountVal");
const feeTotal = document.getElementById("feeTotal");
const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoStatus = document.getElementById("promoStatus");

const form = document.getElementById("registrationForm");
const globalFormError = document.getElementById("globalFormError");
const enrollmentList = document.getElementById("enrollmentList");
const enrollCount = document.getElementById("enrollCount");

const syllabusModal = document.getElementById("syllabusModal");
const closeSyllabusBtn = document.getElementById("closeSyllabusBtn");
const sylEnrollBtn = document.getElementById("sylEnrollBtn");

const confirmModal = document.getElementById("confirmModal");
const modalDetails = document.getElementById("modalDetails");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalPrintBtn = document.getElementById("modalPrintBtn");
const printReceiptArea = document.getElementById("printReceiptArea");

const aiForm = document.getElementById("aiForm");
const aiGoalInput = document.getElementById("aiGoalInput");
const aiSubmitBtn = document.getElementById("aiSubmitBtn");
const aiResult = document.getElementById("aiResult");

// ==================== THEME ====================
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = theme === "dark" ? "☀️" : "🌙";
  themeToggleBtn.textContent = icon;
  authThemeBtn.textContent = icon;
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "dark" ? "light" : "dark");
}

themeToggleBtn.addEventListener("click", toggleTheme);
authThemeBtn.addEventListener("click", toggleTheme);

// ==================== AUTHENTICATION ====================
function setSession(session) {
  currentSession = session;
  if (session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
  renderAuthRoute();
}

function renderAuthRoute() {
  if (!currentSession) {
    authScreen.classList.remove("hidden");
    appShell.classList.add("hidden");
    return;
  }

  authScreen.classList.add("hidden");
  appShell.classList.remove("hidden");

  if (currentSession.role === "admin") {
    userBadge.textContent = "🛡️ Admin";
    studentNavLinks.classList.add("hidden");
    studentView.classList.add("hidden");
    adminView.classList.remove("hidden");
    renderAdminDashboard();
  } else {
    userBadge.textContent = `🎓 ${currentSession.name}`;
    studentNavLinks.classList.remove("hidden");
    studentView.classList.remove("hidden");
    adminView.classList.add("hidden");
    prefillStudentIdentity();
    syncAllViews();
  }
}

function prefillStudentIdentity() {
  if (!currentSession || currentSession.role !== "student") return;
  document.getElementById("fullName").value = currentSession.name;
  document.getElementById("email").value = currentSession.email;
}

// Auth Tab Switching
tabStudent.addEventListener("click", () => {
  tabStudent.classList.add("active");
  tabAdmin.classList.remove("active");
  studentAuthPanel.classList.remove("hidden");
  adminAuthPanel.classList.add("hidden");
});

tabAdmin.addEventListener("click", () => {
  tabAdmin.classList.add("active");
  tabStudent.classList.remove("active");
  adminAuthPanel.classList.remove("hidden");
  studentAuthPanel.classList.add("hidden");
});

document.getElementById("showSignupBtn").addEventListener("click", () => {
  studentLoginForm.classList.add("hidden");
  studentSignupForm.classList.remove("hidden");
  document.getElementById("stuLoginErr").textContent = "";
});

document.getElementById("showLoginBtn").addEventListener("click", () => {
  studentSignupForm.classList.add("hidden");
  studentLoginForm.classList.remove("hidden");
  document.getElementById("stuSignErr").textContent = "";
});

// Demo Fill Buttons
document.getElementById("demoStudentBtn").addEventListener("click", () => {
  document.getElementById("stuLoginEmail").value = DEFAULT_STUDENTS[0].email;
  document.getElementById("stuLoginPass").value = DEFAULT_STUDENTS[0].pass;
  document.getElementById("stuLoginErr").textContent = "";
});

document.getElementById("demoAdminBtn").addEventListener("click", () => {
  document.getElementById("adminEmail").value = ADMIN_CRED.email;
  document.getElementById("adminPass").value = ADMIN_CRED.pass;
  document.getElementById("adminLoginErr").textContent = "";
});

// Student Sign In
studentLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("stuLoginEmail").value.trim().toLowerCase();
  const pass = document.getElementById("stuLoginPass").value;
  const errEl = document.getElementById("stuLoginErr");

  const match = students.find(
    (s) => s.email.toLowerCase() === email && s.pass === pass
  );

  if (!match) {
    errEl.textContent = "Invalid student email or password.";
    return;
  }

  errEl.textContent = "";
  studentLoginForm.reset();
  setSession({ role: "student", name: match.name, email: match.email });
});

// Student Sign Up
studentSignupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("stuSignName").value.trim();
  const email = document.getElementById("stuSignEmail").value.trim().toLowerCase();
  const pass = document.getElementById("stuSignPass").value;
  const errEl = document.getElementById("stuSignErr");

  if (!/^[a-zA-Z\s]{3,}$/.test(name)) {
    errEl.textContent = "Enter a valid full name (at least 3 letters).";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errEl.textContent = "Enter a valid email address.";
    return;
  }
  if (pass.length < 6) {
    errEl.textContent = "Password must be at least 6 characters.";
    return;
  }
  if (
    email === ADMIN_CRED.email ||
    students.some((s) => s.email.toLowerCase() === email)
  ) {
    errEl.textContent = "An account with this email already exists. Please sign in.";
    return;
  }

  const newStudent = { name, email, pass };
  students.push(newStudent);
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));

  errEl.textContent = "";
  studentSignupForm.reset();
  studentSignupForm.classList.add("hidden");
  studentLoginForm.classList.remove("hidden");
  setSession({ role: "student", name: newStudent.name, email: newStudent.email });
});

// Admin Sign In
adminLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("adminEmail").value.trim().toLowerCase();
  const pass = document.getElementById("adminPass").value;
  const errEl = document.getElementById("adminLoginErr");

  if (email !== ADMIN_CRED.email || pass !== ADMIN_CRED.pass) {
    errEl.textContent = "Invalid admin credentials.";
    return;
  }

  errEl.textContent = "";
  adminLoginForm.reset();
  setSession({ role: "admin", name: ADMIN_CRED.name, email: ADMIN_CRED.email });
});

// Logout
logoutBtn.addEventListener("click", () => {
  appliedPromoCode = "";
  promoStatus.textContent = "";
  aiResult.classList.add("hidden");
  setSession(null);
});

// ==================== CORE HELPERS ====================
const formatINR = (num) => `₹${Number(num).toLocaleString("en-IN")}`;

function getAvailableSeats(course) {
  const taken = enrollments.filter((e) => e.courseId === course.id).length;
  return Math.max(0, course.seats - taken);
}

function calculatePricing(courseId, code) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return null;

  const base = course.price;
  const promo = PROMO_CODES[code];
  let discount = 0;

  if (promo) {
    discount =
      promo.type === "percent"
        ? Math.round((base * promo.value) / 100)
        : Math.min(base, promo.value);
  }

  return {
    base,
    discount,
    final: Math.max(0, base - discount),
    promoLabel: promo ? promo.label : ""
  };
}

// ==================== COURSES & SYLLABUS ====================
function populateCourseDropdown() {
  const currentVal = courseSelect.value;
  courseSelect.innerHTML = `<option value="">-- Choose a course --</option>`;

  COURSES.forEach((course) => {
    const seatsLeft = getAvailableSeats(course);
    const option = document.createElement("option");
    option.value = course.id;
    option.disabled = seatsLeft === 0;
    option.textContent =
      seatsLeft === 0
        ? `${course.title} (Batch Full)`
        : `${course.title} (${formatINR(course.price)} • ${seatsLeft} seats left)`;
    courseSelect.appendChild(option);
  });

  if (currentVal) courseSelect.value = currentVal;
}

function renderCourses() {
  const filtered = COURSES.filter((course) => {
    const matchesCategory =
      activeCategory === "All" || course.category === activeCategory;
    const text =
      `${course.title} ${course.category} ${course.description}`.toLowerCase();
    return matchesCategory && text.includes(searchQuery.toLowerCase().trim());
  });

  courseGrid.innerHTML = "";
  if (filtered.length === 0) {
    emptyCoursesMsg.classList.remove("hidden");
    return;
  }
  emptyCoursesMsg.classList.add("hidden");

  filtered.forEach((course) => {
    const seatsLeft = getAvailableSeats(course);
    const isFull = seatsLeft === 0;
    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="tag">${course.category}</span>
          <span class="price">${formatINR(course.price)}</span>
        </div>
        <h3>${course.title}</h3>
        <p class="course-desc">${course.description}</p>
      </div>
      <div>
        <div class="course-meta">
          <span>⏱ ${course.duration}</span>
          <span>${course.rating}</span>
          <span class="${isFull ? "seat-full" : ""}">
            ${isFull ? "Batch Full" : `🪑 ${seatsLeft} seats`}
          </span>
        </div>
        <div class="card-actions">
          <button class="btn btn-secondary syllabus-btn" data-id="${course.id}">
            Syllabus
          </button>
          <button
            class="btn btn-primary select-course-btn"
            data-id="${course.id}"
            ${isFull ? "disabled" : ""}
          >
            ${isFull ? "Full" : "Enroll"}
          </button>
        </div>
      </div>
    `;
    courseGrid.appendChild(card);
  });
}

function openSyllabus(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;
  const seatsLeft = getAvailableSeats(course);

  document.getElementById("sylCategory").textContent = course.category;
  document.getElementById("sylTitle").textContent = course.title;
  document.getElementById("sylInstructor").textContent = `Instructor: ${course.instructor}`;
  document.getElementById("sylStats").innerHTML = `
    <span>⏱ ${course.duration}</span>
    <span>📊 ${course.level}</span>
    <span>${course.rating}</span>
    <span>💰 ${formatINR(course.price)}</span>
    <span>🪑 ${seatsLeft} seats left</span>
  `;
  document.getElementById("sylPrereq").innerHTML = `<strong>Prerequisites:</strong> ${course.prerequisites}`;
  document.getElementById("sylModules").innerHTML = course.syllabus
    .map((m) => `<li>${m}</li>`)
    .join("");

  sylEnrollBtn.dataset.id = course.id;
  sylEnrollBtn.disabled = seatsLeft === 0;
  sylEnrollBtn.textContent =
    seatsLeft === 0 ? "Batch Full" : "Select Course & Register";

  syllabusModal.classList.remove("hidden");
}

function selectCourseForForm(courseId) {
  courseSelect.value = courseId;
  updateSelectedPreviewAndFee(courseId);
  setFieldState("courseSelect", "");
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
}

function updateSelectedPreviewAndFee(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) {
    selectedPreview.classList.add("hidden");
    feeSummary.classList.add("hidden");
    return;
  }

  const pricing = calculatePricing(courseId, appliedPromoCode);
  previewTitle.textContent = course.title;
  previewMeta.textContent = `${course.category} • ${course.duration} • ${getAvailableSeats(course)} seats left`;
  selectedPreview.classList.remove("hidden");

  feeBase.textContent = formatINR(pricing.base);
  if (pricing.discount > 0) {
    feeDiscountLabel.textContent = `${appliedPromoCode} (${pricing.promoLabel})`;
    feeDiscountVal.textContent = `-${formatINR(pricing.discount)}`;
    feeDiscountRow.classList.remove("hidden");
  } else {
    feeDiscountRow.classList.add("hidden");
  }
  feeTotal.textContent = formatINR(pricing.final);
  feeSummary.classList.remove("hidden");
}

// Promo Code
applyPromoBtn.addEventListener("click", () => {
  const code = promoInput.value.trim().toUpperCase();
  if (!code) {
    appliedPromoCode = "";
    promoStatus.textContent = "";
    promoStatus.className = "promo-status";
    updateSelectedPreviewAndFee(courseSelect.value);
    return;
  }

  if (PROMO_CODES[code]) {
    appliedPromoCode = code;
    promoStatus.textContent = `✓ Applied: ${PROMO_CODES[code].label}`;
    promoStatus.className = "promo-status ok";
  } else {
    appliedPromoCode = "";
    promoStatus.textContent = "Invalid promo code. Try STUDENT20, EARLY10, or SAVE500.";
    promoStatus.className = "promo-status err";
  }

  updateSelectedPreviewAndFee(courseSelect.value);
});

// ==================== VALIDATION & SUBMIT ====================
function setFieldState(inputId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(`${inputId}Error`);
  errorEl.textContent = message;
  if (input.type === "checkbox") return !message;
  input.classList.toggle("invalid", Boolean(message));
  input.classList.toggle("valid", !message);
  return !message;
}

function validateForm() {
  globalFormError.textContent = "";
  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const phone = document.getElementById("phone").value.trim();
  const courseId = courseSelect.value;
  const batchMode = document.getElementById("batchMode").value;
  const termsAccepted = document.getElementById("termsCheck").checked;

  const isNameValid = setFieldState(
    "fullName",
    /^[a-zA-Z\s]{3,}$/.test(fullName)
      ? ""
      : "Enter at least 3 letters (alphabets and spaces only)."
  );

  const isEmailValid = setFieldState(
    "email",
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
      ? ""
      : "Enter a valid email address."
  );

  const isPhoneValid = setFieldState(
    "phone",
    /^[6-9]\d{9}$/.test(phone) ? "" : "Enter a valid 10-digit mobile number."
  );

  const isCourseValid = setFieldState(
    "courseSelect",
    courseId ? "" : "Please choose a course."
  );

  const isBatchValid = setFieldState(
    "batchMode",
    batchMode ? "" : "Please select your preferred batch."
  );

  const isTermsValid = setFieldState(
    "termsCheck",
    termsAccepted ? "" : "You must accept the enrollment policy."
  );

  if (
    !(isNameValid && isEmailValid && isPhoneValid && isCourseValid && isBatchValid && isTermsValid)
  ) {
    return false;
  }

  const course = COURSES.find((c) => c.id === courseId);
  if (getAvailableSeats(course) <= 0) {
    globalFormError.textContent = "This batch is full. Please select another course.";
    return false;
  }

  const duplicate = enrollments.some(
    (e) => e.email.toLowerCase() === email && e.courseId === courseId
  );
  if (duplicate) {
    globalFormError.textContent = `Your account (${email}) is already enrolled in ${course.title}.`;
    return false;
  }

  return true;
}

// ==================== RECEIPT & VIEWS ====================
function printReceipt(record) {
  if (!record) return;
  printReceiptArea.innerHTML = `
    <div class="receipt-header">
      <div>
        <h2>LearnNicely</h2>
        <p>Official Course Admission Receipt</p>
      </div>
      <div style="text-align:right;">
        <strong>ID: ${record.regId}</strong>
        <p>Date: ${record.date}</p>
      </div>
    </div>
    <div class="receipt-grid">
      <div><strong>Student Name:</strong><br/>${record.fullName}</div>
      <div><strong>Email:</strong><br/>${record.email}</div>
      <div><strong>Phone:</strong><br/>+91 ${record.phone}</div>
      <div><strong>Batch Mode:</strong><br/>${record.batchMode}</div>
      <div><strong>Course Enrolled:</strong><br/>${record.courseTitle}</div>
      <div><strong>Status:</strong><br/>Confirmed Seat</div>
    </div>
    <p>Base Tuition: ${formatINR(record.basePrice)} | Discount (${record.promoCode || "None"}): -${formatINR(record.discount)}</p>
    <div class="receipt-total">
      <span>Total Payable</span>
      <span>${formatINR(record.amountPaid)}</span>
    </div>
  `;
  window.print();
}

function syncAllViews() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(enrollments));
  populateCourseDropdown();
  renderCourses();
  renderStudentEnrollments();
  renderAdminDashboard();
  updateSelectedPreviewAndFee(courseSelect.value);
}

function renderStudentEnrollments() {
  if (!currentSession || currentSession.role !== "student") return;
  const mine = enrollments.filter(
    (e) => e.email.toLowerCase() === currentSession.email.toLowerCase()
  );

  enrollCount.textContent = mine.length;
  if (mine.length === 0) {
    enrollmentList.innerHTML = `<p class="empty-msg">No registrations yet for ${currentSession.email}. Pick a course above to enroll.</p>`;
    return;
  }

  enrollmentList.innerHTML = mine
    .map(
      (item) => `
      <div class="enrollment-item">
        <div>
          <span class="enrollment-id">ID: ${item.regId} • Confirmed • ${formatINR(item.amountPaid)}</span>
          <h4>${item.courseTitle}</h4>
          <p class="muted">${item.fullName} (${item.email}) • ${item.batchMode} • ${item.date}</p>
        </div>
        <div class="enrollment-actions">
          <button class="btn btn-secondary btn-sm receipt-btn" data-regid="${item.regId}">🖨 Receipt</button>
          <button class="btn btn-outline cancel-btn" data-regid="${item.regId}">Cancel</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderAdminDashboard() {
  const totalRevenue = enrollments.reduce((sum, e) => sum + (e.amountPaid || 0), 0);

  const catCounts = { Development: 0, "AI & Data": 0, Cloud: 0 };
  enrollments.forEach((e) => {
    if (catCounts[e.category] !== undefined) catCounts[e.category]++;
  });

  const topCat =
    enrollments.length === 0
      ? "—"
      : Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0][0];

  document.getElementById("kpiTotal").textContent = enrollments.length;
  document.getElementById("kpiRevenue").textContent = formatINR(totalRevenue);
  document.getElementById("kpiStudents").textContent = students.length;
  document.getElementById("kpiTopCat").textContent = topCat;

  const maxCount = Math.max(1, ...Object.values(catCounts));
  document.getElementById("categoryBars").innerHTML = Object.entries(catCounts)
    .map(([cat, count]) => {
      const pct = Math.round((count / maxCount) * 100);
      return `
        <div class="bar-row">
          <span>${cat}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <strong>${count}</strong>
        </div>
      `;
    })
    .join("");

  renderAdminTable();
}

function renderAdminTable() {
  const q = document.getElementById("adminSearchInput").value.toLowerCase().trim();
  const tbody = document.getElementById("adminTableBody");
  const filtered = enrollments.filter((e) =>
    `${e.regId} ${e.fullName} ${e.email} ${e.courseTitle} ${e.batchMode}`
      .toLowerCase()
      .includes(q)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center;padding:24px;">No student enrollments found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (e) => `
      <tr>
        <td><strong>${e.regId}</strong></td>
        <td>${e.fullName}<br/><span class="muted">${e.email}</span></td>
        <td>${e.courseTitle}</td>
        <td>${e.batchMode}</td>
        <td>${formatINR(e.amountPaid)}</td>
        <td>${e.date}</td>
        <td><button class="btn btn-outline admin-del-btn" data-regid="${e.regId}">Remove</button></td>
      </tr>
    `
    )
    .join("");
}

// ==================== AI COURSE ADVISOR ====================
function localFallbackRecommend(query) {
  const q = query.toLowerCase();
  let best = COURSES[0];
  let bestScore = -1;

  COURSES.forEach((course) => {
    let score = 0;
    course.keywords.forEach((kw) => {
      if (q.includes(kw)) score += 3;
    });
    if (q.includes(course.category.toLowerCase())) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = course;
    }
  });

  return {
    courseId: best.id,
    reason: `Matches your goal best with hands-on projects in ${best.category} (${best.duration}, ${best.level}).`,
    source: "Smart Local Match"
  };
}

aiForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = aiGoalInput.value.trim();
  if (!query) return;

  aiSubmitBtn.disabled = true;
  aiSubmitBtn.textContent = "Thinking...";
  aiResult.classList.add("hidden");

  let rec = null;

  try {
    if (window.location.protocol.startsWith("http")) {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          courses: COURSES.map((c) => ({
            id: c.id,
            title: c.title,
            category: c.category,
            level: c.level,
            description: c.description
          }))
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.courseId) rec = { ...data, source: "Gemini AI" };
      }
    }
  } catch {
    // Automatic local fallback
  }

  if (!rec) rec = localFallbackRecommend(query);

  const course = COURSES.find((c) => c.id === rec.courseId) || COURSES[0];
  aiResult.innerHTML = `
    <div>
      <span class="preview-label">${rec.source} Recommendation</span>
      <h3>${course.title} (${formatINR(course.price)})</h3>
      <p class="muted">${rec.reason}</p>
    </div>
    <button class="btn btn-primary ai-pick-btn" data-id="${course.id}">
      Enroll in This Course →
    </button>
  `;
  aiResult.classList.remove("hidden");
  aiSubmitBtn.disabled = false;
  aiSubmitBtn.textContent = "Recommend Course";
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    aiGoalInput.value = chip.dataset.prompt;
    aiForm.requestSubmit();
  });
});

aiResult.addEventListener("click", (e) => {
  if (e.target.matches(".ai-pick-btn")) {
    selectCourseForForm(e.target.dataset.id);
  }
});

// ==================== EVENT LISTENERS ====================
filterBar.addEventListener("click", (e) => {
  if (!e.target.matches(".filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.category;
  renderCourses();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCourses();
});

courseGrid.addEventListener("click", (e) => {
  if (e.target.matches(".syllabus-btn")) {
    openSyllabus(e.target.dataset.id);
  } else if (e.target.matches(".select-course-btn")) {
    selectCourseForForm(e.target.dataset.id);
  }
});

closeSyllabusBtn.addEventListener("click", () => syllabusModal.classList.add("hidden"));
sylEnrollBtn.addEventListener("click", () => {
  syllabusModal.classList.add("hidden");
  selectCourseForForm(sylEnrollBtn.dataset.id);
});

courseSelect.addEventListener("change", (e) => {
  updateSelectedPreviewAndFee(e.target.value);
  setFieldState("courseSelect", e.target.value ? "" : "Please choose a course.");
});

document.getElementById("phone").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const selectedCourse = COURSES.find((c) => c.id === courseSelect.value);
  const pricing = calculatePricing(selectedCourse.id, appliedPromoCode);
  const regId = `LN-${Math.floor(1000 + Math.random() * 9000)}`;

  const record = {
    regId,
    courseId: selectedCourse.id,
    courseTitle: selectedCourse.title,
    category: selectedCourse.category,
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    batchMode: document.getElementById("batchMode").value,
    basePrice: pricing.base,
    discount: pricing.discount,
    promoCode: appliedPromoCode,
    amountPaid: pricing.final,
    date: new Date().toLocaleDateString("en-IN")
  };

  enrollments.unshift(record);
  lastConfirmedRecord = record;
  appliedPromoCode = "";
  promoStatus.textContent = "";
  form.reset();
  prefillStudentIdentity();
  document.querySelectorAll(".valid, .invalid").forEach((el) => {
    el.classList.remove("valid", "invalid");
  });

  syncAllViews();

  modalDetails.textContent = `${record.fullName}, your seat for "${record.courseTitle}" (${record.batchMode}) is confirmed. Amount: ${formatINR(record.amountPaid)}. ID: ${record.regId}.`;
  confirmModal.classList.remove("hidden");
});

enrollmentList.addEventListener("click", (e) => {
  const regId = e.target.dataset.regid;
  if (!regId) return;
  if (e.target.matches(".cancel-btn")) {
    enrollments = enrollments.filter((item) => item.regId !== regId);
    syncAllViews();
  } else if (e.target.matches(".receipt-btn")) {
    const rec = enrollments.find((item) => item.regId === regId);
    printReceipt(rec);
  }
});

modalPrintBtn.addEventListener("click", () => printReceipt(lastConfirmedRecord));
closeModalBtn.addEventListener("click", () => confirmModal.classList.add("hidden"));

document.getElementById("adminSearchInput").addEventListener("input", renderAdminTable);

document.getElementById("adminTableBody").addEventListener("click", (e) => {
  if (!e.target.matches(".admin-del-btn")) return;
  enrollments = enrollments.filter((item) => item.regId !== e.target.dataset.regid);
  syncAllViews();
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  if (enrollments.length === 0) return alert("No enrollments to export yet.");
  const headers = ["RegID", "Name", "Email", "Phone", "Course", "Category", "Batch", "Promo", "Paid_INR", "Date"];
  const rows = enrollments.map((e) =>
    [e.regId, e.fullName, e.email, e.phone, e.courseTitle, e.category, e.batchMode, e.promoCode || "None", e.amountPaid, e.date]
      .map((val) => `"${String(val).replace(/"/g, '""')}"`)
      .join(",")
  );
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "learnnicely-enrollments.csv";
  link.click();
});

document.getElementById("clearAllDataBtn").addEventListener("click", () => {
  if (!confirm("Clear all saved enrollments from this browser?")) return;
  enrollments = [];
  syncAllViews();
});

// ==================== BOOT ====================
applyTheme(localStorage.getItem(THEME_KEY) || "light");
renderAuthRoute();