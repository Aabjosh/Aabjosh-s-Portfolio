/* global __BUILD_DATE__ */
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Navbar } from "./Navbar.jsx";
import { Sidebar } from "./Sidebar.jsx";
import { Footer } from "./Footer.jsx";
import { CircuitBackground } from "./CircuitBackground.jsx";
import { SPACE_NAME } from "@/siteConfig";
import { ProfilePopover } from "./ProfilePopover.jsx";
import { Lozenge, Table, Td, Th } from "./Section.jsx";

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
    <nav className="mt-6" aria-label="Table of Contents">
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
        <div className="relative min-h-screen overflow-x-clip">
            <CircuitBackground />
            {/* Phones and tablets: the content fills the width, leaving no margins for the board, so it gets a band behind the title and one behind the footer */}
            <CircuitBackground className="circuit-band-top absolute inset-x-0 top-14 h-72 lg:hidden" density={40} grid={24} />
            <CircuitBackground className="circuit-band-bottom absolute inset-x-0 bottom-0 h-56 lg:hidden" density={40} grid={24} />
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
                            <h1 className="mt-2 text-5xl leading-[1.15] font-semibold tracking-tight">{title}</h1>

                            {/* Page details, in the same table style as the rest of the site */}
                            <div className="mt-4 text-sm">
                                <Table>
                                    <tr>
                                        <Td colSpan={2}>
                                            <div className="flex items-center gap-3">
                                                <ProfilePopover active />
                                                <div className="leading-snug">
                                                    <p className="flex flex-wrap items-center gap-2">
                                                        <span className="font-medium">Aabjosh Singh</span>
                                                        <Lozenge tone="inverse">Author</Lozenge>
                                                    </p>
                                                    <p className="text-muted">Firmware @ NDI · Mechatronics Engineering @ UWaterloo</p>
                                                </div>
                                            </div>
                                        </Td>
                                    </tr>
                                    <tr>
                                        <Th className="w-36 py-2!">Revision Date</Th>
                                        <Td className="py-2!">{revisionDate}</Td>
                                    </tr>
                                </Table>
                            </div>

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
