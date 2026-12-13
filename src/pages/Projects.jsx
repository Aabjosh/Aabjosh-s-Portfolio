import { PageLayout } from "../components/PageLayout.jsx";
import { ExternalLink, InfoPanel } from "../components/Section.jsx";
import { IssueTitle, Labels, Results } from "../components/ProjectBits.jsx";
import { HeadingAnchor } from "../components/HeadingAnchor.jsx";
import { projects } from "@/projectsData";

export const Projects = () => {
    return (
        <PageLayout
            title="Projects"
            toc={projects.map((p) => ({ name: p.title, href: `/projects#${p.anchor}` }))}
        >
            <div className="mt-6">
                <InfoPanel>A closer look at some systems and software I've built.</InfoPanel>
            </div>

            {projects.map((project) => (
                <article key={project.title} id={project.anchor} className="flow-root scroll-mt-20 pt-12">
                    <h2 className="group/heading text-2xl tracking-tight">
                        <IssueTitle project={project} size="lg" />
                        <HeadingAnchor id={project.anchor} label={project.title} />
                    </h2>
                    <div className="mt-2 mb-6">
                        <Labels tags={project.tags} />
                    </div>

                    {/* Headline numbers first, before the write-up */}
                    {project.results && <Results items={project.results} />}

                    {project.image && (
                        <figure className="mb-4 overflow-hidden rounded-md border bg-subtle sm:float-right sm:mb-2 sm:ml-6 sm:w-56">
                            <img src={project.image} alt={project.title} style={{ objectPosition: project.imagePosition }} className="aspect-video w-full object-cover sm:aspect-[4/3]" />
                        </figure>
                    )}

                    <div className="space-y-4 text-[15px]">
                        {project.description.map((para, j) => (
                            <p key={j}>{para}</p>
                        ))}
                    </div>

                    {project.projectLink !== "NO_LINK" && (
                        <ExternalLink href={project.projectLink} className="link mt-6 inline-block text-sm">
                            Read more →
                        </ExternalLink>
                    )}
                </article>
            ))}
        </PageLayout>
    );
};
