import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { flatTree } from "@/sidebarTree";

const HEADING = "h1, h2, h3, h4";

// Each page renders its own top bar, so the bar remounts on every page change. The last position is kept
// here, outside any component, so a page change can still be compared with where you came from.
let lastPosition = null;
let lastPathname = null;
let lastKey = null;

// Where a location sits in the sidebar's list (its index in flatTree). A section that isn't in the sidebar
// (e.g. a featured project or a single role) sits just after the nearest listed section above it on the page.
// Runs after the new page has rendered, so the section can be found in the document.
const positionOf = ({ pathname, hash }) => {
    const exact = flatTree.indexOf(pathname + hash);
    if (exact !== -1) return exact;
    const page = flatTree.indexOf(pathname);
    if (page === -1) return flatTree.length; // 404 sits at the end
    if (!hash) return page;

    const target = decodeURIComponent(hash.slice(1));
    let position = page;
    for (const el of document.querySelectorAll("main [id]")) {
        const listed = flatTree.indexOf(`${pathname}#${el.id}`);
        if (listed !== -1) position = listed;
        if (el.id === target) return position + 0.5;
    }
    return position;
};

// The heading you landed on: the section's own heading, or the page title when there's no section
const headingFor = ({ hash }) => {
    const section = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (section) return section.matches(HEADING) ? section : section.querySelector(HEADING);
    return document.querySelector("main h1");
};

// Slides the colour band through a heading's text (styles in index.css, "Heading sweep")
const sweep = (heading) => {
    if (!heading) return;
    heading.classList.remove("heading-sweep");
    void heading.offsetWidth; // restart the animation if it's still running
    heading.classList.add("heading-sweep");
    heading.addEventListener("animationend", () => heading.classList.remove("heading-sweep"), { once: true });
};

// Fires once per navigation (not on first load, which gets the splash instead): sweeps colour through the
// heading you landed on and returns { key, back, pages } for the top bar book. `key` is unique to the navigation
// (to restart one-off animations by remounting); `back` is whether you moved up the list rather than down;
// `pages` is how many entries in the list you moved past (at least 1), so the book turns that many pages;
// `newPage` is whether you changed page (Home / Projects / Experience) rather than section.
export const useNavFlip = () => {
    const location = useLocation();
    const [flip, setFlip] = useState(null);

    useEffect(() => {
        // Each navigation is handled once. The top bar remounts on page changes, and in development React also
        // runs effects twice; without this the second run would compare the new page with itself.
        if (location.key === lastKey) return;
        lastKey = location.key;

        const position = positionOf(location);
        if (lastPosition !== null && location.key !== "default") {
            const back = position < lastPosition;
            const pages = Math.max(1, Math.round(Math.abs(position - lastPosition)));
            setFlip({ key: location.key, back, pages, newPage: location.pathname !== lastPathname });
            sweep(headingFor(location));
        }
        lastPosition = position;
        lastPathname = location.pathname;
    }, [location]);

    return flip;
};
