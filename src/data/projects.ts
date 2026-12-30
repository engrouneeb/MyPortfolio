export type ProjectLink = {
  label: string;
  href: string;
  icon: string;
  secondary?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  /** Filter categories used on the portfolio grid */
  categories: ("mobile" | "web" | "fullstack" | "healthcare" | "edtech")[];
  period: string;
  platform: string;
  platformIcon: string;
  domain: string;
  summary: string;
  role: string;
  features?: string[];
  images: { src: string; alt: string }[];
  links?: ProjectLink[];
  tags: string[];
  /** Short caption under the title on the portfolio grid */
  caption: string;
  /** True while the description is still a draft waiting for real details */
  draft?: boolean;
  /** Shown in the "Jump to" sidebar */
  badge?: string;
};

export const projects: Project[] = [
  {
    slug: "calimatic",
    name: "Calimatic LMS",
    categories: ["mobile", "edtech"],
    period: "Jul 2019 - Present",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "EdTech",
    summary:
      "Learning management system app for students, parents, instructors, admins and staff, by Calimatic EdTech. One codebase serves every role.",
    role: "Senior mobile developer and team lead. I own the React Native codebase, releases and store submissions, and white-labelled it into five branded apps.",
    features: [
      "Analytics: active classes and students, completed courses, enrolments, student points",
      "Attendance marking, kiosk check-in / check-out",
      "TimeTracker: wages, schedule, timesheet, time off and approvals",
      "Courses with progress tracking, online classes and whiteboard",
      "Drive, messages and online notes",
      "Multi-lingual, franchise management, CRM, video classrooms with whiteboard, quizzes, results and certificates",
    ],
    images: [
      { src: "/images/projects/calimatic-1.jpg", alt: "Calimatic LMS iOS screens" },
      { src: "/images/projects/calimatic-2.jpg", alt: "Calimatic LMS iOS screens" },
      { src: "/images/projects/calimatic-3.jpg", alt: "Calimatic LMS Android screens" },
      { src: "/images/projects/calimatic-4.jpg", alt: "Calimatic EdTech website" },
      { src: "/images/projects/calimatic-5.jpg", alt: "Calimatic LMS mobile app and web portal (SAUFIK portfolio)" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/calimatic-lms/id1516296814", icon: "fa-brands fa-apple" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.calimatic.lmsa&hl=en", icon: "fa-brands fa-google-play" },
    ],
    tags: ["React Native", "TypeScript", "REST API", "Push Notifications"],
    caption: "Mobile App, EdTech, React Native",
    badge: "2019",
  },
  {
    slug: "calimatic-variants",
    name: "Calimatic White-label Apps",
    categories: ["mobile", "edtech"],
    period: "2021 - Present",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "EdTech",
    summary:
      "Five branded variants of Calimatic LMS, each with its own identity, bundle, store listing and configuration, built from a single React Native codebase.",
    role: "Designed the white-label setup (theming, config, build flavours) and shipped every variant to both stores.",
    images: [
      { src: "/images/projects/calimatic-variants-1.jpg", alt: "Smavy app screens" },
      { src: "/images/projects/calimatic-variants-2.jpg", alt: "CodeHero Academy app screens" },
      { src: "/images/projects/calimatic-variants-3.jpg", alt: "Smavy app screens" },
    ],
    links: [
      { label: "StemBuilders", href: "https://apps.apple.com/pk/app/stem-builders/id1558410639", icon: "fa-brands fa-apple", secondary: true },
      { label: "StemBuilders", href: "https://play.google.com/store/apps/details?id=com.stembuilders.stembuilderslms&hl=en", icon: "fa-brands fa-google-play", secondary: true },
      { label: "Smavy", href: "https://apps.apple.com/pk/app/smavy/id1613489851", icon: "fa-brands fa-apple", secondary: true },
      { label: "Smavy", href: "https://play.google.com/store/apps/details?id=com.smavy.smavylms", icon: "fa-brands fa-google-play", secondary: true },
      { label: "CodeHero", href: "https://apps.apple.com/pk/app/code-hero-academy/id1575710175", icon: "fa-brands fa-apple", secondary: true },
      { label: "CodeHero", href: "https://play.google.com/store/apps/details?id=com.codeheroacademy.codeheroacademylms", icon: "fa-brands fa-google-play", secondary: true },
      { label: "Edunique", href: "https://apps.apple.com/pk/app/edunique-learn-and-discover/id1603635734", icon: "fa-brands fa-apple", secondary: true },
      { label: "Edunique", href: "https://play.google.com/store/apps/details?id=com.edunique.eduniquelms", icon: "fa-brands fa-google-play", secondary: true },
      { label: "Ally @AE", href: "https://apps.apple.com/tt/app/ally-ae/id1633413032?uo=2", icon: "fa-brands fa-apple", secondary: true },
      { label: "Ally @AE", href: "https://play.google.com/store/apps/details?id=com.academylearningcenters.app", icon: "fa-brands fa-google-play", secondary: true },
    ],
    tags: ["React Native", "White-label", "CI / Release"],
    caption: "StemBuilders, Smavy, CodeHero, Edunique, Ally @AE",
    badge: "5",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "calimatic-pm",
    name: "Calimatic Project Management",
    categories: ["mobile"],
    period: "Dates TBC",
    platform: "Web + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Project management SaaS",
    summary:
      "A complete project management solution from Calimatic with modules for release, portfolio, program and quality management, time tracking and budgeting. Hosted on Azure, with web, iOS and Android apps.",
    role: "Mobile developer on the React Native app, as part of the SAUFIK team.",
    features: [
      "Release, portfolio and program management",
      "Quality management, time tracking and budgeting",
      "Cloud and on-premise editions",
    ],
    images: [{ src: "/images/projects/calimatic-pm-1.jpg", alt: "Calimatic Project Management screens (SAUFIK portfolio)" }],
    tags: ["React Native", "Azure", "SaaS"],
    caption: "Mobile App, Project Management",
    badge: "PM",
  },
  {
    slug: "sciensus",
    name: "Sciensus InTouch",
    categories: ["mobile", "healthcare"],
    period: "Nov 2021 - Apr 2022",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "Healthcare (UK)",
    summary:
      "Patient app for Sciensus, the new name for Healthcare at Home (HAH) in the UK. Available by invitation to registered patients. NHS approved for clinical safety, data protection and accessibility.",
    role: "Mobile developer on the React Native app.",
    features: [
      "Easy medication ordering and delivery tracking with notifications",
      "Reschedule deliveries and check stock levels",
      "Live chat, call or email with the care team from inside the app",
    ],
    images: [
      { src: "/images/projects/sciensus-1.jpg", alt: "Sciensus InTouch iOS screens" },
      { src: "/images/projects/sciensus-2.jpg", alt: "Sciensus InTouch iOS screens" },
      { src: "/images/projects/sciensus-3.jpg", alt: "Sciensus InTouch tablet screens" },
      { src: "/images/projects/sciensus-4.jpg", alt: "Sciensus InTouch app and website (SAUFIK portfolio)" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/gb/app/sciensus-intouch/id1568281046", icon: "fa-brands fa-apple" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.sciensus.intouch", icon: "fa-brands fa-google-play" },
      { label: "Demo video", href: "https://www.loom.com/share/b96e6af50bc64d969d0747ab37ac6671", icon: "fa-solid fa-play", secondary: true },
    ],
    tags: ["React Native", "NHS compliance", "Push Notifications"],
    caption: "Mobile App, Healthcare (UK), NHS approved",
    badge: "UK",
  },
  {
    // TODO(Ouneeb): confirm dates, exact role, stack and add store links
    slug: "cprenroll",
    name: "CPR Enroll",
    categories: ["mobile", "fullstack"],
    period: "2021 - Present",
    platform: "Web + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Healthcare education / SaaS",
    summary:
      "The first all-in-one platform for CPR training businesses: the tools, support and resources to run classes, enrolments, instructors and certifications, with the web app on AWS and a mobile app for iOS and Android.",
    role: "Full stack and mobile. Built the .NET REST API, the Angular web application and the React Native mobile app.",
    features: [
      "Online video classes and a virtual classroom",
      "CRM, class scheduling, calendar and enrolments",
      "Quiz / test preparation and certifications",
      "Invoicing, store and payments",
      "Mobile app for students and instructors with class check-in, jobs map and profile",
    ],
    images: [
      { src: "/images/projects/cprenroll-1.jpg", alt: "CPR Enroll website" },
      { src: "/images/projects/cprenroll-2.jpg", alt: "CPR Enroll mobile view" },
      { src: "/images/projects/cprenroll-3.jpg", alt: "CPR Enroll mobile app and admin screens (SAUFIK portfolio)" },
    ],
    links: [{ label: "Visit Website", href: "https://cprenroll.com/", icon: "fa-solid fa-globe" }],
    tags: [".NET Core", "Angular", "React Native", "SQL Server", "AWS"],
    caption: "Full Stack (.NET + Angular) and Mobile App",
    badge: "FS",
  },
  {
    slug: "guardianmd",
    name: "Guardian Medical Direction (GMD)",
    categories: ["mobile", "healthcare"],
    period: "Oct 2021 - Present",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "Telehealth",
    summary:
      "Guardian Medical Direction manages clinics and their associated physicians, with easier communication and document sharing between them. Cross-platform telehealth app with five roles: a clinic can start audio or video group calls according to the appointment schedule, chat with physicians and staff, and manage documents and logs. Web portal on AWS plus iOS and Android apps.",
    role: "Senior developer. Integrated Agora for audio, video and messaging and built the clinic management flows.",
    features: [
      "Scheduled consultations and video group chats",
      "Call history, call and notification logs",
      "Clinic, physician and staff management, documents, profiles",
    ],
    images: [
      { src: "/images/projects/guardianmd-1.jpg", alt: "Guardian Medical Direction app screens" },
      { src: "/images/projects/guardianmd-2.jpg", alt: "Guardian Medical Direction app screens" },
      { src: "/images/projects/guardianmd-3.jpg", alt: "Guardian Medical Direction clinic dashboard and mobile app (SAUFIK portfolio)" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/guardian-medical-direction/id1592692252", icon: "fa-brands fa-apple" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.gmd.app", icon: "fa-brands fa-google-play" },
    ],
    tags: ["React Native", "Agora", "VoIP", "Chat"],
    caption: "Mobile App, Telehealth, Agora video",
    badge: "2021",
  },
  {
    // TODO(Ouneeb): confirm dates and role; add store links if the app is re-published
    slug: "klinikya",
    name: "Klinikya",
    categories: ["mobile", "healthcare"],
    period: "Dates TBC",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "Healthcare (Turkey)",
    summary:
      "Healthcare technology company connecting people and health providers (Klinikya Teknoloji, Izmir, Turkey). Patients book appointments online and use a virtual care system for primary, acute, chronic and complex health needs; clinicians get medical-grade telehealth software. Web portal on Azure plus iOS and Android apps.",
    role: "Mobile developer on the React Native app.",
    features: [
      "Multi-language app (Turkish, English, German, Arabic, Russian), online and video visits, in-home services",
      "Online consultations with doctors and partner hospitals",
      "Health packages and departments (women's health, dentistry, psychology, aesthetics and more)",
      "Online prescriptions and at-home laboratory services",
    ],
    images: [
      { src: "/images/projects/klinikya-3.jpg", alt: "Klinikya mobile app and website screens (SAUFIK portfolio)" },
      { src: "/images/projects/klinikya-1.jpg", alt: "Klinikya website" },
      { src: "/images/projects/klinikya-2.jpg", alt: "Klinikya mobile web view" },
    ],
    links: [{ label: "Visit Website", href: "https://www.klinikya.com/", icon: "fa-solid fa-globe" }],
    tags: ["React Native", "REST API", "Healthcare"],
    caption: "Mobile App, Healthcare, Telemedicine",
    badge: "TR",
  },
  {
    slug: "goparent",
    name: "GoParent",
    categories: ["mobile"],
    period: "Sep 2020 - May 2021",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "Family",
    summary:
      "Platform for communication and management of children and their expenses for divorced or separated couples: shared parental tasks, custody calendar, expenses and parental agreements, focused on the well-being of the children. It connects parents with family professionals. Web portal on Azure plus iOS and Android apps.",
    role: "Mobile developer on the React Native app.",
    images: [
      { src: "/images/projects/goparent-1.jpg", alt: "GoParent mobile app and website screens (SAUFIK portfolio)" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/ca/app/goparent-family-app/id1570628410", icon: "fa-brands fa-apple" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.goparent.goparent", icon: "fa-brands fa-google-play" },
    ],
    tags: ["React Native", "Chat", "Firebase"],
    features: [
      "Custody calendar, shared expenses and parental agreements",
      "Secure, confidential communication between parents and professionals",
      "Professional dashboard for family interventions",
    ],
    caption: "Mobile App, Family, Co-parenting",
    badge: "2020",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "projul",
    name: "Projul",
    categories: ["mobile"],
    period: "Dates TBC",
    platform: "Web + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Construction",
    summary:
      "Construction management software: new leads are imported automatically, estimates are created in record time, invoices are generated automatically with actionable reports, documents sync to QuickBooks and job costing syncs automatically. A top-rated web and mobile product hosted on Azure.",
    role: "Mobile developer on the React Native app, as part of the SAUFIK team.",
    features: [
      "Estimates, invoices and QuickBooks sync",
      "Schedules, tasks, leads and time tracking",
      "Photos, markup and documents; job map",
    ],
    images: [{ src: "/images/projects/projul-1.jpg", alt: "Projul screens (SAUFIK portfolio)" }],
    tags: ["React Native", "Azure", "QuickBooks"],
    caption: "Mobile App, Construction",
    badge: "US",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "simplesafety",
    name: "Simple Safety",
    categories: ["mobile"],
    period: "Dates TBC",
    platform: "Web + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Construction safety",
    summary:
      "A complete solution for industries to document on-site safety accurately and efficiently, creating a stronger safety culture in the field and better communication back to the office. Reports, sign-ins and inspections arrive from job sites in real time. Hosted on Azure.",
    role: "Mobile developer on the React Native app, as part of the SAUFIK team.",
    features: [
      "Daily pre-task plans, toolbox talks and incident reports",
      "Job site inspection reporting with photos and timestamps",
      "Project and user management with dashboards",
    ],
    images: [{ src: "/images/projects/simplesafety-1.jpg", alt: "Simple Safety screens (SAUFIK portfolio)" }],
    tags: ["React Native", "Azure", "Reporting"],
    caption: "Mobile App, Construction Safety",
    badge: "US",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "guardianlms",
    name: "Guardian LMS",
    categories: ["mobile", "healthcare", "edtech"],
    period: "Dates TBC",
    platform: "Web + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Healthcare education",
    summary:
      "A platform for healthcare professionals to learn and further their education through courses, with test preparation for various medical professional exams. Hosted on AWS, with web, iOS and Android apps.",
    role: "Mobile developer on the React Native app, as part of the SAUFIK team.",
    features: [
      "Courses, categories and providers",
      "Student course evaluation and user progress",
      "Reports, donations and Stripe configuration",
    ],
    images: [{ src: "/images/projects/guardianlms-1.jpg", alt: "Guardian LMS screens (SAUFIK portfolio)" }],
    tags: ["React Native", "AWS", "Stripe"],
    caption: "Mobile App, Healthcare Education",
    badge: "LMS",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "reidhealth",
    name: "Reid Health",
    categories: ["mobile", "healthcare"],
    period: "Dates TBC",
    platform: "Web (SharePoint) + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Healthcare (USA)",
    summary:
      "Reid Health has offered medical services in the USA with nationally recognised quality and technology for over 100 years. The MyReid mobile app and SharePoint website offer MyChart integration, online appointments, schedules, find-a-location and more. Hosted on Azure.",
    role: "Mobile developer on the React Native app, as part of the SAUFIK team.",
    features: [
      "MyChart (Epic) login and integration",
      "Request appointments, pay bills, help and support",
      "Health services, preventive care, news and location finder",
    ],
    images: [{ src: "/images/projects/reidhealth-1.jpg", alt: "Reid Health screens (SAUFIK portfolio)" }],
    tags: ["React Native", "Azure", "SharePoint", "Epic MyChart"],
    caption: "Mobile App, Healthcare (USA)",
    badge: "US",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "palletpal",
    name: "PalletPal",
    categories: ["mobile"],
    period: "Dates TBC",
    platform: "Web + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Logistics",
    summary:
      "A solution that helps end-to-end digital freight forwarding businesses move cargo across borders fast and smoothly: modules for partners and experts, complete visibility across shipments, regular status updates, a central document database and insights to optimise the supply chain.",
    role: "Mobile developer on the React Native app, as part of the SAUFIK team.",
    features: [
      "Shipments, orders, delivery and purchase orders",
      "Warehouse and inventory per company",
      "Revenue analytics, reports and billing",
    ],
    images: [{ src: "/images/projects/palletpal-1.jpg", alt: "PalletPal screens (SAUFIK portfolio)" }],
    tags: ["React Native", "Logistics", "Dashboards"],
    caption: "Mobile App, Logistics",
    badge: "LOG",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "pinghub",
    name: "Pinghub",
    categories: ["mobile"],
    period: "Dates TBC",
    platform: "Web + iOS & Android",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Logistics",
    summary:
      "An online solution that lets people book a tracking service and monitor the tracking of goods and consignments, making logistics easier and hassle-free. Hosted on Azure, with web, iOS and Android apps.",
    role: "Mobile developer on the React Native app, as part of the SAUFIK team.",
    features: [
      "Consignment booking and live order tracking",
      "Driver and order management",
      "Customer dashboard with status updates",
    ],
    images: [{ src: "/images/projects/pinghub-1.jpg", alt: "Pinghub screens (SAUFIK portfolio)" }],
    tags: ["React Native", "Azure", "Tracking"],
    caption: "Mobile App, Logistics",
    badge: "LOG",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "leadperfection",
    name: "Lead Perfection",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Construction / CRM",
    summary:
      "State-of-the-art system for companies in the home remodelling and home services industries: CRM, call centre, business management, accounting and finance, all tailored to how remodelers sell and deliver jobs.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Prospects, marketing and sales pipeline",
      "Call centre with intelligent call automation",
      "Production tracking from sale to revenue, with reports",
    ],
    images: [{ src: "/images/projects/leadperfection-1.jpg", alt: "Lead Perfection web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server"],
    caption: "Web App, Construction / CRM",
    badge: "CRM",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "simplibuy",
    name: "Simplibuy",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "E-commerce / Medical supplies",
    summary:
      "Online marketplace where customers, retailers and manufacturers buy and sell medical products, with full shop and franchise management, PayPal and Stripe integration and reporting dashboards for every user type.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Product catalogue with 34 categories",
      "Shop / franchise management",
      "PayPal and Stripe payments, per-user dashboards",
    ],
    images: [{ src: "/images/projects/simplibuy-1.jpg", alt: "Simplibuy web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server"],
    caption: "Web App, E-commerce / Medical supplies",
    badge: "SHOP",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "creamsoda",
    name: "Cream Soda",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Project management",
    summary:
      "One place for all project communication: emails, Teams threads, discussions, tasks and shared documents consolidated so everyone assigned to a project works from a single source of truth.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Tasks, meetings and deals in one pipeline",
      "Subscription billing with free trial",
      "Progress dashboard for releases and deployments",
    ],
    images: [{ src: "/images/projects/creamsoda-1.jpg", alt: "Cream Soda web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Project management",
    badge: "PM",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "coursatik",
    name: "Coursatik LMS",
    categories: ["web","edtech"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "EdTech / SaaS",
    summary:
      "Complete solution for educators to sell courses online by creating their own school or learning centre in minutes, white-labelled on a custom domain.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Multi-lingual (English and Arabic)",
      "Online video classroom, results and certification",
      "Payments (Tap / Payzaty), staff management, student analytics",
    ],
    images: [{ src: "/images/projects/coursatik-1.jpg", alt: "Coursatik LMS web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, EdTech / SaaS",
    badge: "LMS",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "nexgen",
    name: "Nexgen Tutoring",
    categories: ["web","edtech"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "EdTech / Marketplace",
    summary:
      "Matchmaking marketplace that pairs students with tutors by course of interest. Tutors register and offer courses; students are enrolled with matched tutors based on their profile.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Tutor onboarding, profile review and approval",
      "Admin dashboard with revenue and enrolment reports",
      "Stripe payouts, gamification, subscriptions",
    ],
    images: [{ src: "/images/projects/nexgen-1.jpg", alt: "Nexgen Tutoring web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server"],
    caption: "Web App, EdTech / Marketplace",
    badge: "EDU",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "emr",
    name: "EMR",
    categories: ["web","healthcare"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Healthcare",
    summary:
      "Custom Electronic Medical Records system built from scratch on a scalable multi-tenant architecture, with sub-portals for patients, clinics and doctors.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Patient registration, history and appointments",
      "Clinic registration and management",
      "Doctor registration, schedules and availability",
    ],
    images: [{ src: "/images/projects/emr-1.jpg", alt: "EMR web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, Healthcare",
    badge: "EMR",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "gole",
    name: "Gole Solutions",
    categories: ["web","healthcare"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Healthcare",
    summary:
      "Diagnosis platform for enzyme, digestion and blood conditions. Patients take a free assessment and the platform recommends enzyme products that work for them.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Online health assessment and scheduling",
      "Product catalogue by condition",
      "Patient contact and messaging",
    ],
    images: [{ src: "/images/projects/gole-1.jpg", alt: "Gole Solutions web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Healthcare",
    badge: "RX",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "zitter",
    name: "Zitter",
    categories: ["web","healthcare"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Healthcare / Surveys",
    summary:
      "Medical survey platform for dynamically building complex surveys and exporting the results for analysis. Used by healthcare professionals to analyse patient data for diagnosis and reporting.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Dynamic survey builder",
      "Result export for medical analysis",
      "Patient reports",
    ],
    images: [{ src: "/images/projects/zitter-1.jpg", alt: "Zitter web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server"],
    caption: "Web App, Healthcare / Surveys",
    badge: "SRV",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "dentalondemand",
    name: "Dental On Demand",
    categories: ["web","healthcare"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Healthcare / Staffing",
    summary:
      "Dental staffing solution that also offers software training and continuing education for the dental field. Practices request staff, candidates apply with a resume, and both sides log in to manage requests.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Staff request form for practices",
      "Candidate applications with resume upload",
      "Login portal for practices and staff",
    ],
    images: [{ src: "/images/projects/dentalondemand-1.jpg", alt: "Dental On Demand web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server"],
    caption: "Web App, Healthcare / Staffing",
    badge: "DDS",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "compliancestudio",
    name: "Compliance Studio",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Finance",
    summary:
      "Financial online service that forecasts loan assessments and other calculations for lenders and vendors, presenting complex financial calculators in a way customers can understand.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Loan analysis, discount points and APR verification",
      "Scenario and template repositories",
      "REST API for servicers, investors and regulators",
    ],
    images: [{ src: "/images/projects/compliancestudio-1.jpg", alt: "Compliance Studio web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Finance",
    badge: "FIN",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "experisphere",
    name: "Experisphere",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Finance",
    summary:
      "Platform that lets multiple companies share financial information on their own terms, automating integration processes with their partners in real time.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Customer and solution management",
      "Master-file uploads and validation",
      "Real-time partner integrations",
    ],
    images: [{ src: "/images/projects/experisphere-1.jpg", alt: "Experisphere web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Finance",
    badge: "FIN",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "avd",
    name: "AVD (AV Distribution)",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Manufacturing / ERP",
    summary:
      "AV Distribution A/S supplies IT and AV equipment to retailers, businesses and industry across Europe. Built on Microsoft Business Central with custom plugins and automations, plus a dealer web shop.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Microsoft Business Central customisations",
      "Dealer / private / public storefronts",
      "Product configurator and catalogues",
    ],
    images: [{ src: "/images/projects/avd-1.jpg", alt: "AVD (AV Distribution) web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server"],
    caption: "Web App, Manufacturing / ERP",
    badge: "ERP",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "emetals",
    name: "E-Metals",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Manufacturing / Marketplace",
    summary:
      "Online marketplace where manufacturers and service providers trade steel goods with financing from banks and other institutions, bringing the industry's business practices into the digital world.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Onboarding, locations and support channels",
      "E-commerce orders with dispute handling",
      "Industry news, trends and supply/demand dashboard",
    ],
    images: [{ src: "/images/projects/emetals-1.jpg", alt: "E-Metals web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, Manufacturing / Marketplace",
    badge: "B2B",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "anvizent",
    name: "Anvizent",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "ERP / Process automation",
    summary:
      "Self-service data engineering solution that lets analysts connect, process and transform data without data engineers. A guided interface lets them configure business rules and formulas on their own.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Guided analyst interface",
      "Data engineering abstraction and warehouse automation",
      "100+ pre-built dashboards, go-live in three weeks",
    ],
    images: [{ src: "/images/projects/anvizent-1.jpg", alt: "Anvizent web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, ERP / Process automation",
    badge: "DATA",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "ezwayhouses",
    name: "EzWay Houses",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Real estate",
    summary:
      "Complete property management solution: properties, rentals, lenders, mortgages and company management with Zillow integration, plus a public site where listed properties are configured from the admin dashboard.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Property, rental, lender and mortgage modules",
      "Zillow integration",
      "Public listings site driven by the admin dashboard",
    ],
    images: [{ src: "/images/projects/ezwayhouses-1.jpg", alt: "EzWay Houses web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, Real estate",
    badge: "RE",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "showoff",
    name: "ShowOff",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Real estate / Interior design",
    summary:
      "Real estate solution for remodelling a property. Architects and interior designers use it to work with clients and property owners, with a recommendation engine that matches decor to the client's style.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Personality-based style assessment",
      "Home design and virtual staging",
      "Agent and affiliate portals",
    ],
    images: [{ src: "/images/projects/showoff-1.jpg", alt: "ShowOff web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Real estate / Interior design",
    badge: "RE",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "fynd",
    name: "Fynd",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Recruitment / Community",
    summary:
      "Invite-only platform where startup communities create live audio sessions to discuss agendas and goals. Members create sessions, and bookings are created when users apply to join.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Live audio rooms with moderators and listeners",
      "Session booking requests and approvals",
      "Invite-only member community",
    ],
    images: [{ src: "/images/projects/fynd-1.jpg", alt: "Fynd web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, Recruitment / Community",
    badge: "HR",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "nectrus",
    name: "Nectrus",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Recruitment",
    summary:
      "Custom job portal for candidates and employers with an operator CRM for managing users and admin settings. Employers post and manage jobs and review applicants; candidates build profiles, apply and connect with employers.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Employer and candidate dashboards",
      "Projects, team invites and credit purchases",
      "Connection requests and messaging",
    ],
    images: [{ src: "/images/projects/nectrus-1.jpg", alt: "Nectrus web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, Recruitment",
    badge: "HR",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "voicy",
    name: "Voicy",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Social media",
    summary:
      "Social platform for artists to share and sell voices, memes and music. Every user has a dashboard with stats and reporting.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Soundboards, trending and weekly charts",
      "Categories, leaderboard and uploads",
      "Creator stats and reporting",
    ],
    images: [{ src: "/images/projects/voicy-1.jpg", alt: "Voicy web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Social media",
    badge: "SOC",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "sonnetcrm",
    name: "Sonnet CRM",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Telecom",
    summary:
      "CRM for a telecom operator covering customers, product offerings, billing and finance, with strong security and real-time reporting.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Individual and corporate customer portals",
      "Campaigns, devices and online transactions",
      "Real-time reporting",
    ],
    images: [{ src: "/images/projects/sonnetcrm-1.jpg", alt: "Sonnet CRM web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Telecom",
    badge: "TEL",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "travelgny",
    name: "TravelGny",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Travel and tourism",
    summary:
      "Platform where tour operators, travel agents and tourists meet in one place. Operators publish tours through their agents and tourists pick destinations without the hassle.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Package themes and destination search",
      "Travel services by location (cabs, insurance, rentals)",
      "Free business listings for agents",
    ],
    images: [{ src: "/images/projects/travelgny-1.jpg", alt: "TravelGny web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","AWS"],
    caption: "Web App, Travel and tourism",
    badge: "TRV",
  },
  {
    // TODO(Ouneeb): confirm dates and your exact role on this SAUFIK project
    slug: "dineconnect",
    name: "Dine Connect",
    categories: ["web"],
    period: "Dates TBC",
    platform: "Web",
    platformIcon: "fa-solid fa-globe",
    domain: "Hospitality / SaaS",
    summary:
      "Multi-tenant SaaS restaurant management system: placing and tracking orders, menus, staff and user management with roles and privileges, plus sales, revenue and expense reporting.",
    role: "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team.",
    features: [
      "Order placement and tracking",
      "Menus, staff and role-based users",
      "Sales, revenue and expense reports",
    ],
    images: [{ src: "/images/projects/dineconnect-1.jpg", alt: "Dine Connect web screens (SAUFIK portfolio)" }],
    tags: [".NET Core","Angular","SQL Server","Azure"],
    caption: "Web App, Hospitality / SaaS",
    badge: "F&B",
  },
  {
    // TODO(Ouneeb): add store / web links once published
    slug: "festive",
    name: "Festive",
    categories: ["mobile", "fullstack"],
    period: "Jan 2025 - Nov 2025",
    platform: "iOS & Android + Web Portal",
    platformIcon: "fa-solid fa-layer-group",
    domain: "Event discovery and management",
    summary:
      "Event discovery and management platform: an Expo app for iOS and Android and a React web portal, built on one shared REST API. People discover and book events, and organisers manage them and track attendees. Screens shown are from the Figma design.",
    role: "Solo developer. Took the Expo app and the React web portal from Figma to production and owned the architecture and API design, using AI-assisted development (Claude Code) to speed up implementation.",
    features: [
      "Event discovery and booking with dynamic filters, venue maps and media galleries",
      "Organiser dashboard with attendee tracking and analytics",
      "Stripe ticketing with receipts and booking history",
      "One shared REST API layer serving both the mobile app and the web portal",
    ],
    images: [
      { src: "/images/projects/festive-1.jpg", alt: "Festive splash, login and home screens" },
      { src: "/images/projects/festive-2.jpg", alt: "Festive search, vendor and product screens" },
      { src: "/images/projects/festive-3.jpg", alt: "Festive cart, checkout and confirmation screens" },
      { src: "/images/projects/festive-4.jpg", alt: "Festive chat and favourites screens" },
      { src: "/images/projects/festive-5.jpg", alt: "Festive vendor dashboard screens" },
    ],
    links: [{ label: "Figma design", href: "https://www.figma.com/design/83WKk958Xv25guYF6fb4MN/Festiv--New-?node-id=0-1", icon: "fa-brands fa-figma", secondary: true }],
    tags: ["React Native", "Expo", "React", "Stripe", "REST API"],
    caption: "Mobile App, Web Portal, REST API",
    badge: "FS",
  },
  {
    // TODO(Ouneeb): confirm start date and your exact role
    slug: "dailydeen",
    name: "Daily Deen",
    categories: ["mobile"],
    period: "2026 (released Sep 2026)",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "Lifestyle (Denmark)",
    summary:
      "Danish-language Islamic companion app: Hijri calendar, prayer times and prayer tracker, Qibla compass, daily reflections, Quran reading and audio, quizzes for children and adults, flashcards for the 99 names of Allah, audiobooks and an imam Q&A. A Deen+ subscription unlocks the premium content.",
    role: "Mobile developer. Built the React Native app for iOS and Android from the Figma design, including in-app subscriptions and audio playback, and shipped it to both stores.",
    features: [
      "Hijri date, daily prayer times with a prayer (Bede) tracker and Dhikr tracker",
      "Qibla compass, Wudu, prayer and Dua guides, the five pillars and six articles of faith",
      "Quran: listen, read and learn; audiobooks with an in-app player",
      "Quizzes on several levels (multiple choice, fill the blanks, drag and match, true or false) and flashcards",
      "Deen+ monthly / yearly subscription with free trial, imam booking and Q&A form",
    ],
    images: [
      { src: "/images/projects/dailydeen-1.jpg", alt: "Daily Deen splash, home and prayer tracker screens" },
      { src: "/images/projects/dailydeen-2.jpg", alt: "Daily Deen Quran, audiobooks and audio player screens" },
      { src: "/images/projects/dailydeen-3.jpg", alt: "Daily Deen quiz screens" },
      { src: "/images/projects/dailydeen-4.jpg", alt: "Daily Deen flashcards, hadith and Q&A screens" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/dk/app/daily-deen/id6801622303", icon: "fa-brands fa-apple" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.dailydeen.mobileapp", icon: "fa-brands fa-google-play" },
      { label: "Website", href: "https://www.dailydeen.dk/", icon: "fa-solid fa-globe", secondary: true },
      { label: "Figma design", href: "https://www.figma.com/design/8gaTdceTDESJc6YMQKAIp8/Daily-Deen?node-id=0-1", icon: "fa-brands fa-figma", secondary: true },
    ],
    tags: ["React Native", "In-app Subscriptions", "Audio", "Push Notifications"],
    caption: "Mobile App, Lifestyle",
    badge: "DK",
  },
  {
    // TODO(Ouneeb): add description, dates, stack, links and screenshots
    slug: "loanlyledger",
    name: "Loanly Ledger",
    categories: ["mobile"],
    period: "Dates TBC",
    platform: "iOS & Android",
    platformIcon: "fa-solid fa-mobile-screen-button",
    domain: "Finance",
    summary:
      "Personal loan and ledger tracking app. (Short description to be added: track money lent and borrowed, reminders, reports.)",
    role: "Mobile developer.",
    images: [
      { src: "/images/projects/loanlyledger-1.svg", alt: "Loanly Ledger placeholder" },
      { src: "/images/projects/loanlyledger-2.svg", alt: "Loanly Ledger placeholder" },
    ],
    tags: ["React Native"],
    caption: "Mobile App, Finance",
    draft: true,
  },
];

export const portfolioFilters = [
  { key: "all", label: "All projects" },
  { key: "mobile", label: "Mobile Apps" },
  { key: "web", label: "Web Apps" },
  { key: "fullstack", label: "Full Stack" },
  { key: "healthcare", label: "Healthcare" },
  { key: "edtech", label: "EdTech" },
] as const;
