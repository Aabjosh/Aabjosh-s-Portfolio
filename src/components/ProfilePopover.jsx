import { useEffect, useRef, useState } from "react";
import { DocumentFilled, GitHubFilled, LinkedInFilled, MailFilled } from "./FilledIcons.jsx";
import links from "@/links.json";
import { funFacts } from "@/funFacts";
import { UserAvatar } from "./UserAvatar.jsx";

const POPUP_WIDTH = 288; // px

const profileLinks = [
    { name: "Email", href: links.email.address, icon: MailFilled, external: false },
    { name: "LinkedIn", href: links.linkedin.address, icon: LinkedInFilled, external: true },
    { name: "GitHub", href: links.github, icon: GitHubFilled, external: true },
    { name: "Resume", href: links.cv, icon: DocumentFilled, external: true },
];

// My avatar as a button: clicking it opens a small profile card with my status, links and a
// random fun fact. The card is positioned on screen (not inside the sidebar) so it never gets clipped.
export const ProfilePopover = ({ active = false, size }) => {
    const buttonRef = useRef(null);
    const cardRef = useRef(null);
    const [position, setPosition] = useState(null); // null = closed
    const [fact, setFact] = useState(0);

    const open = () => {
        const rect = buttonRef.current.getBoundingClientRect();
        const left = Math.max(12, Math.min(rect.left, window.innerWidth - POPUP_WIDTH - 12));
        setFact(Math.floor(Math.random() * funFacts.length));
        setPosition({ top: rect.bottom + 12, left });
    };
    const close = () => setPosition(null);

    // Close on outside click, Escape, scroll or resize
    useEffect(() => {
        if (!position) return;
        const onPointerDown = (e) => {
            if (!cardRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) close();
        };
        const onKey = (e) => {
            if (e.key === "Escape") {
                close();
                buttonRef.current?.focus();
            }
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKey);
        window.addEventListener("scroll", close, true);
        window.addEventListener("resize", close);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKey);
            window.removeEventListener("scroll", close, true);
            window.removeEventListener("resize", close);
        };
    }, [position]);

    return (
        <>
            <button
                ref={buttonRef}
                type="button"
                onClick={() => (position ? close() : open())}
                aria-haspopup="dialog"
                aria-expanded={Boolean(position)}
                aria-label="Show profile"
                className="flex shrink-0 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
                <UserAvatar active={active} size={size} />
            </button>

            {position && (
                <div
                    ref={cardRef}
                    role="dialog"
                    aria-label="Aabjosh Singh's profile"
                    style={{ top: position.top, left: position.left, width: POPUP_WIDTH }}
                    className="fixed z-50 rounded-md border bg-background p-4 text-sm shadow-lg"
                >
                    {/* Photo, with a stack the same height beside it: name, link icons, status */}
                    <div className="flex items-center gap-4">
                        <UserAvatar size="h-16 w-16" />
                        <div className="flex h-16 flex-col justify-between">
                            <p className="font-medium leading-none">Aabjosh Singh</p>
                            <ul className="flex items-center gap-3">
                                {profileLinks.map((link) => {
                                    const Icon = link.icon;
                                    return (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                                aria-label={link.name}
                                                title={link.name}
                                                className="block text-muted transition-colors hover:text-accent"
                                            >
                                                <Icon className="h-4 w-4" />
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                            <p className="flex items-center gap-1.5 text-xs leading-none text-muted">
                                <span className="live-dot h-2 w-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
                                Active
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 rounded-md bg-subtle px-3 py-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Fun fact</p>
                        <p className="mt-1 leading-snug">{funFacts[fact]}</p>
                    </div>
                </div>
            )}
        </>
    );
};
