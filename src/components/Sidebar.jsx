import { ChevronDown, FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { projects } from "@/projectsData";
import { experienceId, work } from "@/experienceData";
import { SpaceProfile } from "./SpaceProfile.jsx";

const tree = [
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

export const Sidebar = () => {
    const { pathname } = useLocation();

    return (
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-(--sidebar-w) shrink-0 overflow-y-auto border-r py-8 lg:block">
            <div className="mx-auto w-72 px-4">
            <SpaceProfile className="mb-6 px-2" />

            <p className="mb-2 px-2 text-xs font-medium uppercase tracking-wide text-muted">Pages</p>
            <ul className="space-y-0.5 text-sm">
                {tree.map((page) => {
                    const active = pathname === page.href;
                    return (
                        <li key={page.href}>
                            <Link
                                to={page.href}
                                className={`flex items-center gap-1.5 rounded px-2 py-1.5 transition-colors hover:bg-subtle ${active ? "bg-subtle font-medium text-accent" : ""}`}
                            >
                                <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform ${active ? "" : "-rotate-90"}`} />
                                <FileText className="h-3.5 w-3.5 shrink-0 text-muted" />
                                {page.name}
                            </Link>
                            {active && (
                                <ul className="mt-0.5 ml-5 space-y-0.5 border-l pl-2">
                                    {page.children.map((child) => (
                                        <li key={child.href}>
                                            <Link to={child.href} className="block truncate rounded px-2 py-1 text-muted transition-colors hover:bg-subtle hover:text-foreground">
                                                {child.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ul>
            </div>
        </aside>
    );
};
