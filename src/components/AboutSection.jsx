import { ExternalLink, Section, Table, Td, Th } from "./Section.jsx"

export const AboutSection = () => {
    return (
        <Section id="about" title="About Me">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <img
                    src="/1764649157771.jpg"
                    alt="Aabjosh Singh"
                    className="h-28 w-28 shrink-0 rounded-md border object-cover"
                />
                <div className="space-y-4">
                    <p>
                        Since 2021, I’ve been involved with autonomous robotics and accessible
                        medical tech, leading teams in design and prototyping.
                    </p>
                    <p>
                        Currently, you'll find me working in the MedTech industry building systems
                        for surgical navigation, or building assistive tech for KidsAbility in my downtime.
                    </p>
                </div>
            </div>

            <div className="mt-8">
                <Table>
                    <tr>
                        <Th className="w-36">Building</Th>
                        <Td>
                            Devices, apps and systems that improve daily life with integrated
                            hardware, software, and actuators.
                        </Td>
                    </tr>
                    <tr>
                        <Th className="w-36">Developing</Th>
                        <Td>
                            Embedded Linux firmware for surgical navigation systems at <ExternalLink href="https://www.ndigital.com/">NDI</ExternalLink>,
                            and Myomap, an EMG switch with Zephyr RTOS firmware, for <ExternalLink href="https://www.kidsability.ca/">KidsAbility</ExternalLink>.
                        </Td>
                    </tr>
                </Table>
            </div>
        </Section>
    )
}
