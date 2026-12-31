import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ayanloyesegun.com"),
  title: "Segun Ayanloye | QA Engineer & Technology Entrepreneur",
  description: "Segun Ayanloye is a Software Quality Assurance Engineer with 5+ years of experience in fintech, banking, payment platforms, QA automation, API testing and performance testing.",
  keywords: ["Software Quality Assurance Engineer", "Senior QA Engineer", "QA Automation", "Cypress", "Playwright", "Selenium", "Appium", "JavaScript", "TypeScript", "Python", "API Testing", "Postman", "JMeter", "Performance Testing", "Regression Testing", "Functional Testing", "UAT", "End-to-End Testing", "Fintech QA", "Banking Software Testing", "SQL", "MongoDB", "GitHub Actions", "GitLab CI/CD", "Agile", "Scrum", "Defect Management", "Segun Ayanloye"],
  openGraph: {
    title: "Segun Ayanloye | QA Engineer & Technology Entrepreneur",
    description: "Software QA Engineer with 5+ years of experience across fintech, banking, payments, automation, API and performance testing.",
    url: "https://ayanloyesegun.com",
    siteName: "Segun Ayanloye",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}