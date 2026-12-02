/* global __BUILD_DATE__ */
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Navbar } from "./Navbar.jsx";
import { Sidebar } from "./Sidebar.jsx";
import { Footer } from "./Footer.jsx";
import { CircuitBackground } from "./CircuitBackground.jsx";
import { SPACE_NAME } from "@/siteConfig";

// Stamped by Vite at build time (see vite.config.js), so it updates on every deploy.
const revisionDate = new Date(__BUILD_DATE__).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
});

// One section: a toggle arrow when it has entries (collapsed by default), otherwise a solid bullet.
const TocItem = ({ item }) => {
    const [open, setOpen] = useState(false);
    const hasChildren = item.children?.length > 0;

    return (
        <li>
            <div className="flex items-center gap-1.5">
                {hasChildren ? (
                    <button
                        type="button"
                        onClick={() => setOpen((prev) => !prev)}
                        aria-expanded={open}
                        aria-label={`${open ? "Collapse" : "Expand"} ${item.name}`}
                        className="flex h-5 w-5 items-center justify-center rounded text-muted transition-colors hover:bg-subtle hover:text-foreground"
                    >
                        <ChevronRight className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-90" : ""}`} />
                    </button>
                ) : (
                    <span className="flex h-5 w-5 items-center justify-center" aria-hidden="true">
                        <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                    </span>
                )}
                <Link to={item.href} className="link">{item.name}</Link>
                {hasChildren && <span className="text-muted">({item.children.length})</span>}
            </div>

            {hasChildren && open && (
                <ul className="mt-1 mb-1.5 ml-[1.625rem] list-[circle] space-y-0.5 pl-4 marker:text-muted">
                    {item.children.map((child) => (
                        <li key={child.href}>
                            <Link to={child.href} className="text-muted transition-colors hover:text-accent">
                                {child.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
};

const TableOfContents = ({ items }) => (
    <nav className="mt-6 hidden md:block" aria-label="Table of Contents">
        <p className="mb-2 text-sm font-medium">Table of Contents</p>
        <ul className="space-y-1 text-sm">
            {items.map((item) => <TocItem key={item.href} item={item} />)}
        </ul>
    </nav>
);

// Confluence-style page: space sidebar, breadcrumbs, title, page details, intro, contents, body.
export const PageLayout = ({ breadcrumbs = [], title, intro, toc, children }) => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView();
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    const crumbs = [{ name: SPACE_NAME, href: "/" }, ...breadcrumbs];

    return (
        <div className="min-h-screen overflow-x-clip">
            <CircuitBackground />
            {/* Faint northern-lights glow along the bottom of the screen */}
            <div aria-hidden="true" className="aurora pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-[217px] overflow-hidden lg:left-(--sidebar-w)">
                <span className="aurora-band aurora-purple" />
                <span className="aurora-band aurora-blue" />
                <span className="aurora-band aurora-green" />
                <span className="aurora-band aurora-yellow" />
            </div>
            <Navbar />
            <div className="flex lg:pr-(--side-gutter)">
                <Sidebar />
                <main className="min-w-0 flex-1 px-6 md:px-12">
                    <div className="mx-auto max-w-3xl">
                        <header className="pt-8 pb-2">
                            <nav className="flex flex-wrap gap-1.5 text-sm text-muted">
                                {crumbs.map((crumb) => (
                                    <span key={crumb.name} className="flex gap-1.5">
                                        <Link to={crumb.href} className="hover:text-foreground hover:underline">
                                            {crumb.name}
                                        </Link>
                                        <span>/</span>
                                    </span>
                                ))}
                            </nav>
                            <h1 className="mt-2 text-4xl font-semibold tracking-tight">{title}</h1>

                            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 rounded-md border bg-background px-4 py-2.5 text-sm">
                                <dt className="text-muted">Author:</dt>
                                <dd className="font-medium">Aabjosh Singh</dd>
                                <dt className="text-muted">Revision Date:</dt>
                                <dd>{revisionDate}</dd>
                            </dl>

                            {intro}

                            {toc && <TableOfContents items={toc} />}
                        </header>

                        {children}

                        <Footer />
                    </div>
                </main>
            </div>
        </div>
    );
};
