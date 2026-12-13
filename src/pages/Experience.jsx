import { PageLayout } from "../components/PageLayout.jsx";
import { CurrentDot, CurrentKey, ExternalLink, InfoPanel, Table, Td } from "../components/Section.jsx";
import { HeadingAnchor } from "../components/HeadingAnchor.jsx";
import { OrgLogo } from "../components/OrgLogo.jsx";
import { experienceId, roleId, rolesOf, work } from "@/experienceData";

const Bullets = ({ items }) => (
    <ul className="list-disc space-y-1 pl-4 text-sm marker:text-muted">
        {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
);

// One section per organization: logo + name + tagline, then a Position / Work and Progress table.
const OrganizationSection = ({ exp }) => (
    <section id={experienceId(exp)} className="scroll-mt-20 pt-12">
        <div className="mb-5 flex items-center gap-3">
            <OrgLogo exp={exp} size="lg" />
            <div>
                <h2 className="group/heading flex flex-wrap items-center gap-x-2 gap-y-1 text-2xl font-semibold tracking-tight">
                    <ExternalLink href={exp.external} className="transition-colors hover:text-accent">
                        {exp.name}
                    </ExternalLink>
                    <HeadingAnchor id={experienceId(exp)} label={exp.name} />
                </h2>
                {exp.tagline && <p className="mt-0.5 text-sm text-muted">{exp.tagline}</p>}
            </div>
        </div>

        <Table headers={["Position", "Work and Progress"]}>
            {rolesOf(exp).map((role) => (
                <tr key={role.position + role.timeframe}>
                    <Td className="w-56 scroll-mt-20" id={roleId(exp, role)}>
                        <p className="font-medium">
                            {role.position}
                            {role.timeframe.includes("Present") && <CurrentDot />}
                        </p>
                        <p className="mt-0.5 text-sm text-muted tabular-nums">{role.timeframe}</p>
                    </Td>
                    <Td>{role.bullets && <Bullets items={role.bullets} />}</Td>
                </tr>
            ))}
        </Table>
    </section>
);

export const Experience = () => {
    return (
        <PageLayout
            title="Experience"
            toc={work.map((exp) => ({
                name: exp.name,
                href: `/experience#${experienceId(exp)}`,
                children: exp.roles?.map((role) => ({ name: `${role.position} (${role.timeframe})`, href: `/experience#${roleId(exp, role)}` })),
            }))}
        >
            <div className="mt-6">
                <InfoPanel>A detailed outline of my roles, what I worked on and what I delivered.</InfoPanel>
                <CurrentKey className="mt-3" />
            </div>

            {work.map((exp) => (
                <OrganizationSection key={exp.name} exp={exp} />
            ))}
        </PageLayout>
    );
};
