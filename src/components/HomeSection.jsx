import links from "@/links.json"
import { ExternalLink, InfoPanel } from "./Section.jsx"

// Sits under the page details on the home page: photo + tagline, then quick links.
export const HomeSection = () => {
    return (
        <div className="mt-5 space-y-4">
            <div className="flex items-center gap-5">
                <img
                    src="/1764649157771.jpg"
                    alt="Aabjosh Singh"
                    className="h-20 w-20 shrink-0 rounded-full border object-cover sm:h-24 sm:w-24"
                />
                <div>
                    <p className="text-2xl font-semibold tracking-tight">Aabjosh Singh</p>
                    <p className="mt-0.5 text-lg leading-snug">
                        Firmware @ <ExternalLink href="https://www.ndigital.com/">NDI</ExternalLink>
                        <span className="text-muted"> · </span>
                        Mechatronics Engineering @ UWaterloo
                    </p>
                </div>
            </div>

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
