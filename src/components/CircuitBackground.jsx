import { useCallback, useEffect, useRef, useState } from "react";

// Very faint circuit-board traces in the margins around the main content. Each trace
// grows in from its start pad (sometimes splitting into branches), lingers, then fades
// away. Every time a trace fades out it is re-routed somewhere new with a new shape, and
// every page load starts from a fresh random board, so the pattern never repeats.
// The board is generated at the area's real size, so nothing gets cropped at the edges.

const GRID = 40; // default grid (px) that traces snap to
const CHAMFER = 0.35; // 45° corner cut, like real PCB routing, as a fraction of the grid
const CELLS_PER_TRACE = 120; // default density: one trace per this many grid cells (sparser = room to branch)
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

const key = (c, r) => `${c},${r}`;
let nextId = 0;

// Grid cells -> SVG path in pixels, with 45° chamfers at the corners
const toPath = (corners, grid) => {
    const cut = grid * CHAMFER;
    const pts = corners.map(([a, b]) => [a * grid + grid / 2, b * grid + grid / 2]);
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let k = 1; k < pts.length - 1; k++) {
        const [ax, ay] = pts[k - 1];
        const [px, py] = pts[k];
        const [bx, by] = pts[k + 1];
        const ux = Math.sign(px - ax), uy = Math.sign(py - ay);
        const vx = Math.sign(bx - px), vy = Math.sign(by - py);
        d += ` L${px - ux * cut} ${py - uy * cut} L${px + vx * cut} ${py + vy * cut}`;
    }
    const end = pts[pts.length - 1];
    d += ` L${end[0]} ${end[1]}`;
    return { d, start: pts[0], end };
};

// A board of traces routed like a real single-layer PCB: traces never cross or touch, keep a
// grid cell of clearance from each other and from the edges, and some split into branches.
const createBoard = (width, height, cellsPerTrace = CELLS_PER_TRACE, grid = GRID, rand = Math.random) => {
    const cols = Math.floor(width / grid);
    const rows = Math.floor(height / grid);
    const occupied = new Set(); // cells used by traces currently on the board

    // Stay one cell inside the edges so every trace starts and ends on a visible pad
    const inside = (c, r) => c >= 1 && c < cols - 1 && r >= 1 && r < rows - 1;
    // Is (c, r) too close to an existing trace? `ignore` lets a branch leave its parent.
    const nearOthers = (c, r, ignore) => {
        for (let dc = -1; dc <= 1; dc++) {
            for (let dr = -1; dr <= 1; dr++) {
                const k = key(c + dc, r + dr);
                if (occupied.has(k) && !ignore?.has(k)) return true;
            }
        }
        return false;
    };

    // Mostly medium runs, with the occasional long straight stretch (like a bus line)
    const runLength = () => (rand() < 0.3 ? 5 + Math.floor(rand() * 5) : 2 + Math.floor(rand() * 3));

    // Route from (c0, r0) in a series of runs, turning 90° between each.
    // `leaving` = parent cells a branch may sit next to on its very first step.
    const route = (c0, r0, dir, runs, leaving) => {
        let c = c0, r = r0;
        const path = [[c, r]];
        const own = new Set([key(c, r)]);
        // A trace may not run back alongside itself (ignoring the cells right behind it)
        const clearOfSelf = (nc, nr) => {
            const recent = new Set(path.slice(-2).map(([a, b]) => key(a, b)));
            for (let dc = -1; dc <= 1; dc++) {
                for (let dr = -1; dr <= 1; dr++) {
                    const k = key(nc + dc, nr + dr);
                    if (own.has(k) && !recent.has(k)) return false;
                }
            }
            return true;
        };
        const walk = (d, len) => {
            let moved = 0;
            for (let step = 0; step < len; step++) {
                const nc = c + DIRS[d][0];
                const nr = r + DIRS[d][1];
                const ignore = path.length === 1 ? leaving : null;
                if (!inside(nc, nr) || nearOthers(nc, nr, ignore) || !clearOfSelf(nc, nr)) break;
                c = nc;
                r = nr;
                path.push([c, r]);
                own.add(key(c, r));
                moved++;
            }
            return moved;
        };

        const corners = [[c, r]];
        for (let s = 0; s < runs; s++) {
            const len = runLength();
            let moved = walk(dir, len);
            // Blocked straight away after a turn: try turning the other way instead
            if (moved === 0 && s > 0) {
                dir = (dir + 2) % 4;
                moved = walk(dir, len);
            }
            if (moved === 0) break; // boxed in: end here
            corners.push([c, r]);
            dir = (dir + (rand() < 0.5 ? 1 : 3)) % 4;
        }
        return { path, corners };
    };

    // Try to place one new trace (with any branches) somewhere free. Returns it, or null.
    const place = (attempts = 15) => {
        for (let attempt = 0; attempt < attempts; attempt++) {
            const c = 1 + Math.floor(rand() * (cols - 2));
            const r = 1 + Math.floor(rand() * (rows - 2));
            if (nearOthers(c, r)) continue;

            // Main trace: a few long runs (2-4 bends), so it reads as a clean route
            const main = route(c, r, Math.floor(rand() * 4), 3 + Math.floor(rand() * 3));
            if (main.path.length < 6 || main.corners.length < 3) continue; // needs at least one bend
            const cells = main.path.map(([a, b]) => key(a, b));
            cells.forEach((k) => occupied.add(k));
            const mainCells = new Set(cells);

            // Branches split off sideways from the main trace, and branches can split again.
            // Each segment remembers where its timeline starts (as a fraction of the main trace's
            // growth), so a branch only starts growing once the tip before it passes the junction.
            const branches = [];
            const parents = [{ path: main.path, cells: mainCells, from: 0 }];
            const wanted = 10 + Math.floor(rand() * 9); // 10-18 branches
            for (let tries = 0; tries < 200 && branches.length < wanted; tries++) {
                const parent = parents[Math.floor(rand() * parents.length)];
                if (parent.path.length < 3) continue;
                const idx = 1 + Math.floor(rand() * (parent.path.length - 2));
                // Where the junction falls on the main trace's timeline
                const fraction = parent.from + (idx / (parent.path.length - 1)) * (1 - parent.from);
                if (fraction > 0.85) continue; // too late to have time to grow
                const [jc, jr] = parent.path[idx];
                const [nc, nr] = parent.path[idx + 1];
                const along = DIRS.findIndex(([dx, dy]) => dx === nc - jc && dy === nr - jr);
                const sideways = (along + (rand() < 0.5 ? 1 : 3)) % 4;
                // The branch may only sit next to its parent right where it leaves it
                const leaving = new Set();
                for (let dc = -1; dc <= 1; dc++) {
                    for (let dr = -1; dr <= 1; dr++) {
                        const k = key(jc + dc, jr + dr);
                        if (parent.cells.has(k)) leaving.add(k);
                    }
                }
                // Mostly short stubs (0-1 bends) so traces fan out instead of snaking
                const branch = route(jc, jr, sideways, 1 + Math.floor(rand() * 2), leaving);
                if (branch.path.length < 3) continue;
                const branchCells = new Set();
                branch.path.slice(1).forEach(([a, b]) => {
                    occupied.add(key(a, b));
                    cells.push(key(a, b));
                    branchCells.add(key(a, b));
                });
                branchCells.add(key(jc, jr));
                parents.push({ path: branch.path, cells: branchCells, from: fraction });
                const { d, end } = toPath(branch.corners, grid);
                // Branch length in the same units as the main trace's remaining growth, so it starts
                // growing exactly when the tip before it passes the junction (see circuit-draw)
                branches.push({ d, end, length: 100 * (1 - fraction) });
            }

            return {
                id: nextId++,
                ...toPath(main.corners, grid),
                branches,
                cells,
                duration: 10 + rand() * 5, // seconds per grow / linger / fade cycle
            };
        }
        return null;
    };

    const remove = (trace) => trace.cells.forEach((k) => occupied.delete(k));
    const restore = (trace) => trace.cells.forEach((k) => occupied.add(k));

    // Initial board
    const traces = [];
    const target = cols >= 4 && rows >= 4 ? Math.max(1, Math.round((cols * rows) / cellsPerTrace)) : 0;
    for (let i = 0; i < target * 3 && traces.length < target; i++) {
        const t = place();
        if (t) {
            // Start part-way through the cycle so the board isn't empty on load
            t.delay = -rand() * t.duration;
            traces.push(t);
        }
    }

    // Keep the board at the density it started with
    return { traces, target: traces.length, place, remove, restore };
};

// By default: fixed behind the whole page, masked so it only shows in the margins (desktop and tablets).
// `className` replaces that placement, e.g. for the small bands behind the title and footer on phones,
// `density` (grid cells per trace) lets a small band still get a few traces, and a finer `grid` gives a
// short band enough rows for traces to bend instead of running in straight lines.
const MARGINS = "circuit-mask fixed inset-y-0 right-0 left-0 lg:left-(--sidebar-w)";

export const CircuitBackground = ({ className = MARGINS, density = CELLS_PER_TRACE, grid = GRID }) => {
    const ref = useRef(null);
    const boardRef = useRef(null);
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [traces, setTraces] = useState([]);

    // Measure the area (in whole grid cells) and keep it updated on resize
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const measure = () => {
            const width = Math.floor(el.clientWidth / grid) * grid;
            const height = Math.floor(el.clientHeight / grid) * grid;
            setSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [grid]);

    // Fresh random board whenever the size changes (and on every page load)
    useEffect(() => {
        if (!size.width) return;
        boardRef.current = createBoard(size.width, size.height, density, grid);
        setTraces(boardRef.current.traces);
    }, [size.width, size.height, density, grid]);

    // When a trace finishes fading out, re-route it somewhere new with a new shape.
    // If there's genuinely no room, it keeps its old route for one more cycle.
    // Any missing traces are topped back up so the board never thins out over time.
    const reroute = useCallback((old) => {
        const board = boardRef.current;
        if (!board) return;
        board.remove(old);
        const fresh = board.place(60);
        if (fresh) {
            fresh.delay = 0;
        } else {
            board.restore(old);
        }
        setTraces((list) => {
            const next = fresh ? list.map((t) => (t.id === old.id ? fresh : t)) : list;
            if (next.length < board.target) {
                const extra = board.place(30);
                if (extra) {
                    extra.delay = 0;
                    return [...next, extra];
                }
            }
            return next;
        });
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={`pointer-events-none -z-10 ${className}`}
        >
            {size.width > 0 && (
                <svg width={size.width} height={size.height} className="block">
                    <g className="circuit-traces" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
                        {traces.map((t) => (
                            <g
                                key={t.id}
                                className="circuit-trace"
                                style={{ "--dur": `${t.duration}s`, "--delay": `${t.delay}s` }}
                                onAnimationIteration={(e) => {
                                    // Only react to this trace's own fade cycle, not its children's animations
                                    if (e.target === e.currentTarget && e.animationName === "circuit-fade") reroute(t);
                                }}
                            >
                                <circle cx={t.start[0]} cy={t.start[1]} r="3.5" />
                                <path d={t.d} pathLength="100" className="circuit-trace-line" />
                                <circle cx={t.end[0]} cy={t.end[1]} r="3.5" className="circuit-trace-end" />
                                {t.branches.map((b, j) => (
                                    <g key={j}>
                                        <path
                                            d={b.d}
                                            pathLength={b.length}
                                            className="circuit-trace-line"
                                            style={{ strokeDasharray: `${b.length} 200` }}
                                        />
                                        <circle cx={b.end[0]} cy={b.end[1]} r="3.5" className="circuit-trace-end" />
                                    </g>
                                ))}
                            </g>
                        ))}
                    </g>
                </svg>
            )}
        </div>
    );
};
