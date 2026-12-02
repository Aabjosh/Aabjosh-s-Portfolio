// The top bar's open-book icon. Pass the current navigation flip (from useNavFlip) and one page turns
// over it: forwards (right to left) when you moved down the sidebar's list, backwards when you moved up.
// Styles are in index.css under "Top bar book".
const RIGHT = "M12 7a4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3";
const LEFT = "M12 7a4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3";

export const AnimatedBook = ({ flip, className = "" }) => (
    <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`overflow-visible ${className}`}
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <g className="stroke-foreground opacity-60">
            <path d={RIGHT} />
            <path d={LEFT} />
            <path d="M12 7v14" />
        </g>
        {/* Keyed on the navigation, so each one remounts the page and restarts its one-off flip */}
        {flip && <path key={flip.key} className={`nav-book-page ${flip.back ? "nav-book-back" : ""}`} d={RIGHT} />}
    </svg>
);
