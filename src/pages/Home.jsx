import { PageLayout } from "../components/PageLayout.jsx";
import { HomeSection } from "../components/HomeSection.jsx";
import { AboutSection } from "../components/AboutSection.jsx";
import { ProjectsSection } from "../components/ProjectsSection.jsx";
import { ExperienceSection } from "../components/ExperienceSection.jsx";
import { ContactSection } from "../components/ContactSection.jsx";
import { experienceId, work } from "@/experienceData";
import { projects } from "@/projectsData";

const toc = [
    { name: "About Me", href: "/#about" },
    {
        name: "Projects",
        href: "/#projects",
        children: projects.map((p, i) => ({ name: p.title, href: `/#home-project-${i}` })),
    },
    {
        name: "Experience",
        href: "/#experience",
        children: work.map((exp) => ({
            name: exp.position ? `${exp.position}, ${exp.name.replace(/ \(.*\)/, "")}` : exp.name,
            href: `/#${experienceId(exp)}`,
        })),
    },
    { name: "Education", href: "/#education" },
    { name: "Contact", href: "/#contact" },
];

export const Home = () => {
    return (
        <PageLayout title="Home" intro={<HomeSection />} toc={toc}>
            <AboutSection />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection />
        </PageLayout>
    );
};
