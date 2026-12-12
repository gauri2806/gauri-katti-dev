
export interface ExperienceHighlight {
    title: string;
    description: string;
    technologies: string[];
}

export interface ExperienceItem {
    role: string;
    company: string;
    context?: string;
    location: string;
    period: string;
    highlight?: ExperienceHighlight;
    points: string[];
}

export const experiences: ExperienceItem[] = [
    {
        role: "Software Development Engineer",
        company: "Connecticus Technologies Pvt Ltd",
        context: "Client: Siemens DISW",
        location: "Pune, India",
        period: "Mar 2025 — Present",

        highlight: {
            title: "Configurable Verification Results",
            description:
                "Independently implemented a configurable verification results feature for a Ford-driven customer requirement, integrating backend APIs, dynamic user-defined color rendering, result persistence, validation, and backward compatibility.",
            technologies: [
                "React.js",
                "JavaScript",
                "REST APIs",
                "Dynamic UI",
                "State Management",
            ],
        },

        points: [
            "Integrated frontend APIs for a backend-managed multi-agent Orchestrator workflow involving 2–3 agents, implementing agent-wise response rendering and execution states.",
            "Implemented Server-Sent Events (SSE) for real-time progress updates and polling-based status tracking for asynchronous workflows.",
            "Resolved 15+ customer-reported and internal defects across React.js applications through debugging and root-cause analysis.",
            "Optimized frontend performance by reducing redundant API calls, preventing unnecessary re-renders, implementing debouncing, removing redundant event publishers, and optimizing batch job calls.",
            "Improved module-level Jest test coverage by 27% (relative), reaching 96% overall coverage; resolved critical Coverity findings, bringing the critical defect backlog to zero.",
        ],
    },
    {
        role: "Graduate Trainee Engineer",
        company: "Connecticus Technologies Pvt Ltd",
        context: "Client: Siemens DISW",
        location: "Pune, India",
        period: "Aug 2024 — Feb 2025",
        points: [
            "Debugged and resolved frontend defects in Siemens Teamcenter Active Workspace, improving exception handling, application reliability, and user-facing functionality.",
            "Performed root-cause analysis of production issues, implemented fixes, and wrote Jest test cases to validate functionality and prevent regressions.",
        ],
    },
    {
        role: "Software Development Engineer Intern",
        company: "Connecticus Technologies Pvt Ltd",
        location: "Pune, India",
        period: "Jan 2024 — Jul 2024",
        points: [
            "Developed frontend features using React.js and JavaScript, integrating REST APIs into web application workflows.",
            "Integrated Jira REST APIs to support task-tracking workflows and tested API interactions using Postman.",
        ],
    },
];
