import { Link } from "react-router-dom"
import { ExternalLink, Lozenge, Section, SuccessPanel, Table, Td } from "./Section.jsx"
import { education, experienceId, roleId, rolesOf, work } from "@/experienceData"

// Compact preview for the home page: one row per role, the organization cell spans all of its roles,
// and each position links to its section on the Experience page.
const ExperiencePreview = () => (
    <Table headers={["Organization", "Role", "Dates"]}>
        {work.flatMap((exp) => {
            const roles = rolesOf(exp);
            return roles.map((role, r) => {
                const lastInGroup = r === roles.length - 1;
                // Dashed line between roles of the same organization, solid between organizations
                const divider = lastInGroup ? "" : "border-dashed";
                return (
                    <tr
                        key={exp.name + role.position + role.timeframe}
                        id={r === 0 ? experienceId(exp) : undefined}
                        className="scroll-mt-20"
                    >
                        {r === 0 && (
                            <Td className="w-52" rowSpan={roles.length}>
                                <div className="flex items-start gap-3">
                                    <img
                                        src={exp.picture}
                                        alt=""
                                        className="h-8 w-8 shrink-0 rounded-full border bg-white object-contain p-1"
                                    />
                                    <div>
                                        <ExternalLink href={exp.external} className="font-medium leading-snug transition-colors hover:text-accent">
                                            {exp.name}
                                        </ExternalLink>
                                        {exp.timeframe.includes("Present") && (
                                            <div className="mt-1"><Lozenge>Current</Lozenge></div>
                                        )}
                                        {exp.tagline && <p className="mt-1.5 text-xs leading-snug text-muted">{exp.tagline}</p>}
                                    </div>
                                </div>
                            </Td>
                        )}
                        <Td className={divider}>
                            <Link to={`/experience#${roleId(exp, role)}`} className="link">{role.position}</Link>
                        </Td>
                        <Td className={`whitespace-nowrap text-sm text-muted tabular-nums ${divider}`}>{role.timeframe}</Td>
                    </tr>
                );
            });
        })}
    </Table>
)

// Home page: compact preview + link to the full Experience page, then Education
export const ExperienceSection = () => {
    return (
        <>
            <Section id="experience" title="Experience">
                <ExperiencePreview />

                <div className="mt-6">
                    <SuccessPanel>
                        Want more detail? <Link to="/experience" className="link font-medium">Read the full breakdown of my experience →</Link>
                    </SuccessPanel>
                </div>
            </Section>

            <Section id="education" title="Education">
                <Table headers={["Institution", "Program", "Dates"]}>
                    {education.map((edu) => (
                        <tr key={edu.name}>
                            <Td className="w-52 font-medium">{edu.name}</Td>
                            <Td>
                                {edu.subject}
                                <p className="mt-1 text-sm text-muted">{edu.stats.join(" · ")}</p>
                            </Td>
                            <Td className="whitespace-nowrap text-sm text-muted tabular-nums">{edu.timeframe}</Td>
                        </tr>
                    ))}
                </Table>
            </Section>
        </>
    )
}
