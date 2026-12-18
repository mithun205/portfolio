/* =====================================================================
   PROJECT DATA: edit this file to update the App Lab.
   Each screen:  { label, image, dark? }   (dark = same screen in dark mode)
                 { label, video }          (short muted looping clip)
   demoVideo (optional): full walkthrough opened by "Play demo video".
   ===================================================================== */
window.PROJECTS = [
  {
    id: "doctor",
    index: "01",
    name: "Life Bridge",
    kicker: "Healthcare · Doctor–Patient EMR",
    color: "#7b8cff",
    color2: "#38e1ff",
    summary:
      "A cross-platform EMR app for doctors and hospital staff. Doctors manage patients, notes, tasks, documents and appointments, and get help from an AI assistant that keeps its chat history.",
    stats: [
      { n: "4", l: "core modules" },
      { n: "2", l: "themes · light & dark" },
    ],
    features: [
      "Secure JWT login + QR-based quick login",
      "CRUD for notes, tasks and documents (MVVM + Provider)",
      "AI chat assistant with saved chat history",
      "OCR image-to-text, in-hospital messenger, push notifications",
    ],
    tech: ["Flutter", "REST API", "JWT", "MVVM", "Provider", "Push", "OCR", "AI"],
    links: {},
    demoVideo: "",
    screens: [
      { label: "Patients", image: "assets/doctor/patients.png", dark: "assets/doctor/patients-dark.png" },
      { label: "Profile", image: "assets/doctor/patient-profile.png", dark: "assets/doctor/patient-profile-dark.png" },
      { label: "Notes", image: "assets/doctor/notes.png", dark: "assets/doctor/notes-dark.png" },
      { label: "Tasks", image: "assets/doctor/tasks.png", dark: "assets/doctor/tasks-dark.png" },
      { label: "Appointments", image: "assets/doctor/appointments.png", dark: "assets/doctor/appointments-dark.png" },
      { label: "AI Assistant", image: "assets/doctor/ai-chat.png", dark: "assets/doctor/ai-chat-dark.png" },
      { label: "Messenger", image: "assets/doctor/messages.png", dark: "assets/doctor/messages-dark.png" },
    ],
  },
  {
    id: "church",
    index: "02",
    name: "Church CMS",
    kicker: "Community · Multi-church platform",
    color: "#a98bff",
    color2: "#f5c86a",
    summary:
      "A member app for churches. One build serves many churches: scan a QR code and the app connects to that church's own domain. Members follow events, prayer requests, sermons and bulletins.",
    stats: [
      { n: "5", l: "content modules" },
      { n: "QR", l: "multi-church setup & check-in" },
    ],
    features: [
      "Multi-church setup by QR scan (domain-based), live on several instances",
      "Members, prayer requests, groups, events and bulletins over REST",
      "QR attendance for real-time member and event check-ins",
      "Dashboards, form validation, PDF/file handling, push notifications",
    ],
    tech: ["Flutter", "Dart", "MVVM", "Provider", "REST API", "Firebase Push", "UI/UX"],
    links: { play: "https://play.google.com/store/apps/details?id=app.churchcms.member&hl=en_IN" },
    demoVideo: "",
    screens: [
      { label: "Home", image: "assets/church/home.png" },
      { label: "Events", image: "assets/church/events.png" },
      { label: "Prayer wall", image: "assets/church/prayer.png" },
      { label: "Sermons", image: "assets/church/sermons.png" },
    ],
  },
  {
    id: "daybook",
    index: "03",
    name: "Daybook",
    kicker: "Finance · Multi-branch cash book",
    color: "#3ddc97",
    color2: "#ff8a4c",
    summary:
      "A daily cash book for shops with more than one branch, with separate Admin, Manager and Staff roles. Staff record sales and expenses, managers open and close their branch's day with a cash count, and the admin sees every branch, the stock and the profit in one place.",
    stats: [
      { n: "3", l: "roles · admin, manager, staff" },
      { n: "3", l: "export formats · PDF, image, Excel" },
      { n: "2", l: "languages · English & Tamil" },
    ],
    features: [
      "Role-based access: Admin (all branches), Manager (own branch), Staff (entries)",
      "Open day → money in / expenses → close day with cash count",
      "Branches with managers, product and service catalogue with stock",
      "Day book, cash register and P&L reports, shareable on WhatsApp",
      "Monthly & yearly reviews, credit book, edit requests, nightly Drive backup",
    ],
    tech: ["Flutter", "Dart", "MVVM", "Provider", "Reports", "PDF / Excel", "i18n"],
    links: {},
    demoVideo: "",
    screens: [
      { label: "Splash", image: "assets/daybook/splash.png" },
      { label: "Home", image: "assets/daybook/home.png" },
      { label: "Money in", image: "assets/daybook/money-in.png" },
      { label: "Day session", image: "assets/daybook/day-session.png" },
      { label: "Branches", image: "assets/daybook/branches.png" },
      { label: "Catalogue", image: "assets/daybook/catalogue.png" },
      { label: "Reports", image: "assets/daybook/reports.png" },
      { label: "Monthly review", image: "assets/daybook/monthly-review.png" },
      { label: "Yearly review", image: "assets/daybook/yearly-review.png" },
    ],
  },
];
