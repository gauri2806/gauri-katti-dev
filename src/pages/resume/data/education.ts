
export interface EducationItem {
    year: string;
    degree: string;
    institution: string;
    location: string;
    result: string;
    featured?: boolean;
}

export const education: EducationItem[] = [
    {
        year: "2024",
        degree: "B.Tech in Computer Science and Engineering",
        institution:
            "Shri Guru Gobind Singhji Institute of Engineering and Technology",
        location: "Nanded, Maharashtra",
        result: "CGPA 8.28 / 10",
        featured: true,
    },
    {
        year: "2020",
        degree: "Higher Secondary (12th)",
        institution: "Shri Chaitanya Junior College",
        location: "Hyderabad, Telangana",
        result: "97.60%",
    },
    {
        year: "2018",
        degree: "Secondary (10th)",
        institution: "Sri Sri Ravishankar Vidya Mandir",
        location: "Dharashiv, Maharashtra",
        result: "94.80%",
    },
];
