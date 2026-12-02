import { Link } from "react-router-dom"
import { CurrentDot, ExternalLink, Lozenge, Section, NotePanel, Table, Td } from "./Section.jsx"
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
                // Phones: rows of the same organization read as one card (no divider or gap between them)
                const mobileGroup = [
                    lastInGroup ? "" : "max-sm:border-b-0! max-sm:[&>td:last-child]:pb-1!",
                    r === 0 ? "" : "max-sm:[&>td:first-child]:pt-1!",
                ].join(" ");
                // Phones: indent roles and dates to line up with the organization name (past the logo)
                const mobileIndent = "max-sm:pl-[3.75rem]";
                return (
                    <tr
                        key={exp.name + role.position + role.timeframe}
                        id={r === 0 ? experienceId(exp) : undefined}
                        className={`scroll-mt-20 ${mobileGroup}`}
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
                                        <ExternalLink href={exp.external} className="font-semibold leading-snug transition-colors hover:text-accent">
                                            {exp.name}
                                        </ExternalLink>
                                        {exp.timeframe.includes("Present") && (
                                            <div className="mt-1"><Lozenge tone="accent">Current</Lozenge></div>
                                        )}
                                        {exp.tagline && <p className="mt-1.5 text-xs leading-snug text-muted">{exp.tagline}</p>}
                                    </div>
                                </div>
                            </Td>
                        )}
                        <Td className={`${divider} ${mobileIndent}`}>
                            <Link to={`/experience#${roleId(exp, role)}`} className="underline-offset-4 transition-colors hover:text-accent hover:underline">{role.position}</Link>
                            {role.timeframe.includes("Present") && <CurrentDot />}
                        </Td>
                        <Td className={`whitespace-nowrap text-sm text-muted tabular-nums ${divider} ${mobileIndent}`}>{role.timeframe}</Td>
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
            <Section id="experience" title="Experience Summary">
                <ExperiencePreview />

                <div className="mt-6">
                    <NotePanel>
                        Want more detail? <Link to="/experience" className="link font-medium">Read the full breakdown of my experience →</Link>
                    </NotePanel>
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
