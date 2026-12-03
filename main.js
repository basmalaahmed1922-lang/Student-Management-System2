"use strict";

class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  get name() {
    return this.#name;
  }

  set name(value) {
    const cleanedName = String(value ?? "").trim();
    if (!cleanedName) throw new Error(t("errName"));
    this.#name = cleanedName;
  }

  get grade1() {
    return this.#grade1;
  }

  set grade1(value) {
    this.#grade1 = this.#validateScore(value, t("subject1"));
  }

  get grade2() {
    return this.#grade2;
  }

  set grade2(value) {
    this.#grade2 = this.#validateScore(value, t("subject2"));
  }

  get grade3() {
    return this.#grade3;
  }

  set grade3(value) {
    this.#grade3 = this.#validateScore(value, t("subject3"));
  }

  get attendance() {
    return this.#attendance;
  }

  set attendance(value) {
    this.#attendance = this.#validateScore(value, t("attendance"));
  }

  #validateScore(value, label) {
    if (value === "" || value === null || value === undefined || String(value).trim() === "") {
      throw new Error(`${t("errEnter")} ${label}.`);
    }

    const score = Number(value);

    if (!Number.isFinite(score)) {
      throw new Error(`${label} ${t("errNumber")}`);
    }

    if (score < 0 || score > 100) {
      throw new Error(`${label} ${t("errRange")}`);
    }

    return score;
  }

  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

const copy = {
  ar: {
    term: "الفصل الدراسي الحالي",
    eyebrow: "إدارة أكاديمية مبسطة",
    welcomeTitle: "أهلاً بك في إدارة النتائج",
    welcomeCopy: "أضف بيانات الطلاب، وتابع درجاتهم، ثم أنشئ تقرير لجنة الرأفة بضغطة واحدة.",
    addStudent: "إضافة طالب",
    formHint: "أدخل بيانات الطالب ودرجاته",
    studentName: "اسم الطالب",
    namePlaceholder: "مثال: أحمد محمد",
    grades: "درجات المواد",
    outOf100: "من 100",
    subject1: "المادة الأولى",
    subject2: "المادة الثانية",
    subject3: "المادة الثالثة",
    attendance: "نسبة الحضور",
    outOf100Percent: "من 100٪",
    attendancePlaceholder: "مثال: 85",
    addStudentButton: "إضافة الطالب",
    formNote: "تأكد من أن جميع القيم بين 0 و100.",
    students: "قائمة الطلاب",
    studentsHint: "الطلاب المسجلون في النظام",
    emptyTitle: "لا يوجد طلاب حتى الآن",
    emptyHint: "أضف أول طالب لتظهر بياناته هنا",
    supportStep: "خطوة دعم إضافية",
    mercyCommittee: "لجنة الرأفة",
    mercyHint: "تحليل الطلاب الذين يتراوح متوسط درجاتهم بين 40 و49.",
    activateMercy: "تفعيل لجنة الرأفة",
    reportPlaceholder: "سيظهر التقرير النهائي هنا بعد تفعيل اللجنة.",
    footer: "نظام إدارة النتائج • متابعة أوضح، وقرارات أفضل",
    creatorText: "تنفيذ: بسمله احمد عطيه المزين",
    themeDark: "تفعيل الوضع الساطع",
    themeLight: "تفعيل الوضع الليلي",
    noStudents: "طالب",
    studentsCount: "طلاب",
    attendanceShort: "الحضور",
    average: "المتوسط",
    added: "تمت إضافة الطالب",
    successfully: "بنجاح.",
    reportStalled: "الطلاب المتعثرون",
    afterMercy: "المتوسط بعد الرأفة",
    noAtRisk: "لا يوجد طلاب بمتوسط درجات بين 40 و49 حالياً.",
    reportNames: "أسماء الطلاب ومتوسطاتهم بعد إضافة 5 درجات",
    errName: "يرجى إدخال اسم الطالب.",
    errEnter: "يرجى إدخال",
    errNumber: "يجب أن تكون رقماً صحيحاً.",
    errRange: "يجب أن تكون بين 0 و100.",
    errUnexpected: "حدث خطأ غير متوقع. حاول مرة أخرى.",
    reportUpdated: "أُضيف طالب جديد، فعّل اللجنة لتحديث التقرير."
  },

  en: {
    term: "Current semester",
    eyebrow: "Simple academic management",
    welcomeTitle: "Welcome to Results Management",
    welcomeCopy: "Add students, track their grades, and create a mercy committee report in one click.",
    addStudent: "Add a student",
    formHint: "Enter the student's details and grades",
    studentName: "Student name",
    namePlaceholder: "Example: Alex Morgan",
    grades: "Subject grades",
    outOf100: "Out of 100",
    subject1: "Subject one",
    subject2: "Subject two",
    subject3: "Subject three",
    attendance: "Attendance",
    outOf100Percent: "Out of 100%",
    attendancePlaceholder: "Example: 85",
    addStudentButton: "Add student",
    formNote: "Make sure every value is between 0 and 100.",
    students: "Student list",
    studentsHint: "Students registered in the system",
    emptyTitle: "No students yet",
    emptyHint: "Add the first student to see their details here",
    supportStep: "Extra support",
    mercyCommittee: "Mercy committee",
    mercyHint: "Find students whose average grade is between 40 and 49.",
    activateMercy: "Run mercy committee",
    reportPlaceholder: "The final report will appear here after the committee runs.",
    footer: "Results Management • Clearer tracking, better decisions",
    creatorText: "Created by: Basmala Ahmed Attia El-mezain",
    themeDark: "Switch to light mode",
    themeLight: "Switch to dark mode",
    noStudents: "student",
    studentsCount: "students",
    attendanceShort: "Attendance",
    average: "Average",
    added: "Student added",
    successfully: "successfully.",
    reportStalled: "At-risk students",
    afterMercy: "Average after mercy",
    noAtRisk: "No students currently have an average between 40 and 49.",
    reportNames: "Students and averages after adding 5 points",
    errName: "Please enter the student's name.",
    errEnter: "Please enter",
    errNumber: "must be a valid number.",
    errRange: "must be between 0 and 100.",
    errUnexpected: "Something went wrong. Please try again.",
    reportUpdated: "A student was added. Run the committee to refresh the report."
  }
};

let currentLanguage = localStorage.getItem("results-language") || "ar";
let creatorTypingTimer;

const studentsList = [];
const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const studentsListBox = document.getElementById("studentsList");
const studentCount = document.getElementById("studentCount");
const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");
const reportBox = document.getElementById("reportBox");
const mercyBtn = document.getElementById("mercyBtn");

function t(key) {
  return copy[currentLanguage][key];
}

function formatNumber(value) {
  const locale = currentLanguage === "ar" ? "ar-EG" : "en-US";
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2
  }).format(value);
}

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("results-language", language);

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.getElementById("bootstrapCss").href =
    language === "ar"
      ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
      : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = t(element.dataset.i18n);
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.getElementById("languageToggle").textContent =
    language === "ar" ? "EN" : "عربي";

  const themeLabel =
    document.body.dataset.theme === "dark" ? t("themeDark") : t("themeLight");

  document.getElementById("themeToggle").title = themeLabel;
  document.getElementById("themeToggle").ariaLabel = themeLabel;

  updateStudentCount();
  renderStudents();
  renderReport();
  startCreatorTyping();
}

function startCreatorTyping() {
  const target = document.getElementById("creatorTyping");
  if (!target) return;

  clearTimeout(creatorTypingTimer);

  const phrase = Array.from(t("creatorText"));
  let position = 0;
  let deleting = false;

  function step() {
    target.textContent = phrase.slice(0, position).join("");

    if (!deleting && position < phrase.length) {
      position += 1;
      creatorTypingTimer = setTimeout(step, 105);
    } else if (!deleting) {
      deleting = true;
      creatorTypingTimer = setTimeout(step, 1500);
    } else if (position > 0) {
      position -= 1;
      creatorTypingTimer = setTimeout(step, 55);
    } else {
      deleting = false;
      creatorTypingTimer = setTimeout(step, 450);
    }
  }

  step();
}

function updateStudentCount() {
  const label = studentsList.length === 1 ? t("noStudents") : t("studentsCount");
  studentCount.textContent = `${formatNumber(studentsList.length)} ${label}`;
}

function renderStudents() {
  studentsListBox.querySelectorAll(".student-row").forEach((row) => row.remove());

  studentsList.forEach((student) => {
    const row = document.createElement("article");
    row.className = "student-row";

    const main = document.createElement("div");
    main.className = "student-main";

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = student.name.charAt(0);

    const details = document.createElement("div");
    details.className = "min-w-0";

    const name = document.createElement("div");
    name.className = "student-name";
    name.textContent = student.name;

    const meta = document.createElement("div");
    meta.className = "student-meta";
    meta.textContent = `${t("attendanceShort")} ${formatNumber(student.attendance)}%`;

    details.append(name, meta);
    main.append(avatar, details);

    const average = document.createElement("span");
    average.className = "average-pill";
    average.textContent = `${t("average")} ${formatNumber(student.average)}`;

    row.append(main, average);
    studentsListBox.append(row);
  });

  const emptyState = document.getElementById("emptyState");
  if (emptyState) emptyState.hidden = studentsList.length > 0;
}

function renderReport() {
  const updatedAverages = studentsList
    .filter((student) => student.average >= 40 && student.average <= 49)
    .map((student) => ({
      name: student.name,
      average: student.average + 5
    }));

  if (!updatedAverages.length) {
    reportBox.innerHTML = `
      <div class="report-result">
        <div class="report-stats">
          <div class="report-stat">
            <span>${t("reportStalled")}</span><strong>0</strong>
          </div>
          <div class="report-stat">
            <span>${t("afterMercy")}</span><strong>—</strong>
          </div>
        </div>
        <div class="no-at-risk">${t("noAtRisk")}</div>
      </div>`;
    return;
  }

  const generalAverage = updatedAverages.reduce(
    (total, student) => total + student.average,
    0
  ) / updatedAverages.length;

  const studentsMarkup = updatedAverages.map((student) => `
    <div class="report-student">
      <span>${escapeHtml(student.name)}</span>
      <strong>${formatNumber(student.average)} / 100</strong>
    </div>
  `).join("");

  reportBox.innerHTML = `
    <div class="report-result">
      <div class="report-stats">
        <div class="report-stat">
          <span>${t("reportStalled")}</span>
          <strong>${formatNumber(updatedAverages.length)}</strong>
        </div>
        <div class="report-stat">
          <span>${t("afterMercy")}</span>
          <strong>${formatNumber(generalAverage)}</strong>
        </div>
      </div>
      <p class="report-list-title">${t("reportNames")}</p>
      ${studentsMarkup}
    </div>`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  successBox.hidden = true;

  try {
    const student = new Student(
      studentNameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    renderStudents();
    updateStudentCount();
    studentForm.reset();
    studentNameInput.focus();

    successBox.textContent = `${t("added")} ${student.name} ${t("successfully")}`;
    successBox.hidden = false;

    reportBox.innerHTML = `
      <div class="report-placeholder">
        <span>${t("reportUpdated")}</span>
      </div>`;
  } catch (error) {
    errorBox.textContent =
      error instanceof Error ? error.message : t("errUnexpected");
    errorBox.hidden = false;
  }
});

mercyBtn.addEventListener("click", renderReport);

document.getElementById("languageToggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.dataset.theme =
    document.body.dataset.theme === "dark" ? "light" : "dark";

  localStorage.setItem("results-theme", document.body.dataset.theme);
  setLanguage(currentLanguage);
});

document.body.dataset.theme =
  localStorage.getItem("results-theme") || "light";

setLanguage(currentLanguage);

/* ظهور أقسام الصفحة بحركة سينمائية عند النزول */
const motionTargets = document.querySelectorAll(
  ".welcome, .form-panel, .students-panel, .page-footer"
);

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  motionTargets.forEach((element) => {
    element.classList.add("reveal-on-scroll");
    revealObserver.observe(element);
  });
} else {
  motionTargets.forEach((element) => element.classList.add("is-visible"));
}