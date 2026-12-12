
export interface SkillGroup {
    title: string;
    skills: string[];
}

export const skillGroups: SkillGroup[] = [
    {
        title: "Frontend",
        skills: [
            "React.js",
            "JavaScript (ES6+)",
            "TypeScript",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "Material UI",
            "React-Bootstrap",
        ],
    },
    {
        title: "State Management",
        skills: [
            "React Hooks",
            "Context API",
            "Redux Toolkit",
            "Zustand",
            "TanStack Query",
        ],
    },
    {
        title: "Performance",
        skills: [
            "Memoization",
            "Lazy Loading",
            "Debouncing",
            "React Rendering Optimization",
        ],
    },
    {
        title: "API Integration",
        skills: [
            "REST APIs",
            "Axios",
            "Server-Sent Events (SSE)",
            "Asynchronous API Handling",
        ],
    },
    {
        title: "Backend",
        skills: [
            "Node.js",
            "Express.js",
            "MongoDB",
        ],
    },
    {
        title: "Testing & Tools",
        skills: [
            "Jest",
            "Chrome DevTools",
            "React DevTools",
            "Postman",
            "Git",
            "GitHub",
        ],
    },
];
