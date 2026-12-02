// Very faint circuit-board traces behind the main content, with small pulses of
// "current" flowing along some of them. Generated once from a fixed seed so the
// layout is identical on every visit.

const W = 1600; // drawing size (scaled to cover the area)
const H = 1000;
const GRID = 40; // traces snap to this grid
const CHAMFER = 14; // 45° corner cut, like real PCB routing
const TRACE_COUNT = 42;
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

// Small deterministic random number generator (mulberry32)
const seeded = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const buildTraces = () => {
    const rand = seeded(2702);
    const traces = [];

    for (let i = 0; i < TRACE_COUNT; i++) {
        let x = Math.round((rand() * W) / GRID) * GRID;
        let y = Math.round((rand() * H) / GRID) * GRID;
        let dir = Math.floor(rand() * 4);
        const corners = [[x, y]];

        // A few straight runs, turning 90° between each
        const runs = 2 + Math.floor(rand() * 4);
        for (let s = 0; s < runs; s++) {
            const len = (2 + Math.floor(rand() * 5)) * GRID;
            x += DIRS[dir][0] * len;
            y += DIRS[dir][1] * len;
            corners.push([x, y]);
            dir = (dir + (rand() < 0.5 ? 1 : 3)) % 4;
        }

        // Turn corners into 45° chamfers
        let d = `M${corners[0][0]} ${corners[0][1]}`;
        for (let k = 1; k < corners.length - 1; k++) {
            const [ax, ay] = corners[k - 1];
            const [px, py] = corners[k];
            const [bx, by] = corners[k + 1];
            const ux = Math.sign(px - ax), uy = Math.sign(py - ay);
            const vx = Math.sign(bx - px), vy = Math.sign(by - py);
            d += ` L${px - ux * CHAMFER} ${py - uy * CHAMFER} L${px + vx * CHAMFER} ${py + vy * CHAMFER}`;
        }
        const end = corners[corners.length - 1];
        d += ` L${end[0]} ${end[1]}`;

        traces.push({
            d,
            start: corners[0],
            end,
            // Roughly a third of the traces carry a flowing pulse
            pulse: rand() < 0.35 ? { duration: 6 + rand() * 7, delay: -rand() * 12 } : null,
        });
    }
    return traces;
};

const traces = buildTraces();

export const CircuitBackground = () => (
    <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 left-0 -z-10 lg:left-(--sidebar-w)"
    >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
            {/* Static traces and solder pads */}
            <g className="circuit-traces" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
                {traces.map((t, i) => (
                    <g key={i}>
                        <path d={t.d} />
                        <circle cx={t.start[0]} cy={t.start[1]} r="3.5" />
                        <circle cx={t.end[0]} cy={t.end[1]} r="3.5" />
                    </g>
                ))}
            </g>

            {/* Pulses of current flowing along some traces */}
            <g className="circuit-pulses" fill="none" strokeWidth="1.8" strokeLinecap="round">
                {traces.map((t, i) =>
                    t.pulse ? (
                        <path
                            key={i}
                            d={t.d}
                            pathLength="100"
                            className="circuit-pulse"
                            style={{ animationDuration: `${t.pulse.duration}s`, animationDelay: `${t.pulse.delay}s` }}
                        />
                    ) : null
                )}
            </g>
        </svg>
    </div>
);
