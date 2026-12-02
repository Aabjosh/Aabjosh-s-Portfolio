import links from "@/links.json"
import { ExternalLink, Section, Table, Td, Th } from "./Section.jsx"

const rows = [
  { label: "Email", value: <a href={links.email.address} className="link">{links.email.name}</a> },
  { label: "LinkedIn", value: <ExternalLink href={links.linkedin.address}>{links.linkedin.name}</ExternalLink> },
  { label: "GitHub", value: <ExternalLink href={links.github}>{links.github.replace("https://", "")}</ExternalLink> },
  { label: "Instagram", value: <ExternalLink href={links.instagram.address}>{links.instagram.name}</ExternalLink> },
]

export const ContactSection = () => {
  return (
    <Section id="contact" title="Contact">
      <p className="mb-6">
        Want to have a chat, schedule a call, or work on a project? I'd love to hear from you.
      </p>

      <Table>
        {rows.map((row) => (
          <tr key={row.label}>
            <Th className="w-36">{row.label}</Th>
            <Td>{row.value}</Td>
          </tr>
        ))}
      </Table>
    </Section>
  );
};
