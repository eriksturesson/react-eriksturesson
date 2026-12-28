// The one editable source for every CV on eriksturesson.se.
// Change a text here, then run `npm run cv`. Every text exists in Swedish and English.

const now = { sv: "idag", en: "Present" };

export const person = {
  name: ["ERIK", "STURESSON"],
  city: "Minneberg, Stockholm",
  phone: "076-2070662",
  email: "hej@eriksturesson.se",
  links: [
    ["Portfolio", "eriksturesson.se"],
    ["Github", "github.com/eriksturesson"],
    ["Linkedin", "linkedin.com/in/eriksturesson"],
  ],
};

export const headings = {
  contact: { sv: "Kontakt", en: "Contact" },
  strengths: { sv: "Styrkor", en: "Core strengths" },
  education: { sv: "Utbildning", en: "Education" },
  skills: { sv: "Teknisk kompetens", en: "Technical skills" },
  languages: { sv: "Språk", en: "Languages" },
  other: { sv: "Övrigt", en: "Additional info" },
  experience: { sv: "Erfarenhet", en: "Experience" },
  more: { sv: "Kompletterande erfarenhet", en: "Supplementary experience" },
  projects: { sv: "Egna projekt", en: "Own projects" },
};

const education = [
  {
    sv: "Kandidatexamen i företagsekonomi med inriktning management, Stockholms universitet (2013–2015)",
    en: "Bachelor’s Degree in Business Administration (Management), Stockholm University (2013–2015)",
  },
  {
    sv: "Naturvetenskapligt program, Blackebergs gymnasium (2007–2010)",
    en: "Natural Science Program, Blackeberg Upper Secondary School (2007–2010)",
  },
];

const languages = [
  { sv: "Svenska – modersmål", en: "Swedish – native" },
  { sv: "Engelska – professionell nivå", en: "English – professional proficiency" },
  { sv: "Norska – grundläggande kunskaper", en: "Norwegian – basic knowledge" },
];

const other = [{ sv: "B-körkort (bil), förarbevis (båt)", en: "Driver’s license (car), boat license" }];

// ---- Jobs ----------------------------------------------------------------

const solna = {
  title: { sv: "Teknisk projektledare, Digitalisering & IT", en: "Technical Project Manager, Digitalization & IT" },
  place: { sv: `Solna stad | augusti 2026 – ${now.sv}`, en: `City of Solna | August 2026 – ${now.en}` },
  points: [
    { sv: "Driver och leder kommunens digitaliserings- och IT-projekt.", en: "Leading the municipality’s digitalization and IT projects." },
    {
      sv: "Använder bakgrunden som fullstackutvecklare och tech lead för att gå på djupet i både verksamhet och IT.",
      en: "Using a background as full-stack developer and tech lead to go deep into both business needs and technology.",
    },
  ],
};

const t34msLead = {
  title: { sv: "IT-konsult, produkt- och digitaliseringsledare", en: "IT Consultant, Product & Digitalization Lead" },
  place: { sv: "T34MS / Affibody | 2025–2026", en: "T34MS / Affibody | 2025–2026" },
  points: [
    {
      sv: "Ledde digitaliseringsinitiativ för Affibody med fokus på identitet och masterdata.",
      en: "Led digitalization initiatives for Affibody, focusing on identity and master data.",
    },
    {
      sv: "Drev utvecklingen av en Identity & Master Data Hub som integrerar HR-system med Azure AD.",
      en: "Drove the development of an Identity & Master Data Hub integrating HR systems with Azure AD.",
    },
    { sv: "Designade och införde säkra access- och godkännandeflöden.", en: "Designed and implemented secure access management and approval workflows." },
    {
      sv: "Utvecklade Verify0, T34MS produkt för att verifiera personers identitet innan de får support.",
      en: "Developed Verify0, a T34MS product that verifies people’s identity before they receive support.",
    },
  ],
};

const studentNodeLead = {
  title: { sv: "Medgrundare, VD och produktchef", en: "Co-founder, CEO & Head of Product" },
  place: { sv: "Student Node (förvärvat av Poolia 2019) | 2014–2025", en: "Student Node (acquired by Poolia in 2019) | 2014–2025" },
  points: [
    {
      sv: "Grundade och ledde Sveriges ledande SaaS-plattform för studentmässor och rekrytering.",
      en: "Co-founded and led Sweden’s leading SaaS platform for student fairs and recruitment.",
    },
    {
      sv: "Plattformen användes av över 2 000 arbetsgivare och 20 000 studenter på över 50 karriärmässor i hela Sverige.",
      en: "The platform was used by 2,000+ employers and 20,000+ students across 50+ career fairs nationwide.",
    },
    {
      sv: "Ledde produktstrategi, roadmap och tvärfunktionella team inom produkt, försäljning och kundsupport.",
      en: "Led product strategy, roadmap and cross-functional teams across product, sales and customer support.",
    },
    {
      sv: "Byggde skalbara lösningar för jobbmatchning, event och företagsadministration.",
      en: "Built scalable solutions for job matching, events and enterprise administration.",
    },
    {
      sv: "Byggde en högpresterande kultur genom coaching, feedback och tydliga mål.",
      en: "Built a high-performing culture through coaching, feedback and clear goals.",
    },
  ],
};

const affibodyDev = {
  title: { sv: "Fullstackutvecklare och tech lead", en: "Full-stack Developer & Tech Lead" },
  place: { sv: "Affibody (konsult) | 2025–2026", en: "Affibody (consultant) | 2025–2026" },
  stack: "TypeScript, Node.js, React, Fluent UI, Azure (Functions, Cosmos DB), Bicep, Docker, GitHub Actions",
  points: [
    {
      sv: "Ledde utvecklingen av en Identity & Master Data Hub som integrerar flera HR-system med Azure AD.",
      en: "Led development of an Identity & Master Data Hub integrating multiple HR systems with Azure AD.",
    },
    {
      sv: "Byggde integrationer mot Personio, Entra, Microsoft AD och BankID, med säker inloggning och samtyckesflöden.",
      en: "Built integrations with Personio, Entra, Microsoft AD and BankID, including secure sign-in and consent flows.",
    },
    {
      sv: "Byggde backend-tjänster, API:er och adminverktyg, och ansvarade för Azure-miljön som kod.",
      en: "Built backend services, APIs and admin tools, and owned the Azure environment as code.",
    },
  ],
};

const t34msDev = {
  title: { sv: "Fullstackutvecklare och tech lead", en: "Full-stack Developer & Tech Lead" },
  place: { sv: "T34MS | 2025–2026", en: "T34MS | 2025–2026" },
  stack: "TypeScript, Node.js, React, Fluent UI, Azure (Functions, Cosmos DB), Bicep, Docker, GitHub Actions",
  points: [
    {
      sv: "Byggde Verify0, som verifierar personers identitet innan de får support, med API:er och webhook för andra system.",
      en: "Built Verify0, which verifies people’s identity before they receive support, with APIs and webhooks for other systems.",
    },
    { sv: "Designade och införde säkra access- och godkännandeflöden.", en: "Designed and implemented secure access management and approval workflows." },
  ],
};

const studentNodeDev = {
  title: { sv: "Produktansvarig och fullstackutvecklare", en: "Product Owner & Full-stack Developer" },
  place: studentNodeLead.place,
  stack: "TypeScript, JavaScript, Node.js, React, MUI, Firebase, Google Cloud, Docker, GitHub Actions",
  points: [
    {
      sv: "Medgrundare av Sveriges ledande IT-plattform för karriärmässor. Ansvarade för produktstrategi, funktioner och affärsutveckling fram till förvärvet.",
      en: "Co-founded Sweden’s leading IT platform for career fairs. Owned product strategy, features and business development up to the acquisition.",
    },
    {
      sv: "Utvecklade realtidsbokning, kandidatmatchning och integrationer med SAP Fieldglass och Magnit.",
      en: "Developed real-time booking, candidate matching and integrations with SAP Fieldglass and Magnit.",
    },
    {
      sv: "Byggde fakturerings- och ordersystem, adminportaler samt automatiska rapporter och statistik.",
      en: "Built invoicing and order systems, admin portals, and automated reports and statistics.",
    },
  ],
};

const author = {
  title: { sv: "Författare, föreläsare och konsult", en: "Author, Lecturer & Consultant" },
  place: { sv: `eriksturesson.se | 2015 – ${now.sv}`, en: `eriksturesson.se | 2015 – ${now.en}` },
  points: [
    {
      sv: "Webbutveckling, skrivande och utgivning av bok samt undervisning på FEI.",
      en: "Website development, writing and publishing a book, and teaching at FEI.",
    },
  ],
};

const rotary = {
  title: { sv: "Digital & IT Lead (ideellt)", en: "Digital & IT Lead (volunteer)" },
  place: { sv: "Rotary & Business Network | 2015–2026", en: "Rotary & Business Network | 2015–2026" },
  points: [
    {
      sv: "Ansvarade för digitalisering, IT-system, e-postkampanjer, medlemsdata och GDPR.",
      en: "Responsible for digitalization, IT systems, email campaigns, member data and GDPR compliance.",
    },
  ],
};

const viafone = {
  title: { sv: "Teamledare", en: "Team Leader" },
  place: { sv: "Viafone Sweden AB | 2011", en: "Viafone Sweden AB | 2011" },
  points: [
    {
      sv: "Ledde ett team på upp till 40 personer med ansvar för rekrytering, utbildning och coaching. Införde utbildningsprogram som ökade försäljningen med över 50 %.",
      en: "Led a team of up to 40 people, responsible for recruitment, training and coaching. Introduced training programs that increased sales by more than 50%.",
    },
  ],
};

const airForce = {
  title: { sv: "Gruppbefäl", en: "Squad Leader" },
  place: { sv: "Flygvapnet, skyttepluton | 2010", en: "Swedish Air Force, Rifle Platoon | 2010" },
  points: [
    {
      sv: "Ledde en pluton genom soldatutbildningen, den enda i kompaniet där alla klarade slutmarsch och tester.",
      en: "Led a platoon through soldier training, the only one in the company where everyone completed the final march and tests.",
    },
  ],
};

const projects = [
  {
    title: { sv: "AI-agenter och egen infrastruktur", en: "AI agents and self-hosted infrastructure" },
    place: { sv: `2025 – ${now.sv}`, en: `2025 – ${now.en}` },
    points: [
      {
        sv: "Flera egna servrar som drivs som kod med Ansible, med AI-agenter för utveckling och drift. eriksturesson.se körs där med Docker, Kubernetes, CI/CD och Cloudflare.",
        en: "Several servers of my own managed as code with Ansible, with AI agents for development and operations. eriksturesson.se runs there with Docker, Kubernetes, CI/CD and Cloudflare.",
      },
    ],
  },
  {
    title: { sv: "Event Landing Pages", en: "Event Landing Pages" },
    place: { sv: "TypeScript, Node.js, React, Firebase", en: "TypeScript, Node.js, React, Firebase" },
    points: [{ sv: "Fullstackplattform för event med CMS och adminroller.", en: "Full-stack event platform with CMS and admin roles." }],
  },
  {
    title: { sv: "NPM-paket med öppen källkod", en: "Open source NPM packages" },
    place: { sv: "backend-error, error-drawings, security-reporter", en: "backend-error, error-drawings, security-reporter" },
    points: [
      {
        sv: "Felhantering från backend till frontend, tydliga ritningar över fel och säkerhetskontroll av repon.",
        en: "Error handling from backend to frontend, clear error diagrams and security checks of repositories.",
      },
    ],
  },
];

// ---- Sidebar -------------------------------------------------------------

const leaderStrengths = [
  { sv: "Projektledning inom IT och digitalisering", en: "IT and digitalization project management" },
  { sv: "Produktstrategi & roadmap", en: "Product strategy & roadmap" },
  { sv: "Processautomation", en: "Process automation" },
  { sv: "Identitet & access management (IAM)", en: "Identity & access management (IAM)" },
  { sv: "API-arkitektur & integrationer", en: "API architecture & integrations" },
  { sv: "Tvärfunktionellt ledarskap", en: "Cross-functional leadership" },
  { sv: "Intressenthantering", en: "Stakeholder management" },
  { sv: "Affärsutveckling", en: "Business development" },
  { sv: "Coaching & teamutveckling", en: "Coaching & team building" },
];

const leaderSkills = [
  [
    { sv: "Teknik & plattformar", en: "Technology & platforms" },
    {
      sv: "Produktarkitektur, API-drivna system, identitet & access management, Azure, Google Cloud, CI/CD, Docker, säker systemdesign",
      en: "Product architecture, API-driven systems, identity & access management, Azure, Google Cloud, CI/CD, Docker, secure system design",
    },
  ],
  [
    { sv: "Utveckling", en: "Development" },
    { sv: "TypeScript, Node.js, React, SQL och NoSQL, integrationer", en: "TypeScript, Node.js, React, SQL and NoSQL, integrations" },
  ],
  [
    { sv: "AI", en: "AI" },
    { sv: "AI i utvecklingsarbetet sedan 2022, AI-agenter", en: "AI in development work since 2022, AI agents" },
  ],
  [
    { sv: "Verktyg", en: "Tools" },
    {
      sv: "HubSpot, Zoho, Mailchimp, Brevo, WordPress, GitHub, Google Workspace, Microsoft Office, Canva, Affinity Designer",
      en: "HubSpot, Zoho, Mailchimp, Brevo, WordPress, GitHub, Google Workspace, Microsoft Office, Canva, Affinity Designer",
    },
  ],
];

const developerSkills = [
  [
    { sv: "Utveckling", en: "Development" },
    { sv: "TypeScript, JavaScript, Node.js, React, MUI, React Native, REST-API:er, systemintegrationer", en: "TypeScript, JavaScript, Node.js, React, MUI, React Native, REST APIs, system integrations" },
  ],
  [
    { sv: "Arkitektur & plattformar", en: "Architecture & platforms" },
    {
      sv: "API-drivna system, serverless, identitet & access management, Azure, Azure AD, Google Cloud, Firebase, säker design",
      en: "API-driven systems, serverless, identity & access management, Azure, Azure AD, Google Cloud, Firebase, secure design",
    },
  ],
  [
    { sv: "Databaser", en: "Databases" },
    { sv: "MySQL, Firestore, Firebase Realtime Database, Cosmos DB", en: "MySQL, Firestore, Firebase Realtime Database, Cosmos DB" },
  ],
  [
    { sv: "DevOps", en: "DevOps" },
    { sv: "GitHub Actions, Docker, Ansible, Bicep, Cloudflare, Linux, PowerShell", en: "GitHub Actions, Docker, Ansible, Bicep, Cloudflare, Linux, PowerShell" },
  ],
  [
    { sv: "AI", en: "AI" },
    { sv: "AI i utvecklingsarbetet sedan 2022, AI-agenter, Vertex AI", en: "AI in development work since 2022, AI agents, Vertex AI" },
  ],
  [
    { sv: "Övriga verktyg", en: "Other tools" },
    { sv: "HubSpot, Zoho, WordPress, Google Workspace, Microsoft 365, Mailchimp, Brevo, Canva", en: "HubSpot, Zoho, WordPress, Google Workspace, Microsoft 365, Mailchimp, Brevo, Canva" },
  ],
];

// ---- The four CVs --------------------------------------------------------

const leader = {
  pages: [
    { side: ["contact", "strengths", "education"], main: [["experience", [solna, t34msLead, studentNodeLead]]] },
    { side: ["skills", "languages", "other"], main: [["more", [author, rotary, viafone, airForce]]] },
  ],
  strengths: leaderStrengths,
  skills: leaderSkills,
  education,
  languages,
  other,
};

export const profiles = [
  {
    ...leader,
    title: { sv: "Teknisk projektledare / IT-projektledare", en: "Technical Project Manager / IT Project Manager" },
    file: {
      sv: "CV [SV] - Erik Sturesson - Teknisk projektledare  IT-projektledare.pdf",
      en: "CV [Eng] - Technical Project Manager  IT Project Manager.pdf",
    },
    summary: {
      sv: "Teknisk projektledare med erfarenhet av att leda och leverera komplexa IT- och digitaliseringsprojekt. Leder idag digitaliserings- och IT-projekt hos Solna stad. Har tidigare lett strategiska initiativ inom identitet och masterdata hos T34MS / Affibody, och grundat och drivit ett SaaS-bolag som köptes av Poolia. Van att översätta verksamhetens behov till tekniska lösningar, samordna tvärfunktionella team och leverera i tid, inom budget och med tydlig nytta.",
      en: "Technical project manager with experience of leading and delivering complex IT and digitalization projects. Currently leading digitalization and IT projects at the City of Solna. Previously led strategic initiatives in identity and master data at T34MS / Affibody, and co-founded and ran a SaaS company that was acquired by Poolia. Skilled at translating business needs into technical solutions, coordinating cross-functional teams and delivering on time, within budget and with measurable value.",
    },
  },
  {
    ...leader,
    title: { sv: "Teknisk produkt- & digitaliseringsledare", en: "Technical Product & Digitalization Leader" },
    file: {
      sv: "CV [SV] - Teknisk produkt- & digitaliseringsledare.pdf",
      en: "CV [Eng] - Head of Product _ Digitalization Manager.pdf",
    },
    summary: {
      sv: "Teknisk produktledare med erfarenhet av att bygga, skala och förvalta digitala produkter som skapar tydligt affärsvärde. Leder idag digitaliserings- och IT-projekt hos Solna stad. Har tidigare ansvarat för strategiska system inom identitet och masterdata hos T34MS / Affibody. Översätter affärsbehov till tekniska lösningar och arbetar nära utvecklingsteam för att säkra leverans, kvalitet och användarvärde.",
      en: "Technical product leader with experience of building, scaling and managing digital products that deliver measurable business value. Currently leading digitalization and IT projects at the City of Solna. Previously responsible for strategic systems in identity and master data at T34MS / Affibody. Translates business needs into technical solutions and works closely with development teams to ensure delivery, quality and customer impact.",
    },
  },
  {
    ...leader,
    title: { sv: "Produktägare / Produktledare", en: "Product Owner / Product Manager" },
    file: {
      sv: "CV [SV] - Erik Sturesson - Produktägare _ Produktledare.pdf",
      en: "CV [Eng] - Erik Sturesson - Product Owner _ Product Manager.pdf",
    },
    summary: {
      sv: "Produktledare och techgrundare med erfarenhet av att bygga, skala och förvalta SaaS-produkter i både entreprenöriella och etablerade miljöer. Har lett produktstrategi, roadmap och prioriteringar för plattformar med tusentals användare och integrationer mot globala system som SAP Fieldglass och Magnit. Leder idag digitaliserings- och IT-projekt hos Solna stad. Arbetar nära utvecklingsteam för att säkra leverans och kundvärde.",
      en: "Product leader and tech founder with experience of building, scaling and managing SaaS products in both entrepreneurial and established environments. Has led product strategy, roadmap and prioritization for platforms with thousands of users and integrations with global systems such as SAP Fieldglass and Magnit. Currently leading digitalization and IT projects at the City of Solna. Works closely with development teams to ensure delivery and customer value.",
    },
  },
  {
    title: { sv: "Fullstackutvecklare / Tech Lead", en: "Full-stack Developer / Tech Lead" },
    file: {
      sv: "CV [SV] - Erik Sturesson - Fullstackutvecklare.pdf",
      en: "CV [Eng] - Erik Sturesson - Fullstack developer.pdf",
    },
    summary: {
      sv: "Fullstackutvecklare och tech lead med erfarenhet av att bygga, skala och underhålla digitala produkter med tydligt affärsvärde. Har lett utveckling och arkitektur för identitets- och masterdatasystem hos T34MS / Affibody, och arbetar idag som teknisk projektledare hos Solna stad. Stark inom TypeScript, Node.js, React, Azure, Firebase och Google Cloud. Van vid API:er, adminpaneler och komplexa integrationer.",
      en: "Full-stack developer and tech lead with experience of building, scaling and maintaining digital products with clear business value. Has led development and architecture of identity and master data systems at T34MS / Affibody, and currently works as a technical project manager at the City of Solna. Strong in TypeScript, Node.js, React, Azure, Firebase and Google Cloud. Experienced with APIs, admin tools and complex integrations.",
    },
    pages: [
      { side: ["contact", "skills"], main: [["experience", [solna, affibodyDev, t34msDev]]] },
      { side: ["education", "languages", "other"], main: [["experience", [studentNodeDev]], ["projects", projects]] },
    ],
    skills: developerSkills,
    education,
    languages,
    other,
  },
];
