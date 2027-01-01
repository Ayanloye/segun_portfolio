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

export const colleagues = [
  {
    name: "Temitope Julius",
    role: "Software Developer, Neptune Microfinance Bank",
    photo: "/colleagues/temitope-julius.webp",
    quote:
      "What impressed me most was his ability to effectively communicate complex issues to the development team, providing clear and concise reproduction steps that made it easy for us to identify and fix defects.",
    full: [
      "I had the pleasure of working with Segun Ayanloye as a QA Engineer on our team at ITEX Integrated Services, where I served as a Backend Engineer. I must say, Segun was an invaluable asset to our team!",
      "His exceptional attention to detail and thorough testing skills ensured that our applications were bug-free and met the highest quality standards. What impressed me most was his ability to effectively communicate complex issues to the development team, providing clear and concise reproduction steps that made it easy for us to identify and fix defects.",
      "Segun’s passion for quality and his collaborative approach made him a joy to work with. He was always willing to lend a hand, provide guidance, and share knowledge to ensure the team’s success.",
      "I highly recommend Segun Ayanloye as a QA Engineer. His skills, work ethic, and positive attitude make him an excellent addition to any team. If you’re looking for someone who will ensure your products meet the highest quality standards, look no further than Segun!",
      "Feel free to connect with him, and I’m confident you’ll see the same level of excellence I experienced working with him.",
    ],
  },
  {
    name: "Thompson Ataha",
    role: "Quality Assurance Engineer, Wesley Microfinance Bank",
    photo: "/colleagues/thompson-ataha.webp",
    quote:
      "Segun is a good, hardworking, and competent QA engineer who always delivered high-quality results and ensured the reliability and performance of our software products.",
    full: [
      "I had the pleasure of working with Ayanloye Segun for 1 year at Wesley Microfinance Bank, where he was a QA engineer on my team. Segun is a good, hardworking, and competent QA engineer who always delivered high-quality results and ensured the reliability and performance of our software products.",
      "Segun has strong knowledge and experience in various testing methodologies and tools, and is competent in writing comprehensive test cases and executing them. He also has excellent skills in automation, API testing, and web automation using Cypress, as well as programming languages such as Python and JavaScript. He was always eager to learn new technologies and best practices, and to share his insights and feedback with the team.",
      "Segun was not only a skilled QA engineer, but also a great team player and a valuable asset to the company. He was always proactive, collaborative, and supportive of his peers and managers. He was always ready to take on new challenges and responsibilities, and to go the extra mile to ensure customer satisfaction and project success.",
      "I highly recommend Ayanloye Segun as a QA engineer to any company or organization that values quality, professionalism, and dedication. He is a talented and hardworking QA engineer who will make a positive impact on any team or project he joins.",
    ],
  },
  {
    name: "Temitope Akinmegha",
    role: "Full Stack Engineer (frontend focus), Oxygen X",
    photo: "/colleagues/temitope-akinmegha.webp",
    quote:
      "He is a dedicated and detail-oriented Quality Assurance Engineer with a keen eye for identifying issues and ensuring product quality. I highly recommend him.",
    full: [
      "Working with Ayanloye Segun has been a great experience. He is a dedicated and detail-oriented Quality Assurance Engineer with a keen eye for identifying issues and ensuring product quality.",
      "His professionalism, collaborative spirit, and commitment to excellence make him a valuable asset to any team. I highly recommend him.",
    ],
  },
  {
    name: "Aminat Afolabi",
    role: "Product Manager, Conclase",
    photo: "/colleagues/aminat-afolabi.webp",
    quote:
      "He brings a thoughtful approach to identifying issues and improving product quality. He’s collaborative, dependable, and a valuable addition to any engineering team.",
    full: [
      "I’ve had the pleasure of working with Segun and can confidently speak to his diligence, attention to detail, and commitment to delivering quality. He brings a thoughtful approach to identifying issues and improving product quality.",
      "He’s collaborative, dependable, and a valuable addition to any engineering team. I highly recommend him.",
    ],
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

// `quote` shows on the moving card, `full` opens when the card is clicked.
export const students = [
  {
    name: "Akintayo Temitope",
    role: "QA Engineer, ITEX Integrated Services",
    photo: "/students/akintayo-temitope.webp",
    quote:
      "The training provided me with a solid foundation in software testing, practical industry knowledge, and the confidence to tackle real-world testing challenges. Segun’s mentorship played a significant role in shaping my career.",
    full: [
      "My experience at Sam-tech QA Academy, under the guidance and mentorship of Segun Ayanloye, was truly impactful and instrumental in my journey to becoming a QA Engineer. The training provided me with a solid foundation in software testing, practical industry knowledge, and the confidence to tackle real-world testing challenges.",
      "The knowledge and skills acquired during the programme have contributed significantly to my professional growth and my current role as a QA Engineer at ITEX Integrated Services.",
      "I particularly appreciate Segun’s patience, dedication, practical teaching approach, and ability to simplify complex concepts. His mentorship played a significant role in shaping my career, and I am genuinely grateful for the experience, knowledge, and confidence I gained at Sam-tech QA Academy.",
    ],
  },
  {
    name: "Ogundoyin Clement",
    role: "Software Quality Assurance Engineer, VuraBeautyPlus",
    photo: "/students/ogundoyin-clement.webp",
    quote:
      "He made sure I understood not just how to test software, but also the thinking and approach behind being a good QA Engineer. A lot of what I know and apply today in my career is built on the foundation he gave me.",
    full: [
      "My journey into Software Quality Assurance started at Sam-tech QA Academy, where I had the privilege of being trained and mentored by Mr. Segun.",
      "My experience with him was more than just attending QA classes. He took me through different aspects of software testing, from the fundamentals of manual testing to API testing, automation testing, test case design, bug reporting, and other important QA practices. He made sure I understood not just how to test software, but also the thinking and approach behind being a good QA Engineer.",
      "I’m particularly grateful for his patience, the time he invested in teaching me and how willing he was to share his knowledge and experience. A lot of what I know and apply today in my career is built on the foundation he gave me.",
      "Today, I’m working as a Software Quality Assurance Engineer at VuraBeautyPlus, where I get to apply my skills, gain hands-on experience, face real-world testing challenges and continue growing in the profession.",
      "I’m genuinely grateful to Mr. Segun and Sam-tech QA Academy for playing such an important role in my journey into tech.",
    ],
  },
  {
    name: "Rilwan Kareem",
    role: "QA Engineer, Pandar",
    photo: "/students/rilwan-kareem.webp",
    quote:
      "Segun played an important role in my journey into the tech industry, especially as someone with no prior technical background. He consistently supported us with job and interview opportunities, even after we had secured employment.",
    full: [
      "Segun played an important role in my journey into the tech industry, especially as someone with no prior technical background. The training was structured to accommodate beginners, providing the guidance and practical knowledge I needed to understand Software Quality Assurance and build a career in QA.",
      "Beyond the training, Segun consistently supported us by sharing job and interview opportunities, providing useful interview tips and guidance, and keeping us updated on industry trends and the latest developments, even after we had secured employment. This continuous support and commitment to our professional growth made the experience particularly valuable.",
    ],
  },
  {
    name: "Olowolayemo Olawale",
    role: "QA Engineer, Blusalt",
    photo: "/students/olowolayemo-olawale.webp",
    quote:
      "Ayanloye Segun was a great trainer who taught us to think like testers, not just follow test steps. That foundation helps me every day as a QA Engineer at Blusalt, and I’m grateful for his guidance.",
    full: [
      "Training at Sam-tech QA Academy gave me hands-on experience across manual, API, automation, performance, and security testing.",
      "Ayanloye Segun was a great trainer who taught us to think like testers, not just follow test steps. That foundation helps me every day as a QA Engineer at Blusalt, and I’m grateful for his guidance.",
    ],
  },
  {
    name: "Adeniyi Emmanuel Osatuyi",
    role: "Software QA Engineer, LoopScribe",
    photo: "/students/adeniyi-emmanuel-osatuyi.webp",
    quote:
      "Segun’s dedication to mentorship, patience, and ability to simplify complex concepts played an important role in my professional growth. I truly appreciate his guidance and commitment to raising competent QA professionals.",
    full: [
      "Segun’s dedication to mentorship, patience, and ability to simplify complex concepts played an important role in my professional growth. I truly appreciate his guidance and commitment to raising competent QA professionals.",
      "Today, I work as a Software QA Engineer at LoopScribe, applying the knowledge and skills I acquired throughout my QA journey.",
    ],
  },
  {
    name: "Inya Chinonso Stephen",
    role: "Associate Software Quality Assurance Engineer, Prunedge Development Technologies",
    photo: "/students/inya-chinonso-stephen.webp",
    quote:
      "Beyond being a teacher, he has been a mentor who genuinely cares about the growth of his students. His patience, willingness to explain things until everyone understands, and constant encouragement have made a lasting impact on me.",
    full: [
      "My journey into Software Quality Assurance started at Sam-tech QA Academy, where I was part of Cohort 5 in January 2025. The six-month training gave me a solid foundation in Software QA, covering both theoretical concepts and hands-on practical experience. I had the opportunity to work on real-life projects and assignments, which helped me understand what the role entails beyond just the classroom.",
      "One thing that makes my experience even more remarkable is the support and mentorship I received from Segun Samson Ayanloye. Beyond being a teacher, he has been a mentor who genuinely cares about the growth of his students. His patience, willingness to explain things until everyone understands, and constant encouragement have made a lasting impact on me.",
      "Even after the initial training, he continues to organise classes, share industry updates, introduce us to better ways of testing with AI, and share job opportunities.",
      "Today, I work as an Associate Software Quality Assurance Engineer at Prunedge Development Technologies, a journey that was made possible in part through the knowledge, guidance and support I received from Sam-tech QA Academy and Segun.",
      "I’m genuinely grateful for the experience and the continued mentorship.",
    ],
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
