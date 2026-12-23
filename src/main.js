import "./style.css";
import sunIcon from "lucide-static/icons/sun.svg?raw";
import moonIcon from "lucide-static/icons/moon.svg?raw";
import monitorIcon from "lucide-static/icons/monitor.svg?raw";
import profileImage from "../img/profile.webp?url";
const themeIcons = {
  light: sunIcon,
  dark: moonIcon,
  system: monitorIcon,
};

const splitWords = (text) =>
  text
    .split(" ")
    .map((word, index) => `<span class="word" style="--i:${index}">${word}</span>`)
    .join(" ");

const projects = [
  {
    name: "ALAT by Wema",
    group: "finance",
    category: "Mobile banking and platform modernization",
    description:
      "Led the move from a legacy Xamarin app to native Swift and UIKit, establishing reusable architecture and engineering standards. Helped pioneer an AI voice-banking feature in West Africa, alongside work across cards, FX, savings, analytics, and personalization.",
    stat: "99%+",
    impact: "App stability improved from about 80% to over 99%",
    stack: [
      "Swift",
      "UIKit",
      "Xamarin",
      "C#",
      "AVFoundation",
      "gRPC",
      "ML Kit",
    ],
    color: "green",
    visual: "banking",
  },
  {
    name: "VillageSquare",
    group: "social",
    category: "Real-time audio and video",
    description:
      "Built the core audio-room experience with AVFoundation and AVKit, then developed a custom WebSocket layer for resilient live communication.",
    stat: "40%+",
    impact: "40%+ higher engagement",
    stack: ["Swift", "AVFoundation", "AVKit", "WebSocket", "HLS"],
    color: "blue",
    visual: "waveform",
    href: "https://apps.apple.com/ng/app/villagesquare/id6746132330",
    linkLabel: "View on the App Store",
  },
  {
    name: "Publicly",
    group: "social",
    category: "Social platform",
    description:
      "Building a rich-media social product, from its original UIKit foundations to a SwiftUI rebuild with a clear, maintainable app architecture.",
    impact: "SwiftUI rebuild in progress",
    stack: ["SwiftUI", "UIKit", "MVVM", "Realm", "Notifications"],
    color: "coral",
    visual: "feed",
    href: "https://apps.apple.com/ng/app/publicly/id6504997806",
    linkLabel: "View on the App Store",
  },
  {
    name: "SwiftMoney",
    group: "finance",
    category: "Digital finance",
    description:
      "Delivered secure KYC flows, payments, credit features, and document processing for a consumer finance app and its business counterpart.",
    stat: "99%+",
    impact: "99%+ crash-free sessions",
    stack: ["Swift", "UIKit", "Core Image", "PDFKit", "Payments"],
    color: "green",
    visual: "receipt",
    href: "https://apps.apple.com/ng/app/swift-money/id6443892373",
    linkLabel: "View on the App Store",
  },
  {
    name: "Christ Faith Tabernacle",
    group: "community",
    category: "Frontendlabs project",
    description:
      "A church application built using SwiftUI and Kotlin Multiplatform (KMM).",
    stack: ["SwiftUI", "KMM"],
    color: "coral",
    visual: "faith",
    href: "https://apps.apple.com/ng/app/christ-faith-tabernacle/id1602990152",
    linkLabel: "View on the App Store",
  },
  {
    name: "GIGM",
    group: "mobility",
    category: "Mobility and enterprise",
    description:
      "Led a three-engineer team rebuilding the passenger app, and shipped a separate corporate experience for travel, billing, and fleet operations.",
    stat: "99%+",
    impact: "99%+ crash-free sessions",
    stack: ["Swift", "MVVM-C", "Payments", "MapKit", "Realm"],
    color: "blue",
    visual: "route",
    href: "https://apps.apple.com/ng/app/gig-mobility/id1154045195",
    linkLabel: "View passenger app",
  },
];

const roles = [
  {
    company: "ALAT by Wema",
    role: "Lead iOS Developer",
    dates: "Aug 2024 - Present",
    detail:
      "Leading iOS architecture and delivery. Migrated the legacy Xamarin app to native Swift and UIKit, improving app stability from about 80% to over 99%.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/alat/id1222853161",
        label: "ALAT",
      },
      {
        href: "https://apps.apple.com/ng/app/alat-xplore/id6478937055",
        label: "ALAT Xplore",
      },
      {
        href: "https://apps.apple.com/ng/app/alat-for-business/id1445132693",
        label: "ALAT for Business",
      },
    ],
  },
  {
    company: "PubliclyMe",
    role: "Lead Mobile Developer",
    dates: "Mar 2024 - Oct 2024",
    detail:
      "Built the iOS app from the ground up and improved launch time by 30% through focused performance work.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/publicly/id6504997806",
        label: "Publicly",
      },
    ],
  },
  {
    company: "PubliclyMe",
    role: "Lead Mobile Developer, Contract",
    dates: "Mar 2025 - Present",
    detail:
      "Leading the SwiftUI rebuild, setting architecture and engineering standards, and partnering with product and backend teams.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/publicly/id6504997806",
        label: "Publicly",
      },
    ],
  },
  {
    company: "VillageSquare",
    role: "Lead iOS Developer, Contract",
    dates: "Nov 2024 - Mar 2025",
    detail:
      "Owned audio rooms, messaging, live streaming, and the reliability work behind real-time features.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/villagesquare/id6746132330",
        label: "VillageSquare",
      },
    ],
  },
  {
    company: "FCMB",
    role: "Senior iOS Engineer, Contract",
    dates: "Mar 2024 - Aug 2024",
    detail:
      "Contributed code improvements, conducted code reviews, and helped improve the app architecture.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/fcmb-mobile/id1444638628",
        label: "FCMB Mobile",
      },
    ],
  },
  {
    company: "Pastel",
    role: "Senior iOS Developer",
    dates: "Feb 2023 - Nov 2023",
    detail:
      "Built financial product features across SwiftMoney and SwiftMoney Business, including KYC, payment flows, and document generation.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/swift-money/id6443892373",
        label: "SwiftMoney",
      },
      {
        href: "https://apps.apple.com/ng/app/swiftmoney-business/id1604786000",
        label: "SwiftMoney Business",
      },
      {
        href: "https://apps.apple.com/ng/app/swift-receipt/id6446998340",
        label: "Swift Receipt",
      },
    ],
  },
  {
    company: "Frontendlabs Ltd",
    role: "Senior iOS Developer, Contract",
    dates: "Jan 2023 - Sep 2023",
    detail:
      "Built a travel and tours app and the CFT church app, helped integrate KMM across iOS and Android apps, raised XCTest coverage from 40% to 80%, and mentored junior engineers.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/christ-faith-tabernacle/id1602990152",
        label: "CFT church app",
      },
    ],
  },
  {
    company: "GIGM",
    role: "Lead Mobile Developer, iOS",
    dates: "Dec 2021 - Feb 2023",
    detail:
      "Led a team of three iOS engineers and delivered passenger and corporate mobility applications.",
    links: [
      {
        href: "https://apps.apple.com/ng/app/gig-mobility/id1154045195",
        label: "GIGM passenger app",
      },
      {
        href: "https://apps.apple.com/ng/app/gigm-ep/id1553026252",
        label: "GIGM EP",
      },
    ],
  },
  {
    company: "Co.Lab",
    role: "iOS Developer",
    dates: "Sep 2021 - Nov 2021",
    detail:
      "Built Axio, a location-based activity partner app, from concept through App Store submission.",
  },
  {
    company: "Atom Technologies",
    role: "Software Engineer",
    dates: "Apr 2019 - Dec 2021",
    detail:
      "Developed and maintained iOS applications, focusing on UIKit, performance, and thoughtful implementation.",
  },
  {
    company: "Auptsoft Technologies",
    role: "Software Engineer",
    dates: "Nov 2018 - Apr 2019",
    detail:
      "Contributed to an inventory management product, including its iOS client and data synchronization.",
  },
];

const personalApps = [
  {
    name: "Versal",
    group: "personal",
    category: "Faith-based Bible app",
    description:
      "A free, offline Bible app that suggests verses for how you feel, with a journal, sermon notes, prayers and daily reading. Available on the App Store, with Android coming to Google Play.",
    stack: ["SwiftUI", "SwiftData", "CloudKit", "WidgetKit", "Core ML", "Kotlin"],
    color: "green",
    visual: "faith",
    artLabel: "VERSAL / BIBLE",
    href: "https://versal.emmanuelomokagbo.com/",
    linkLabel: "Visit Versal",
  },
];

const renderProject = (project) => `
  <article class="project-row project-row--${project.color}" data-group="${project.group}" data-reveal>
    <div class="project-art project-art--${project.visual}" aria-hidden="true">
      ${project.visual === "waveform" ? '<div class="waveform"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="art-caption">LIVE AUDIO</span>' : ""}
      ${project.visual === "feed" ? '<div class="feed-window"><span class="feed-dot"></span><span class="feed-line feed-line--long"></span><span class="feed-line"></span><span class="feed-image"></span><span class="feed-line feed-line--short"></span></div><span class="art-caption">SOCIAL / MEDIA</span>' : ""}
      ${project.visual === "receipt" ? '<div class="receipt-window"><span class="receipt-brand">SWIFTMONEY</span><span class="receipt-rule"></span><span class="receipt-line"></span><span class="receipt-line receipt-line--short"></span><span class="receipt-rule"></span><span class="receipt-total"></span></div><span class="art-caption">SECURE FINANCE</span>' : ""}
      ${project.visual === "route" ? '<div class="route-window"><span class="route-pin route-pin--start"></span><span class="route-path"></span><span class="route-pin route-pin--end"></span></div><span class="art-caption">MOBILITY / IOS</span>' : ""}
      ${project.visual === "banking" ? '<div class="banking-window"><div class="banking-head"><span></span><i></i></div><div class="banking-balance"></div><div class="banking-subline"></div><div class="banking-actions"><i></i><i></i><i></i></div><div class="banking-row"></div><div class="banking-row banking-row--short"></div></div><span class="art-caption">ALAT / DIGITAL BANKING</span>' : ""}
      ${project.visual === "faith" ? '<div class="faith-window"><span class="faith-emblem"></span><span class="faith-title"></span><span class="faith-line"></span><span class="faith-panel"></span></div><span class="art-caption">' + (project.artLabel ?? "CHRIST FAITH TABERNACLE") + '</span>' : ""}
    </div>
    <div class="project-copy">
      <p class="eyebrow">${project.category}</p>
      <h3>${project.name}</h3>
      ${project.stat ? `<p class="project-stat" data-value="${project.stat}" aria-hidden="true">${project.stat}</p>` : ""}
      <p class="project-description">${project.description}</p>
      ${project.impact ? `<p class="project-impact">${project.impact}</p>` : ""}
      <ul class="tag-list" aria-label="Technologies used">${project.stack.map((item) => `<li>${item}</li>`).join("")}</ul>
      ${project.href ? `<a class="text-link" href="${project.href}" target="_blank" rel="noreferrer">${project.linkLabel}<span aria-hidden="true"> ↗</span></a>` : ""}
    </div>
  </article>
`;

const projectMarkup = projects.map(renderProject).join("");
const personalMarkup = personalApps.map(renderProject).join("");

const renderRole = (role) => `
  <article class="role-row" data-reveal>
    <div class="role-date">${role.dates}</div>
    <div class="role-main">
      <h3>${role.company}</h3>
      <p class="role-title">${role.role}</p>
      <p class="role-detail">${role.detail}</p>
      ${role.links ? `<div class="role-links">${role.links.map((link) => `<a class="text-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label}<span aria-hidden="true"> ↗</span></a>`).join("")}</div>` : ""}
    </div>
  </article>
`;

const isContractRole = (role) => role.role.includes("Contract");
const fullTimeMarkup = roles.filter((role) => !isContractRole(role)).map(renderRole).join("");
const contractMarkup = roles.filter(isContractRole).map(renderRole).join("");

document.querySelector("#app").innerHTML = `
  <header class="site-header">
    <a class="wordmark" href="#top" aria-label="Emmanuel Omokagbo, home"><span class="wordmark-mark">EO</span><span>Emmanuel Omokagbo</span></a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-nav"><span></span><span></span></button>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      <a href="#work">Selected work</a>
      <a href="#apps">Personal apps</a>
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
      <div class="theme-control">
        <button class="theme-trigger" type="button" aria-label="Color theme: System" aria-expanded="false" aria-controls="theme-options">
          <span class="theme-trigger-icon" aria-hidden="true"></span>
        </button>
        <div class="theme-popover" id="theme-options" role="group" aria-label="Choose a color theme" hidden>
          <button class="theme-option" type="button" data-theme-choice="light" aria-pressed="false"><span class="theme-option-icon" aria-hidden="true">${sunIcon}</span><span>Light</span></button>
          <button class="theme-option" type="button" data-theme-choice="dark" aria-pressed="false"><span class="theme-option-icon" aria-hidden="true">${moonIcon}</span><span>Dark</span></button>
          <button class="theme-option" type="button" data-theme-choice="system" aria-pressed="false"><span class="theme-option-icon" aria-hidden="true">${monitorIcon}</span><span>System</span></button>
        </div>
      </div>
      <a class="nav-contact" href="mailto:emmanuel.omokagbo@gmail.com">Get in touch</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero page-shell" aria-labelledby="hero-title">
      <div class="hero-copy" data-reveal>
        <p class="availability"><span class="availability-dot"></span> Senior iOS Engineer</p>
        <h1 id="hero-title" class="hero-title">${splitWords("Building iOS products for the moments that matter.")}</h1>
        <p class="hero-intro">I'm Emmanuel, a mobile engineer and technical lead. I turn complex product ideas into dependable, human-feeling experiences for Apple platforms.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#work">Explore selected work</a>
          <a class="button button-secondary" href="mailto:emmanuel.omokagbo@gmail.com">Email me</a>
        </div>
        <p class="hero-footnote">Swift, UIKit, SwiftUI and the systems that make them work.</p>
      </div>
      <div class="hero-portrait" data-reveal>
        <div class="portrait-frame"><img src="${profileImage}" alt="Portrait of Emmanuel Omokagbo" fetchpriority="high" /></div>
        <div class="portrait-note"><span>Engineering since</span><strong>2018</strong><span>From first commit to App Store</span></div>
        <div class="portrait-index" aria-hidden="true">EO / 26</div>
      </div>
      <div class="hero-rule" aria-hidden="true"></div>
      <div class="hero-bottom"><span>Remote</span><span>Working across borders</span></div>
    </section>

    <section class="proof-strip" aria-label="Areas of expertise">
      <div class="page-shell proof-inner"><span>Engineering Leadership</span><span>Native iOS</span><span>Product Architecture</span><span>Real-Time Media</span></div>
    </section>

    <section class="work-section page-shell section-space" id="work" aria-labelledby="work-title">
      <div class="section-heading" data-reveal>
        <p class="eyebrow"><span class="section-num" aria-hidden="true">01</span>Selected work</p>
        <h2 id="work-title">Products built to do real work.</h2>
        <p class="section-intro">A selection of mobile products across social, finance, and mobility. My role spans architecture, implementation, and the details that make an app feel dependable.</p>
      </div>
      <div class="filter-bar" role="group" aria-label="Filter projects" data-reveal>
        <button type="button" class="filter-btn" data-filter="all" aria-pressed="true">All</button>
        <button type="button" class="filter-btn" data-filter="finance" aria-pressed="false">Finance</button>
        <button type="button" class="filter-btn" data-filter="social" aria-pressed="false">Social</button>
        <button type="button" class="filter-btn" data-filter="mobility" aria-pressed="false">Mobility</button>
        <button type="button" class="filter-btn" data-filter="community" aria-pressed="false">Community</button>
      </div>
      <div class="project-list">${projectMarkup}</div>
    </section>

    <section class="work-section page-shell section-space" id="apps" aria-labelledby="apps-title">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">Personal apps</p>
        <h2 id="apps-title">Apps I build on my own.</h2>
        <p class="section-intro">Products I design, build and publish myself, outside of my day job.</p>
      </div>
      <div class="project-list">${personalMarkup}</div>
    </section>

    <section class="about-section section-space" id="about" aria-labelledby="about-title">
      <div class="page-shell about-grid">
        <div class="about-heading" data-reveal>
          <p class="eyebrow"><span class="section-num" aria-hidden="true">02</span>How I work</p>
          <h2 id="about-title">Good engineering should feel invisible.</h2>
        </div>
        <div class="about-copy" data-reveal>
          <p class="about-lede">The best mobile work is equal parts clear architecture and care for the person holding the phone.</p>
          <p>I build native iOS products with Swift, UIKit, and SwiftUI, from architecture and migration through release. I also bring hands-on experience across cross-platform mobile tools and Python/FastAPI services, which helps me make practical technology decisions across a product's lifecycle.</p>
          <p>As a lead, I set direction without losing touch with the implementation. I work closely with product, design, and backend teams, and enjoy helping engineers do their best work.</p>
          <div class="education"><span class="eyebrow">Education</span><p>B.Eng. Electrical / Electronic Engineering<br />University of Benin</p></div>
        </div>
      </div>
      <div class="page-shell skills-block" data-reveal>
        <p class="eyebrow">Tools and practice</p>
        <div class="skill-group">
          <h3 class="skills-heading">Core iOS</h3>
          <div class="skills-list"><span>Swift</span><span>SwiftUI</span><span>UIKit</span><span>Combine</span><span>Swift Concurrency</span><span>AVFoundation</span><span>Core Data</span><span>Realm</span><span>URLSession</span><span>WebSocket</span><span>XCTest</span><span>MVVM-C</span><span>Clean Architecture</span><span>Fastlane</span></div>
        </div>
        <div class="skill-group skill-group--secondary">
          <h3 class="skills-heading">Also experienced with</h3>
          <div class="skills-list skills-list--secondary"><span>Flutter</span><span>Dart</span><span>KMM</span><span>Kotlin</span><span>Xamarin</span><span>C#</span><span>Objective-C</span><span>React Native</span><span>JavaScript</span><span>Python</span><span>FastAPI</span></div>
        </div>
      </div>
      <div class="page-shell process-block" data-reveal>
        <p class="eyebrow">Process</p>
        <ol class="process-steps">
          <li><span class="process-num">01</span><h3>Understand</h3><p>Clarify the product goal, constraints, and the people using it, with product and design.</p></li>
          <li><span class="process-num">02</span><h3>Architect</h3><p>Set module boundaries and engineering standards before the first screen is built.</p></li>
          <li><span class="process-num">03</span><h3>Build</h3><p>Ship in small, tested increments, with reviews that keep the codebase easy to change.</p></li>
          <li><span class="process-num">04</span><h3>Ship</h3><p>Release with automated delivery, then watch stability closely after launch.</p></li>
        </ol>
      </div>
    </section>

    <section class="experience-section page-shell section-space" id="experience" aria-labelledby="experience-title">
      <div class="section-heading experience-heading" data-reveal>
        <p class="eyebrow"><span class="section-num" aria-hidden="true">03</span>Experience</p>
        <h2 id="experience-title">A steady record of shipping.</h2>
        <p class="section-intro">From hands-on iOS development to leading mobile teams, across early-stage products and established platforms.</p>
      </div>
      <div class="experience-list">${fullTimeMarkup}</div>
      <div class="contract-block">
        <p class="eyebrow">Contract work</p>
        <div class="experience-list">${contractMarkup}</div>
      </div>
    </section>

    <section class="contact-section" id="contact" aria-labelledby="contact-title">
      <div class="page-shell contact-inner" data-reveal>
        <div><p class="eyebrow">Have a thoughtful product to build?</p><h2 id="contact-title">Let's make it work beautifully.</h2></div>
        <a class="button button-light" href="mailto:emmanuel.omokagbo@gmail.com">emmanuel.omokagbo@gmail.com</a>
      </div>
      <div class="page-shell contact-links"><span>Emmanuel Omokagbo</span><div><a href="https://www.linkedin.com/in/emmanuel-omokagbo/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/omokagbo" target="_blank" rel="noreferrer">GitHub</a><a href="https://medium.com/@omokagbo" target="_blank" rel="noreferrer">Medium</a><a href="https://hashnode.com/@omokagbo" target="_blank" rel="noreferrer">Hashnode</a></div><span class="copyright">&copy; <span id="year"></span></span></div>
    </section>
  </main>
`;

document.body.classList.add("has-js");
document.querySelector("#year").textContent = new Date().getFullYear();

const themeButtons = [...document.querySelectorAll("[data-theme-choice]")];
const systemColorScheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeControl = document.querySelector(".theme-control");
const themeTrigger = document.querySelector(".theme-trigger");
const themeTriggerIcon = document.querySelector(".theme-trigger-icon");
const themePopover = document.querySelector(".theme-popover");
let selectedTheme = "system";

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (
      savedTheme === "light" ||
      savedTheme === "dark" ||
      savedTheme === "system"
    ) {
      return savedTheme;
    }
  } catch {}

  return "system";
}

function applyTheme(preference, persist = true) {
  selectedTheme = preference;
  const theme =
    preference === "system"
      ? systemColorScheme.matches
        ? "dark"
        : "light"
      : preference;

  document.documentElement.dataset.theme = theme;
  themeButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.themeChoice === preference),
    );
  });
  themeTrigger.setAttribute("aria-label", `Color theme: ${preference}`);
  themeTriggerIcon.innerHTML = themeIcons[preference];
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#101814" : "#f6f8f6");

  if (persist) {
    try {
      window.localStorage.setItem("portfolio-theme", preference);
    } catch {}
  }
}

applyTheme(getInitialTheme(), false);
systemColorScheme.addEventListener("change", () => {
  if (selectedTheme === "system") {
    applyTheme("system", false);
  }
});

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.themeChoice);
    themePopover.hidden = true;
    themeTrigger.setAttribute("aria-expanded", "false");
    themeTrigger.focus();
  });
});

themeTrigger.addEventListener("click", () => {
  const isExpanded = themeTrigger.getAttribute("aria-expanded") === "true";
  themeTrigger.setAttribute("aria-expanded", String(!isExpanded));
  themePopover.hidden = isExpanded;
});

document.addEventListener("click", (event) => {
  if (!themeControl.contains(event.target)) {
    themePopover.hidden = true;
    themeTrigger.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !themePopover.hidden) {
    themePopover.hidden = true;
    themeTrigger.setAttribute("aria-expanded", "false");
    themeTrigger.focus();
  }
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute(
    "aria-label",
    isExpanded ? "Open navigation" : "Close navigation",
  );
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  });
});

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  document
    .querySelectorAll("[data-reveal]")
    .forEach((element) => revealObserver.observe(element));
} else {
  document
    .querySelectorAll("[data-reveal]")
    .forEach((element) => element.classList.add("is-visible"));
}

/* Motion: hero word reveal, timeline progress, count-up figures. */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  document.body.classList.add("has-motion");
  const heroTitle = document.querySelector(".hero-title");
  const experienceList = document.querySelector("#experience .experience-list");

  requestAnimationFrame(() => heroTitle.classList.add("is-ready"));

  const countUp = (node) => {
    const final = node.dataset.value;
    const target = parseFloat(final);
    const suffix = final.replace(/[\d.]/g, "");
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 900, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  document.querySelectorAll(".project-stat").forEach((node) => statObserver.observe(node));

  const roleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) =>
        entry.target.classList.toggle("is-active", entry.isIntersecting),
      );
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  document.querySelectorAll(".role-row").forEach((row) => roleObserver.observe(row));

  let ticking = false;
  const updateOnScroll = () => {
    ticking = false;
    if (experienceList) {
      const rect = experienceList.getBoundingClientRect();
      const progress = Math.min(
        Math.max((window.innerHeight * 0.5 - rect.top) / rect.height, 0),
        1,
      );
      experienceList.style.setProperty("--progress", progress.toFixed(3));
    }
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true },
  );
  updateOnScroll();
}

/* Project filter: show one group at a time and keep row alternation tidy. */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectRows = document.querySelectorAll("#work .project-row");
const applyFilter = (filter) => {
  let visibleIndex = 0;
  projectRows.forEach((row) => {
    const show = filter === "all" || row.dataset.group === filter;
    row.hidden = !show;
    row.classList.toggle("is-alt", show && visibleIndex++ % 2 === 1);
  });
  filterButtons.forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter)),
  );
};
filterButtons.forEach((button) =>
  button.addEventListener("click", () => applyFilter(button.dataset.filter)),
);
applyFilter("all");
