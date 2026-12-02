import { Link } from "react-router-dom";
import { projects } from "@/projectsData";
import { Section, NotePanel, Table, Td } from "./Section.jsx";
import { IssueTitle, Labels } from "./ProjectBits.jsx";

export const ProjectsSection = () => {
    return (
        <Section id="projects" title="Project Summary">
            <Table headers={["Image", "Project", "Stack"]}>
                {/* Only featured projects; `i` stays the index in the full list so links match the Projects page */}
                {projects.map((project, i) => !project.featured ? null : (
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
                            <p className="leading-snug">
                                <IssueTitle project={project} href={`/projects#project-${i}`} />
                            </p>
                            <p className="mt-1 text-sm text-muted">{project.description_simple}</p>
                        </Td>
                        <Td className="min-w-36">
                            <Labels tags={project.tags} />
                        </Td>
                    </tr>
                ))}
            </Table>

            <div className="mt-6">
                <NotePanel>
                    These are just a few of my projects.{" "}
                    <Link to="/projects" className="link font-medium">See all of them with full write-ups →</Link>
                </NotePanel>
            </div>
        </Section>
    );
};
