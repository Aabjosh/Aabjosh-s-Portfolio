import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PAGES = ["/", "/projects", "/experience"]; // sidebar order
const HEADING = "h1, h2, h3, h4";

// Each page renders its own top bar, so the bar remounts on every page change. The last position is kept
// here, outside any component, so a page change can still be compared with where you came from.
let lastPosition = null;

// Where a location sits in the sidebar's list: its page first, then how far down that page its section is.
// Runs after the new page has rendered, so the section can be found in the document.
const positionOf = ({ pathname, hash }) => {
    const page = PAGES.indexOf(pathname);
    const ids = [...document.querySelectorAll("main [id]")].map((el) => el.id);
    const section = hash ? ids.indexOf(decodeURIComponent(hash.slice(1))) + 1 : 0;
    return (page === -1 ? PAGES.length : page) * 1000 + section;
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
// heading you landed on and returns { key, back } for the top bar book. `key` is unique to the navigation
// (to restart one-off animations by remounting); `back` is whether you moved up the list rather than down.
export const useNavFlip = () => {
    const location = useLocation();
    const [flip, setFlip] = useState(null);

    useEffect(() => {
        const position = positionOf(location);
        if (lastPosition !== null && location.key !== "default") {
            const back = position < lastPosition;
            setFlip({ key: location.key, back });
            sweep(headingFor(location));
        }
        lastPosition = position;
    }, [location]);

    return flip;
};
