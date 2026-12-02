import { Menu, X } from "lucide-react";
import { AnimatedBook } from "./AnimatedBook.jsx";
import { useState } from "react";
import { Link } from "react-router-dom";
import links from "@/links.json";
import { useNavFlip } from "@/lib/useNavFlip";
import { ThemeToggle } from "./ThemeToggle.jsx";

const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "Contact", href: "/#contact" },
];

const linkClass = "text-muted transition-colors hover:text-foreground";

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const flip = useNavFlip(); // each page or section change turns the book's page (and sweeps colour through the heading)

    return (
        <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
            <div className="flex h-14 items-center justify-between px-6 lg:pl-0 lg:pr-[calc(var(--side-gutter)+1.5rem)]">
                {/* Desktop: left edge lines up with the sidebar content below (sidebar column is centred in
                    the left region, then padded 1rem + 0.5rem), so the brand sits directly above it */}
                <Link to="/" className="flex shrink-0 items-center gap-2 font-medium tracking-tight lg:w-(--sidebar-w) lg:pl-[calc(var(--side-gutter)/2+1.5rem)]">
                    <AnimatedBook flip={flip} className="h-5 w-5" />
                    Aabjosh-ipedia
                </Link>

                <nav className="flex items-center gap-5 text-sm">
                    {/* Portrait tablets: no sidebar, so show the page links here */}
                    <div className="hidden items-center gap-5 md:flex lg:hidden">
                        {navItems.map((item) => (
                            <Link key={item.name} to={item.href} className={linkClass}>{item.name}</Link>
                        ))}
                    </div>
                    <a href={links.cv} target="_blank" rel="noopener noreferrer" className={`hidden md:inline ${linkClass}`}>
                        Resume
                    </a>
                    <ThemeToggle />
                    <button
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="p-1.5 text-muted md:hidden"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </nav>
            </div>

            {isMenuOpen && (
                <nav className="flex flex-col gap-3 border-t px-6 py-4 text-sm md:hidden">
                    {navItems.map((item) => (
                        <Link key={item.name} to={item.href} onClick={() => setIsMenuOpen(false)} className={linkClass}>
                            {item.name}
                        </Link>
                    ))}
                    <a href={links.cv} target="_blank" rel="noopener noreferrer" className={linkClass}>Resume</a>
                </nav>
            )}
        </header>
    );
};
