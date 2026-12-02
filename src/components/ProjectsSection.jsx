import { Link } from "react-router-dom";
import { projects } from "@/projectsData";
import { Section, SuccessPanel, Table, Td } from "./Section.jsx";

export const ProjectsSection = () => {
    return (
        <Section id="projects" title="Projects">
            <Table headers={["Image", "Project", "Stack"]}>
                {projects.map((project, i) => (
                    <tr key={project.title} id={`home-project-${i}`} className="group scroll-mt-20">
                        <Td className="w-28 pr-0">
                            <Link to={`/projects#project-${i}`}>
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt=""
                                        loading="lazy"
                                        style={{ objectPosition: project.imagePosition }}
                                        className="h-14 w-24 rounded border object-cover opacity-85 transition-opacity group-hover:opacity-100"
                                    />
                                ) : (
                                    <div className="h-14 w-24 rounded border bg-subtle" />
                                )}
                            </Link>
                        </Td>
                        <Td>
                            <Link to={`/projects#project-${i}`} className="font-medium transition-colors hover:text-accent">
                                {project.title}
                            </Link>
                            <p className="mt-1 text-sm text-muted">{project.description_simple}</p>
                        </Td>
                        <Td className="min-w-36 text-sm text-muted">{project.tags.join(", ")}</Td>
                    </tr>
                ))}
            </Table>

            <div className="mt-6">
                <SuccessPanel>
                    Want the in-depth version? <Link to="/projects" className="link font-medium">Read the full project write-ups →</Link>
                </SuccessPanel>
            </div>
        </Section>
    );
};
