// The top bar's open-book icon. Pass the current navigation flip (from useNavFlip) and it turns one page per
// sidebar entry you moved past (up to MAX_PAGES), in quick succession: forwards (right to left) when you
// moved down the list, backwards when you moved up. Changing to another page (Home / Projects / Experience)
// instead folds both halves in to the spine and back out again.
// Styles are in index.css under "Top bar book".
const RIGHT = "M12 7a4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3";
const LEFT = "M12 7a4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3";
const MAX_PAGES = 8;
const STAGGER = 160; // ms between pages: long enough that each opaque page is seen on its own

export const AnimatedBook = ({ flip, className = "" }) => {
    const fold = Boolean(flip?.newPage);

    return (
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
                {/* Keyed on the navigation so each page change restarts the fold */}
                <g key={fold ? flip.key : "still"} className={fold ? "nav-book-fold" : undefined}>
                    <path d={RIGHT} />
                    <path d={LEFT} />
                </g>
                <path d="M12 7v14" />
            </g>
            {/* Keyed on the navigation, so each one remounts the pages and restarts their one-off flips */}
            {flip && !fold &&
                Array.from({ length: Math.min(flip.pages, MAX_PAGES) }, (_, i) => (
                    <path
                        key={`${flip.key}-${i}`}
                        className={`nav-book-page ${flip.back ? "nav-book-back" : ""}`}
                        style={{ animationDelay: `${i * STAGGER}ms` }}
                        d={RIGHT}
                    />
                ))}
        </svg>
    );
};
