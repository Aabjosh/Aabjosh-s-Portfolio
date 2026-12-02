import { ExternalLink, Lozenge, Section, Table, Td } from "./Section.jsx"
import { education, experienceId, work } from "@/experienceData"

const Bullets = ({ items }) => (
    <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-muted marker:text-border">
        {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
)

export const ExperienceSection = () => {
    return (
        <>
            <Section id="experience" title="Experience">
                <Table headers={["Organization", "Role", "Dates"]}>
                    {work.flatMap((exp) => {
                        // Every entry becomes one row per role; single-role entries are a list of one.
                        const roles = exp.roles ?? [{ position: exp.position, timeframe: exp.timeframe, bullets: exp.bullets }];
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
                                                </div>
                                            </div>
                                        </Td>
                                    )}
                                    <Td className={divider}>
                                        <p className="font-medium">{role.position}</p>
                                        {role.bullets && <Bullets items={role.bullets} />}
                                    </Td>
                                    <Td className={`whitespace-nowrap text-sm text-muted tabular-nums ${divider}`}>{role.timeframe}</Td>
                                </tr>
                            );
                        });
                    })}
                </Table>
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
