import { projects } from "@/projectsData";
import { experienceId, work } from "@/experienceData";

// The sidebar's page tree. Also used by useNavFlip to count how many pages/sections you skipped.
export const tree = [
    {
        name: "Home",
        href: "/",
        children: [
            { name: "About Me", href: "/#about" },
            { name: "Project Summary", href: "/#projects" },
            { name: "Experience Summary", href: "/#experience" },
            { name: "Education", href: "/#education" },
            { name: "Contact", href: "/#contact" },
        ],
    },
    {
        name: "Projects",
        href: "/projects",
        children: projects.map((p, i) => ({ name: p.title, href: `/projects#project-${i}` })),
    },
    {
        name: "Experience",
        href: "/experience",
        children: work.map((exp) => ({ name: exp.name, href: `/experience#${experienceId(exp)}` })),
    },
];

// Every page and section in sidebar order, as hrefs
export const flatTree = tree.flatMap((page) => [page.href, ...page.children.map((child) => child.href)]);
