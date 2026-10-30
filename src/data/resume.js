// Single source of truth for site content — update this file when the resume changes.

export const profile = {
    name: "Neeraja P",
    role: "Software Development Engineer",
    focus: "Backend · Java",
    company: "Hatio Innovations",
    location: "Kochi, Kerala",
    email: "neerajaanil1026@gmail.com",
    github: "https://github.com/neeraja-anil",
    linkedin: "https://www.linkedin.com/in/neeraja-anilkumar",
    resume: `${process.env.PUBLIC_URL}/Neeraja_P_Resume.pdf`,
};

export const summary = [
    "I'm a software engineer with 3+ years of experience, most of it on the backend. At Hatio Innovations I work in Java 17, Spring Boot, Apache Kafka and Oracle on a Bharat Bill Payment System (BBPS) platform that handles more than a million transactions a day.",
    "A lot of my work there has been modernizing legacy code: re-architecting a monolithic Kafka message model, migrating services from Java 7 to 17, and building a reusable framework that cut biller onboarding from 5 days to 2. I also support production releases, incident investigation and DC/DR exercises.",
    "Before that, at Nectar IT, I built React, TypeScript and GraphQL dashboards for IoT monitoring, so I'm comfortable on the front end too.",
    "I'm now looking for my next role, ideally on a backend team working with Java and Spring Boot.",
];

// The hero's test runner. Each test is a claim, and `evidence` is what backs it up.
export const tests = [
    { name: "writesModernJava", evidence: "Java 17 every day, and I migrated legacy services from Java 7 to 17." },
    { name: "buildsSpringBootServices", evidence: "Designs and extends REST APIs with Spring Boot, Hibernate/JPA and Oracle." },
    { name: "designsEventDrivenSystems", evidence: "Split a monolithic Kafka message model into dedicated contracts and modular services." },
    { name: "buildsReusableFrameworks", evidence: "A template-driven integration framework that cut onboarding from 5 days to 2." },
    { name: "makesSlowThingsFast", evidence: "Helped bring a report from nearly 2 hours down to under 5 minutes." },
    { name: "staysCalmInProduction", evidence: "Production releases, incident investigation and DC/DR exercises." },
    { name: "shipsReactFrontends", evidence: "React, TypeScript and GraphQL dashboards in my previous role at Nectar IT." },
    { name: "isOpenToNewRoles", evidence: "Yes! Backend roles with Java and Spring Boot are my first choice.", link: "contact" },
];

export const skippedTest = { name: "worksWithoutCoffee", reason: '@Disabled("known limitation")' };

export const experience = [
    {
        company: "Hatio Innovations",
        role: "Software Development Engineer I",
        period: "Jun 2024 — Present",
        location: "Kochi, Kerala",
        // `count` animates up to the value; `from`/`to` animates a before → after change.
        impact: [
            { count: 1000000, suffix: "+", label: "daily transactions on the platform" },
            { from: "5d", to: "2d", label: "biller onboarding time" },
            { from: "2h", to: "<5m", label: "reconciliation reports" },
            { from: "Java 7", to: "17", label: "legacy services migrated" },
        ],
        highlights: [
            {
                title: "Built and maintained backend services for a production BBPS platform",
                detail: "that processes 1M+ transactions daily, shipping payment, biller onboarding and bank integration features with REST APIs and Apache Kafka.",
            },
            {
                title: "Re-architected the BBPS-BOU module",
                detail: "by splitting a monolithic Kafka message model into dedicated contracts and refactoring the legacy codebase into modular services and interfaces.",
            },
            {
                title: "Designed a reusable, template-driven framework for biller integrations",
                detail: "that cut onboarding from 5 days to 2 (70–80% less effort) and made integrations consistent across the team.",
            },
            {
                title: "Planned, built and led the PII module,",
                detail: "covering secure data handling and encryption workflows through to end-to-end production support.",
            },
            {
                title: "Modernized legacy services from Java 7 to Java 17",
                detail: "while designing and extending REST APIs with Spring Boot, Hibernate/JPA and Oracle.",
            },
            {
                title: "Worked on the BBPS reconciliation module,",
                detail: "which brought report generation down from nearly 2 hours to under 5 minutes.",
            },
            {
                title: "Delivered BBPS Forex as one of two engineers on the feature,",
                detail: "implementing the backend services, API integrations and Forex biller onboarding.",
            },
            {
                title: "Helped design and build the UPMS COU application from scratch",
                detail: "as part of the TSP-BOU team.",
            },
            {
                title: "Supported production releases",
                detail: "for multiple bank and biller integrations, including deployments, post-release stabilization, incident investigation and DC/DR exercises.",
            },
        ],
        stack: ["Java 17", "Spring Boot", "Apache Kafka", "Oracle", "Hibernate/JPA", "Docker", "Jenkins"],
    },
    {
        company: "Nectar IT",
        role: "Software Engineer",
        period: "Nov 2023 — Jun 2024",
        location: "Kochi, Kerala",
        highlights: [
            {
                title: "Built responsive web apps for IoT asset monitoring",
                detail: "and management using React, TypeScript and GraphQL.",
            },
            {
                title: "Delivered real-time monitoring dashboards",
                detail: "with reusable UI components backed by GraphQL APIs.",
            },
            {
                title: "Created an internal MQTT monitoring tool",
                detail: "to validate message flows, make debugging easier and support IoT device communication.",
            },
            {
                title: "Shipped security-focused dashboard features",
                detail: "and worked with backend engineers on performance and system integration.",
            },
        ],
        stack: ["React", "TypeScript", "GraphQL", "MQTT"],
    },
];

export const skillGroups = ["Languages", "Backend", "Messaging & Data", "DevOps & Tools", "Quality & Security", "Frontend"];

// `where` and `note` answer "where has she actually used this?" in the skills explorer.
export const skills = [
    { name: "Java 17", group: "Languages", where: "Hatio", note: "My daily language. I migrated legacy BBPS services from Java 7 to Java 17." },
    { name: "SQL", group: "Languages", where: "Hatio", note: "Oracle-backed BBPS services and reconciliation reporting." },
    { name: "JavaScript", group: "Languages", where: "Nectar IT · Side projects", note: "Front-end work at Nectar IT and full-stack MERN side projects." },
    { name: "TypeScript", group: "Languages", where: "Nectar IT", note: "React + TypeScript dashboards for IoT asset monitoring." },
    { name: "Spring Boot", group: "Backend", where: "Hatio", note: "The core framework behind the BBPS REST APIs and services I work on." },
    { name: "Spring Data JPA", group: "Backend", where: "Hatio", note: "Persistence layer for BBPS services on Oracle." },
    { name: "Hibernate", group: "Backend", where: "Hatio", note: "ORM for BBPS services, alongside Spring Data JPA." },
    { name: "REST APIs", group: "Backend", where: "Hatio", note: "Designed payment, biller onboarding and bank integration APIs." },
    { name: "Microservices", group: "Backend", where: "Hatio", note: "Re-architected BBPS-BOU from a monolithic message model into modular services and interfaces." },
    { name: "Apache Kafka", group: "Messaging & Data", where: "Hatio", note: "The event backbone of the BBPS platform. I split a monolithic Kafka message model into dedicated contracts." },
    { name: "Oracle", group: "Messaging & Data", where: "Hatio", note: "Primary database for the BBPS platform." },
    { name: "MQTT", group: "Messaging & Data", where: "Nectar IT", note: "Built an internal MQTT monitoring tool to validate IoT message flows." },
    { name: "Docker", group: "DevOps & Tools", where: "Hatio", note: "Part of the build and release toolchain for BBPS services." },
    { name: "Jenkins", group: "DevOps & Tools", where: "Hatio", note: "CI/CD for production rollouts across distributed environments." },
    { name: "Maven", group: "DevOps & Tools", where: "Hatio", note: "Builds and dependency management for Spring Boot services." },
    { name: "Git", group: "DevOps & Tools", where: "Everywhere", note: "Version control on every project." },
    { name: "Linux", group: "DevOps & Tools", where: "Hatio", note: "Deployments, production investigation and DC/DR exercises." },
    { name: "Postman", group: "DevOps & Tools", where: "Hatio", note: "Testing and debugging bank and biller API integrations." },
    { name: "JUnit", group: "Quality & Security", where: "Hatio", note: "Unit tests for Spring Boot services." },
    { name: "Log4j2", group: "Quality & Security", where: "Hatio", note: "Logging that supports production issue investigation." },
    { name: "PII Encryption", group: "Quality & Security", where: "Hatio", note: "Planned and led the PII module: secure data handling and encryption workflows." },
    { name: "React", group: "Frontend", where: "Nectar IT · Side projects", note: "Real-time IoT dashboards at Nectar IT, plus the Hygge and E-cart side projects." },
    { name: "GraphQL", group: "Frontend", where: "Nectar IT", note: "Integrated GraphQL APIs to power real-time monitoring dashboards." },
    { name: "Redux Toolkit", group: "Frontend", where: "Side projects", note: "State management in the Hygge social app." },
];

export const projects = [
    {
        name: "Hygge",
        desc: "A full-stack social media app with real-time chat over Socket.io, JWT authentication and Redux Toolkit for state management.",
        stack: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
        github: "https://github.com/neeraja-anil/hygge-social-media-mern",
    },
    {
        name: "E-cart",
        desc: "An e-commerce site with separate admin and customer experiences, covering catalog management, cart and checkout.",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        github: "https://github.com/neeraja-anil/ecart-mern-project",
    },
];

export const education = {
    school: "University of Calicut",
    degree: "B.Sc. Computer Science",
    period: "2018 — 2021",
    location: "Malappuram, Kerala",
};
