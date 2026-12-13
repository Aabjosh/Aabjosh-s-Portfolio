import { Check, Link2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Copy-link button for a heading, like Confluence and GitHub. Put it inside a heading with the
// `group/heading` class: it fades in when you hover the heading (and stays faintly visible on touch screens).
export const HeadingAnchor = ({ id, label }) => {
    const { pathname } = useLocation();
    const [copied, setCopied] = useState(false);

    // Swap back to the link icon shortly after copying
    useEffect(() => {
        if (!copied) return;
        const timer = setTimeout(() => setCopied(false), 1500);
        return () => clearTimeout(timer);
    }, [copied]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(`${window.location.origin}${pathname}#${id}`);
            setCopied(true);
        } catch {
            // Clipboard blocked (e.g. insecure context): nothing to do
        }
    };

    const Icon = copied ? Check : Link2;
    return (
        <button
            type="button"
            onClick={copy}
            aria-label={`Copy link to ${label}`}
            title={copied ? "Link copied" : "Copy link"}
            className="ml-2 inline-flex cursor-pointer align-middle text-muted opacity-0 transition-opacity group-hover/heading:opacity-100 hover:text-accent focus-visible:opacity-100 [@media(hover:none)]:opacity-50"
        >
            <Icon className={`h-4 w-4 ${copied ? "text-[#22c55e]" : ""}`} />
        </button>
    );
};
