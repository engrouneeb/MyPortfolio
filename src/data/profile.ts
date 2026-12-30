export const profile = {
  name: "Ouneeb Ur Rehman",
  firstName: "Ouneeb",
  title: "Software Engineer",
  tagline:
    "Senior Mobile Developer (React Native & Android) and Full Stack Developer (.NET + Angular) with 7+ years of experience shipping apps to the App Store and Google Play.",
  email: "engrouneeb1994@gmail.com",
  phone: "+92 314 9148480",
  phoneHref: "tel:+923149148480",
  whatsapp: "https://wa.me/923149148480",
  location: "Islamabad, Pakistan",
  mapCenter: [33.6844, 73.0479] as [number, number],
  // TODO(Ouneeb): replace with a new CV that does not contain CNIC / date of birth
  resumeUrl: "/Ouneeb_CV.pdf",
  // Contact form endpoint (FormSubmit). First submission sends an activation email.
  formEndpoint: "https://formsubmit.co/ajax/engrouneeb1994@gmail.com",
  socials: [
    { label: "LinkedIn", icon: "fa-brands fa-linkedin-in", href: "https://www.linkedin.com/in/ouneeb-ur-rehman-b68445167/" },
    { label: "GitHub", icon: "fa-brands fa-github", href: "https://github.com/engrouneeb" },
    { label: "Stack Overflow", icon: "fa-brands fa-stack-overflow", href: "https://stackoverflow.com/users/11894669/ouneeb-ur-rehman" },
    { label: "Twitter", icon: "fa-brands fa-twitter", href: "https://twitter.com/OuneebR" },
  ],
  nav: [
    { label: "Home", href: "/", icon: "fa-solid fa-house" },
    { label: "Projects", href: "/projects/", icon: "fa-solid fa-mobile-screen-button" },
    { label: "Portfolio", href: "/portfolio/", icon: "fa-solid fa-briefcase" },
    { label: "About", href: "/about/", icon: "fa-solid fa-user" },
    { label: "Contact", href: "/contact/", icon: "fa-solid fa-envelope" },
  ],
  pageTitles: {
    "/": "Home",
    "/projects/": "Projects",
    "/portfolio/": "Portfolio",
    "/about/": "About",
    "/contact/": "Contact",
  } as Record<string, string>,
  // TODO(Ouneeb): confirm these numbers
  stats: [
    { icon: "fa-solid fa-business-time", value: 7, label: "Years of experience" },
    { icon: "fa-solid fa-mobile-screen-button", value: 15, label: "Apps published" },
    { icon: "fa-brands fa-stack-overflow", value: 350, label: "Stack Overflow reputation" },
  ],
};

export const heroSlides = [
  {
    bg: "/images/bg/hero-1.jpg",
    kicker: "Welcome to my portfolio",
    title: ["Ouneeb Ur Rehman", "Software Engineer"],
    text: "Senior Mobile Developer (React Native & Android) and Full Stack Developer (.NET + Angular) with 7+ years of experience shipping apps to the App Store and Google Play.",
    cta: { label: "Learn More", href: "/about/" },
  },
  {
    bg: "/images/bg/slide-mobile.jpg",
    kicker: "Mobile Apps",
    title: ["Apps used by", "real people, every day"],
    text: "From EdTech to healthcare: Calimatic LMS, Sciensus InTouch, Guardian MD, GoParent and more, all live on both stores.",
    cta: { label: "View Projects", href: "/projects/" },
  },
  {
    bg: "/images/bg/slide-fullstack.jpg",
    kicker: "Full Stack",
    title: ["Mobile app, Web API", "& Admin Portal"],
    text: "End-to-end products with REST APIs, web portals and React Native apps, like CPR Enroll (.NET + Angular) and Festive (Expo + React).",
    cta: { label: "View Portfolio", href: "/portfolio/" },
  },
  {
    bg: "/images/bg/slide-contact.jpg",
    kicker: "Let's talk",
    title: ["Have an idea?", "Let's build it together"],
    text: "Open to freelance projects and full-time roles. Reach out and let's discuss what you need.",
    cta: { label: "Contact Me", href: "/contact/" },
  },
];

export const services = [
  {
    id: "mobile",
    icon: "fa-solid fa-mobile-screen-button",
    name: "Mobile App Development",
    image: "/images/projects/calimatic-1.jpg",
    points: ["React Native (JavaScript / TypeScript)", "Android native (Java)", "App Store & Google Play releases", "White-label / multi-brand builds"],
    text: [
      "Cross-platform apps built with React Native, plus native Android when it is the right tool. I take an app from idea to store listing: architecture, UI, API integration, push notifications, testing and release.",
      "I have white-labelled one product into five branded apps, so I know how to keep a codebase maintainable while it ships to many clients.",
    ],
    link: { label: "See mobile projects +", href: "/projects/" },
  },
  {
    id: "fullstack",
    icon: "fa-solid fa-layer-group",
    name: "Full Stack Web",
    image: "/images/projects/cprenroll-1.jpg",
    points: ["ASP.NET Core / C# Web APIs", "Angular + TypeScript front ends", "SQL Server / MySQL", "HTML / CSS / Bootstrap"],
    text: [
      "As a freelancer I deliver complete web products: a .NET backend, an Angular front end and the database behind them, deployed and documented.",
      "CPR Enroll and Festive are examples where I owned the mobile app, the API and the web portal together.",
    ],
    link: { label: "See full stack work +", href: "/portfolio/" },
  },
  {
    id: "api",
    icon: "fa-solid fa-server",
    name: "APIs & Admin Portals",
    image: "/images/projects/festive-5.jpg",
    points: ["REST API design & integration", "Role-based admin dashboards", "Reporting & analytics screens", "Authentication & security"],
    text: [
      "Every app needs a control room. I build the admin portals that let a business manage users, content, roles and reports, backed by clean REST APIs the mobile apps consume.",
      "Experience with multi-role systems such as clinics, physicians and staff (Guardian MD) and students, parents, instructors and admins (Calimatic LMS).",
    ],
    link: { label: "See projects +", href: "/projects/" },
  },
  {
    id: "realtime",
    icon: "fa-solid fa-bolt",
    name: "Realtime & Integrations",
    image: "/images/projects/festive-4.jpg",
    points: ["Chat, push notifications, VoIP", "Agora audio / video calling", "Firebase Realtime DB, Functions, Storage", "Third-party SDK integration"],
    text: [
      "Video group calls, live chat, delivery tracking notifications and realtime data are the features users remember. I have built them with Agora, Firebase and custom socket backends.",
      "I also integrate the third-party services an app needs: payments, maps, analytics, authentication and more.",
    ],
    link: { label: "Discuss your idea +", href: "/contact/" },
  },
];
