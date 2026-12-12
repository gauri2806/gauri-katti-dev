
export interface Achievement {
    number: string;
    title: string;
    category: string;
    description: string;
}

export const achievements: Achievement[] = [
    {
        number: "01",
        title: "CodeSpire Ideathon",
        category: "Ideathon",
        description:
            "Secured AIR 9 in the CodeSpire Ideathon organized by Acropolis Institute of Technology and Research.",
    },
    {
        number: "02",
        title: "Smart India Hackathon",
        category: "Hackathon",
        description:
            "Team secured 1st place in the Smart India Hackathon Internal Round 2022.",
    },
    {
        number: "03",
        title: "TIAA Inter College Hackathon",
        category: "Hackathon",
        description:
            "Team secured 1st place in the TIAA Inter College Hackathon 2023.",
    },
    {
        number: "04",
        title: "DD ROBOCON 2023",
        category: "Robotics",
        description:
            "Served as Vice-Captain of the RNXG Robotics Team, coordinating approximately 40 students and representing the team at DD ROBOCON 2023, scoring 97/100 and 96/100 in competition rounds.",
    },
];
