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

    return (
        <>
            <CircleDot
                aria-hidden="true"
                className={`mr-1.5 inline-block align-[-0.15em] text-success-foreground ${icon}`}
            />
            {title}
            <span className="ml-1.5 font-normal text-muted tabular-nums">#{project.key}</span>
        </>
    );
};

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
