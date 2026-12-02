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
                    {work.map((exp) => (
                        <tr key={exp.name + exp.timeframe} id={experienceId(exp)} className="scroll-mt-20">
                            <Td className="w-52">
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
                            <Td>
                                {exp.position && <p className="font-medium">{exp.position}</p>}
                                {exp.bullets && <Bullets items={exp.bullets} />}
                                {exp.roles?.map((role) => (
                                    <div key={role.position + role.timeframe} className="mt-4 first:mt-0">
                                        <p className="font-medium">
                                            {role.position}
                                            <span className="ml-2 text-sm font-normal text-muted">{role.timeframe}</span>
                                        </p>
                                        <Bullets items={role.bullets} />
                                    </div>
                                ))}
                            </Td>
                            <Td className="whitespace-nowrap text-sm text-muted tabular-nums">{exp.timeframe}</Td>
                        </tr>
                    ))}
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
