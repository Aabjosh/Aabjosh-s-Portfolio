import links from "@/links.json"
import { ExternalLink, InfoPanel } from "./Section.jsx"

// Sits under the page details on the home page.
export const HomeSection = () => {
    return (
        <div className="mt-5">
            <InfoPanel>
                Quick links:{" "}
                <a href={links.email.address} className="link">Email</a>
                {" · "}
                <ExternalLink href={links.linkedin.address}>LinkedIn</ExternalLink>
                {" · "}
                <ExternalLink href={links.github}>GitHub</ExternalLink>
                {" · "}
                <ExternalLink href={links.cv}>Resume</ExternalLink>
            </InfoPanel>
        </div>
    )
}
