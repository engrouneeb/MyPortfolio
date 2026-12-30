export type ResumeEntry = {
  icon: string;
  heading: string;
  period: string;
  title: string;
  text: string;
  bullets?: string[];
  link?: { label: string; href: string; internal?: boolean };
};

export const experience: ResumeEntry[] = [
  {
    icon: "fa-solid fa-briefcase",
    heading: "Senior Mobile Developer - Calimatic EdTech / Saufik",
    period: "Jul 2019 - Present",
    title: "React Native Developer, Team Lead",
    text: "Lead mobile developer for Calimatic LMS, a learning management system app for students, parents, instructors, admins and staff, published on the App Store and Google Play. White-labelled the same product into five branded apps for different clients.",
    bullets: [
      "Own the React Native codebase: architecture, features, releases and store submissions.",
      "Meet clients to clarify requirements and the team to remove blockers.",
      "Manage the team's tasks and mentor junior developers.",
    ],
    link: { label: "Visit Company +", href: "https://calimaticedtech.com/" },
  },
  {
    icon: "fa-solid fa-briefcase",
    heading: "Senior Developer - Guardian Medical Direction",
    period: "Oct 2021 - Present",
    title: "Telehealth Platform",
    text: "Cross-platform app for audio and video group calling, chat and clinic management with five user roles: clinic, physicians, staff and more.",
    bullets: [
      "Integrated Agora for audio, video and messaging.",
      "Built scheduled consultations, call history, notifications and document management.",
    ],
    link: { label: "View App +", href: "https://apps.apple.com/us/app/guardian-medical-direction/id1592692252" },
  },
  {
    icon: "fa-solid fa-briefcase",
    heading: "Mobile Developer - Sciensus InTouch (Healthcare at Home, UK)",
    period: "Nov 2021 - Apr 2022",
    title: "Patient App",
    text: "Invitation-only patient app for Sciensus (formerly Healthcare at Home). NHS approved for clinical safety, data protection and accessibility.",
    bullets: [
      "Medication ordering, delivery tracking with notifications and rescheduling.",
      "Stock level checker and live chat, call or email with the care team.",
    ],
    link: { label: "View App +", href: "https://apps.apple.com/gb/app/sciensus-intouch/id1568281046" },
  },
  {
    // TODO(Ouneeb): add real dates and, if allowed, client names
    icon: "fa-solid fa-laptop-code",
    heading: "Freelance Full Stack Developer",
    period: "2020 - Present",
    title: ".NET + Angular + React Native",
    text: "End-to-end delivery of products such as CPR Enroll (mobile app, .NET REST API and Angular admin portal) and Festive (Expo app and React web portal on one shared REST API).",
    bullets: [
      "ASP.NET Core Web APIs with SQL databases.",
      "Angular admin portals with role-based access and reporting.",
      "React Native client apps consuming the same APIs.",
    ],
    link: { label: "See the work +", href: "/portfolio/", internal: true },
  },
  {
    icon: "fa-solid fa-briefcase",
    heading: "Mobile Developer - GoParent",
    period: "Sep 2020 - May 2021",
    title: "Co-parenting Family App",
    text: "Cross-platform app that helps separated parents communicate, share parenting tasks and manage children's expenses in one place.",
    link: { label: "View App +", href: "https://apps.apple.com/ca/app/goparent-family-app/id1570628410" },
  },
  {
    icon: "fa-solid fa-code",
    heading: "Android Development Intern - Impact Software (KP IT Board)",
    period: "Sep 2018 - Mar 2019",
    title: "Android (Java)",
    text: "Maintained, updated, tested and developed Android applications, and met with clients to clarify requirements. Peshawar, KPK.",
  },
];

export const education: ResumeEntry[] = [
  {
    icon: "fa-solid fa-graduation-cap",
    heading: "University of Engineering and Technology (UET) Peshawar",
    period: "Graduated 2017",
    title: "Bachelor of Science in Software Engineering",
    text: "Software engineering fundamentals, data structures, databases and software testing (white box, black box and regression testing).",
  },
  // TODO(Ouneeb): add certifications here
];

// TODO(Ouneeb): adjust percentages
export const skills = [
  { name: "React Native", percent: 92 },
  { name: "JavaScript / TypeScript", percent: 90 },
  { name: "Android (Java)", percent: 80 },
  { name: "Angular", percent: 80 },
  { name: ".NET / C#", percent: 75 },
  { name: "Firebase", percent: 85 },
  { name: "REST APIs", percent: 85 },
  { name: "SQL Server / MySQL / MongoDB", percent: 78 },
  { name: "Agora / VoIP / Push", percent: 80 },
];

export const tools: string[][] = [
  ["React, React Native, Redux", "Android Studio, Xcode", "Expo, CodePush, Fastlane", "App Store Connect, Google Play Console"],
  ["ASP.NET Core, Entity Framework", "Angular, HTML, CSS, Bootstrap", "SQL Server, MySQL, MongoDB", "Visual Studio, VS Code, Postman"],
  ["Firebase Realtime DB, Functions, Storage", "Agora (audio / video / chat)", "Push notifications (FCM, APNs)", "Git, GitHub, Jira"],
];
