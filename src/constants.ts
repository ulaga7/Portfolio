import { Experience, Project, SkillCategory, Education } from './types';

export const PERSONAL_INFO = {
  name: "ULAGANATHAN K",
  role: "Full Stack Developer",
  email: "ulagadhoni.25@gmail.com",
  phone: "+91-8778989724",
  linkedin: "ulaganathan-k-b79a1419a/",
  summary: "Software Engineer with 3.5+ years of experience building high-throughput, distributed Java microservices using Spring Boot with hands-on experience in RESTful APIs and cloud-deployed platforms. Strong focus on scalability, reliability, automated testing, and Agile delivery complemented by working knowledge of modern frontend development using React and TypeScript for building performant user interfaces."
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Software Engineer Associate",
    company: "Siemens Digital Industries Software",
    period: "Jan 2024 - Present",
    location: "Pune, India",
    highlights: [
      "Designed and shipped scalable REST APIs using Spring Boot microservices cutting response latency by 30%.",
      "Integrated Apache Kafka for event-driven communication between microservices to decouple services and enable eventual consistency.",
      "Built backend functionality enabling users to connect to SQL and NoSQL databases to read and write data, retrieve schema metadata, and execute queries securely through standardized APIs.",
      "Modernized legacy UI to a modular React + TypeScript stack with MobX and Styled Components, reducing load time by 20% and boosting maintainability.",
      "Increased reliability through TDD practices (JUnit, Mockito), achieving 90%+ test coverage for backend services.",
      "Integrated Mendix AI (Maia) using MCP, automating query generation and improving developer productivity."
    ]
  },
  {
    role: "Graduate Trainee Engineer",
    company: "Siemens Digital Industries Software",
    period: "Jul 2022 – Dec 2023",
    location: "Pune, India",
    highlights: [
      "Contributed to Java-based backend services, implementing RESTful APIs and integrating them with frontend applications and IDE plugins.",
      "Implemented secure database connectivity using SSL/TLS and PKCS-based authentication.",
      "Integrated react-virtualized to stream large hierarchical datasets, cutting load time and memory usage while keeping UI interactions fluid even for millions of records.",
      "Implemented automated CI/CD pipelines and strengthened React quality through unit tests (React Testing Library + Vitest), achieving 85%+ UI test coverage and reducing regression issues by 30%."
    ]
  },
  {
    role: "Student Intern",
    company: "Siemens Digital Industries Software",
    period: "Feb 2022 – Jun 2022",
    location: "Pune, India",
    highlights: [
      "Implemented localization (i18n) and UI enhancements to support multi-language enterprise users.",
      "Built fully containerized development and test environments using Docker Compose and GitLab Registry, shrinking environment setup time by 95% and enabling faster iteration across the team."
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["React.js", "TypeScript", "JavaScript", "MobX", "Bootstrap", "Tailwind CSS"]
  },
  {
    category: "Backend",
    skills: ["Java", "J2EE", "Spring Boot", "Hibernate (JPA)", "C#", "REST APIs", "Microservices", "JDBC", "Kafka"]
  },
  {
    category: "Database & Cloud",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "AWS (EC2, RDS, S3)"]
  },
  {
    category: "DevOps & Tools",
    skills: ["Docker", "Git", "CI/CD", "Jenkins", "SonarQube"]
  },
  {
    category: "Concepts",
    skills: ["OOP", "SOLID", "Design Patterns", "MCP"]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Training and Placement Platform",
    tech: ["React", "Spring Boot", "MySQL"],
    description: "Developed responsive and reusable UI components for a web platform aimed at streamlining the campus recruitment process. Enabled features such as job postings, student applications, and offer letter management to enhance placement coordination."
  },
  {
    title: "Smart Task Management Platform",
    tech: ["React", "Java", "Spring Boot"],
    description: "Developed a full stack Smart Task Management Platform using React and Spring Boot to enable real-time task tracking, team collaboration, and role-based access control."
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: "M.Tech (Software Systems) - WILP",
    institution: "Birla Institute of Technology And Science",
    period: "July 2024 – Present",
    location: "Hyderabad, India",
    cgpa: 8.75
  },
  {
    degree: "B.Tech (Computer Science and Engineering)",
    institution: "Puducherry Technological University",
    period: "Jun 2018 - Jun 2022",
    location: "Puducherry, India",
    cgpa: 9.05
  }
];
