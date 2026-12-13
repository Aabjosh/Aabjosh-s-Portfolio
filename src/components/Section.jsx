import { CircleAlert, Info } from "lucide-react";
import { HeadingAnchor } from "./HeadingAnchor.jsx";

export const Section = ({ id, title, children }) => (
    <section id={id} className="scroll-mt-20 pt-12">
        <h2 className="group/heading mb-5 text-2xl font-semibold tracking-tight">
            {title}
            {id && <HeadingAnchor id={id} label={title} />}
        </h2>
        {children}
    </section>
);

export const ExternalLink = ({ href, children, className = "link" }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
    </a>
);

// Confluence-style info panel
export const InfoPanel = ({ children }) => (
    <div className="flex gap-3 rounded-md bg-info px-4 py-3 text-[15px]">
        <Info className="mt-1 h-4 w-4 shrink-0 text-accent" />
        <div>{children}</div>
    </div>
);

// Confluence-style note panel (yellow, with an exclamation mark) for "see more" call-outs
export const NotePanel = ({ children }) => (
    <div className="flex gap-3 rounded-md bg-highlight px-4 py-3 text-[15px]">
        <CircleAlert className="mt-1 h-4 w-4 shrink-0 text-highlight-foreground" />
        <div>{children}</div>
    </div>
);

// Small green dot beside a role that's still ongoing
export const CurrentDot = () => (
    <span className="ml-2 inline-block h-2 w-2 rounded-full bg-[#22c55e] align-middle live-dot" title="Current role">
        <span className="sr-only">(current role)</span>
    </span>
);

// Tiny legend explaining the green dot
export const CurrentKey = ({ className = "" }) => (
    <p className={`flex items-center gap-1.5 text-xs text-muted ${className}`}>
        <span className="live-dot h-2 w-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
        Current role
    </p>
);

// Confluence-style status lozenge
// tone: "success" (green, e.g. Current), "inverse" (muted fill, e.g. Author),
// "highlight" (yellow), "danger" (red), "accent" (purple) or "neutral" (grey)
const LOZENGE_TONES = {
    success: "bg-success text-success-foreground",
    highlight: "bg-highlight text-highlight-foreground",
    inverse: "bg-muted text-background",
    danger: "bg-danger text-danger-foreground",
    accent: "bg-info text-accent",
    neutral: "border bg-subtle text-muted",
};

export const Lozenge = ({ children, tone = "highlight" }) => {
    const colours = LOZENGE_TONES[tone];
    return (
        <span className={`inline-block rounded-[3px] px-1.5 text-[11px] font-semibold uppercase leading-5 tracking-wide ${colours}`}>
            {children}
        </span>
    );
};

// Confluence-style table. Pass `headers` for a header row, rows as children.
// On phones each row stacks into a card (cells one under another) instead of squeezing columns.
const mobileStack = [
    "max-sm:block max-sm:[&_tbody]:block max-sm:[&_tr]:block max-sm:[&_td]:block max-sm:[&_th]:block",
    "max-sm:[&_td]:w-auto max-sm:[&_th]:w-auto max-sm:[&_td]:min-w-0",
    // Card spacing sits on the first/last data cells (not the row), so grey label cells reach the edges
    "max-sm:[&_td]:py-1 max-sm:[&_td:first-child]:pt-3 max-sm:[&_td:last-child]:pb-3",
].join(" ");

export const Table = ({ headers, children }) => (
    <div className="overflow-x-auto rounded-md border bg-background">
        <table className={`w-full text-left text-[15px] ${mobileStack}`}>
            {headers && (
                <thead className="bg-subtle text-sm max-sm:hidden">
                    <tr>
                        {headers.map((h) => (
                            <th key={h} className="whitespace-nowrap border-b px-4 py-2 font-medium">{h}</th>
                        ))}
                    </tr>
                </thead>
            )}
            {/* Row dividers: on cells for the desktop table, on whole rows for the stacked mobile cards */}
            <tbody className="sm:[&>tr:not(:last-child)>*]:border-b max-sm:[&>tr:not(:last-child)]:border-b">{children}</tbody>
        </table>
    </div>
);

export const Td = ({ className = "", children, ...props }) => (
    <td className={`px-4 py-3 align-top ${className}`} {...props}>{children}</td>
);

// Row-header cell (label column in key/value tables)
export const Th = ({ className = "", children }) => (
    <th scope="row" className={`bg-subtle px-4 py-3 align-top text-sm font-medium ${className}`}>{children}</th>
);
