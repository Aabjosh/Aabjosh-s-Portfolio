import { Link } from "react-router-dom";
import { CircleDot } from "lucide-react";

// GitHub-issue style title: open-issue icon sitting inline with the text, title, then #number.
// `size` is "sm" for the home table and "lg" for the project page headings.
export const IssueTitle = ({ project, href, size = "sm" }) => {
    const icon = size === "lg" ? "h-6 w-6" : "h-4 w-4";
    const title = href ? (
        <Link to={href} className="font-semibold hover:text-accent hover:underline">{project.title}</Link>
    ) : (
        <span className="font-semibold">{project.title}</span>
    );

    // Hovering the title gives the issue icon a faint purple glow
    return (
        <span className="group">
            <CircleDot
                aria-hidden="true"
                className={`mr-1.5 inline-block align-[-0.15em] text-accent transition-[filter] duration-200 group-hover:drop-shadow-[0_0_4px_var(--color-accent)] ${icon}`}
            />
            {title}
            <span className="ml-1.5 font-normal text-muted tabular-nums">#{project.key}</span>
        </span>
    );
};

// Key results shown at the top of a project write-up: a big value with a short label under it
export const Results = ({ items }) => (
    <ul className="mb-6 flex flex-wrap gap-x-8 gap-y-3 border-l-2 border-accent pl-4">
        {items.map((item) => (
            <li key={item.label}>
                <p className="text-lg leading-tight font-semibold">{item.value}</p>
                <p className="text-xs text-muted">{item.label}</p>
            </li>
        ))}
    </ul>
);

// Jira-style labels
export const Labels = ({ tags }) => (
    <ul className="flex flex-wrap gap-1">
        {tags.map((tag) => (
            <li
                key={tag}
                className="rounded-[3px] border bg-subtle px-1.5 text-xs leading-5 whitespace-nowrap text-foreground/80"
            >
                {tag}
            </li>
        ))}
    </ul>
);
