// All the words on the site live here. Edit this file to update the page.

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "ayanloye-segun-portfolio.vercel.app"}`;

export const profile = {
  name: "Segun Ayanloye",
  role: "Software QA Engineer",
  // Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel. Without it, contact buttons go to LinkedIn.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: "+234 701 912 9782",
  cv: "/Segun-Ayanloye-CV.pdf",
  linkedin: "https://linkedin.com/in/segun-ayanloye-9a1baa275",
  // Add your profile URL (e.g. "https://github.com/your-username") and the link appears.
  github: "",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Teaching", href: "#teaching" },
  { label: "Selected work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const expertise = [
  {
    title: "Software Quality Assurance",
    description: "Manual and automation testing across web applications, APIs and digital financial services.",
    href: "#experience",
  },
  {
    title: "Test Automation",
    description: "Building maintainable automated checks with modern testing tools and structured test frameworks.",
    href: "#tests",
  },
  {
    title: "Technology Entrepreneurship",
    description: "Taking software products from ideas through development, launch and continuous improvement.",
    href: "#work",
  },
];

export const jobs = [
  {
    dates: "Mar 2024 – Present",
    title: "Senior Software Quality Assurance Engineer",
    company: "Access Bank Plc",
    summary:
      "Testing digital banking applications, including Flexcube 14 and QuickBucks 3.0. I plan and run functional, regression, performance and system integration testing, and UAT with business teams.",
  },
  {
    dates: "Nov 2022 – Mar 2024",
    title: "Lead Software Quality Assurance Analyst",
    company: "Prunedge Development Technologies",
    highlight: "Led a team of six QA engineers",
    summary:
      "Designed test plans, cases and scripts, managed defects in Jira, and supported Cypress automation and process improvements.",
  },
  {
    dates: "Jun 2021 – Sep 2022",
    title: "QA Automation Tester",
    company: "ITEX Integrated Services",
    highlight: "Cut test execution time by 20%",
    summary:
      "Wrote Selenium (Python) and JMeter scripts, tested Android and Linux POS systems, and contributed GitHub Actions CI/CD workflows.",
  },
  {
    dates: "Dec 2020 – Jun 2021",
    title: "Software Quality Assurance Engineer",
    company: "Wesley Microfinance Bank",
    summary:
      "Ran functional and regression testing, documented defects, reviewed requirements, and developed test plans and scenarios with delivery stakeholders.",
  },
];

export const teaching = {
  trained: "100+",
  countries: ["Nigeria", "Kenya", "Ghana", "United Kingdom", "United States"],
  roles: [
    { title: "Founder", place: "Sam-tech QA Academy" },
    { title: "Software QA Tutor", place: "Conclase Academy" },
  ],
};

// Shortened from the full reviews, keeping each student's own words.
export const students = [
  {
    name: "Akintayo Temitope",
    role: "QA Engineer, ITEX Integrated Services",
    photo: "/students/akintayo-temitope.webp",
    quote:
      "The training provided me with a solid foundation in software testing, practical industry knowledge, and the confidence to tackle real-world testing challenges. Segun’s mentorship played a significant role in shaping my career.",
  },
  {
    name: "Ogundoyin Clement",
    role: "Software Quality Assurance Engineer, VuraBeautyPlus",
    photo: "/students/ogundoyin-clement.webp",
    quote:
      "He made sure I understood not just how to test software, but also the thinking and approach behind being a good QA Engineer. A lot of what I know and apply today in my career is built on the foundation he gave me.",
  },
  {
    name: "Rilwan Kareem",
    role: "Pandar (Pandar Resources Limited)",
    photo: "/students/rilwan-kareem.webp",
    quote:
      "Segun played an important role in my journey into the tech industry, especially as someone with no prior technical background. He consistently supported us with job and interview opportunities, even after we had secured employment.",
  },
  {
    name: "Olowolayemo Olawale",
    role: "QA Engineer, Blusalt",
    photo: "/students/olowolayemo-olawale.webp",
    quote:
      "Ayanloye Segun was a great trainer who taught us to think like testers, not just follow test steps. That foundation helps me every day as a QA Engineer at Blusalt, and I’m grateful for his guidance.",
  },
  {
    name: "Adeniyi Emmanuel Osatuyi",
    role: "Software QA Engineer, LoopScribe",
    photo: "/students/adeniyi-emmanuel-osatuyi.webp",
    quote:
      "Segun’s dedication to mentorship, patience, and ability to simplify complex concepts played an important role in my professional growth. I truly appreciate his guidance and commitment to raising competent QA professionals.",
  },
  {
    name: "Inya Chinonso Stephen",
    role: "Associate Software Quality Assurance Engineer, Prunedge Development Technologies",
    photo: "/students/inya-chinonso-stephen.webp",
    quote:
      "Beyond being a teacher, he has been a mentor who genuinely cares about the growth of his students. His patience, willingness to explain things until everyone understands, and constant encouragement have made a lasting impact on me.",
  },
];

export const products = [
  {
    name: "Clinexas",
    field: "Healthcare",
    description:
      "A laboratory management system for diagnostic workflows, reporting, patient records and multi-branch operations.",
    link: "https://www.clinexas.com",
    linkLabel: "Visit clinexas.com",
  },
  {
    name: "Skulwise",
    field: "Education",
    description:
      "A school management platform for administration, student records, finance, results and digital learning.",
    link: "https://skulwise.com",
    linkLabel: "Visit skulwise.com",
  },
];

export const concept = {
  name: "QualiFlow",
  description:
    "A concept for an AI-powered QA platform that brings test design, execution, defect reporting and release quality into one place.",
};

export const skills = [
  { name: "Test Automation", items: ["Playwright", "Cypress", "Selenium", "Appium"] },
  { name: "API & Performance Testing", items: ["Postman", "Newman", "JMeter", "REST APIs"] },
  { name: "Quality Engineering", items: ["Manual testing", "Regression", "Exploratory", "UAT"] },
  { name: "CI/CD & Engineering", items: ["GitHub Actions", "Git", "DevOps workflows"] },
];

export const training = [
  { name: "Mobile test automation: Appium with Python", from: "Udemy, 2024" },
  { name: "Web test automation: Cypress with JavaScript", from: "Testify Academy, 2022" },
  { name: "Playwright with JavaScript, Selenium with Python", from: "RCV Academy, 2022" },
  { name: "Manual, API and performance testing", from: "Eddie Training and IT, 2019–2020" },
];
