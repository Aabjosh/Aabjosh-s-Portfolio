import { slugify } from "@/lib/utils";
import { ExternalLink } from "@/components/Section.jsx";

export const education = [
    {
        name: "University of Waterloo",
        timeframe: "2025 – Present",
        subject: "Honours Mechatronics Engineering (Co-op), Candidate for BASc",
        stats: ["Excellent Standing", "President’s Scholarship of Distinction", "Kothari Family FIRST Alumni Entrance Scholarship"],
    },
    {
        name: "Cameron Heights Collegiate Institute",
        timeframe: "2021 – 2025",
        subject: "Ontario Secondary School Diploma, IB Full Diploma Programme",
        stats: ["4.0 GPA", "2025 KW Record All-Round Graduate Award", "OSSD", "IBDP"],
    },
]

// Each entry has either `position` + `bullets`, or `roles` (several positions at one organization).
export const work = [
    {
        name: "NDI (Northern Digital Inc.)",
        timeframe: "Jan 2026 – Present",
        picture: "/work/ndi-logo (1).png",
        external: "https://www.ndigital.com/",
        tagline: "Building firmware and software for surgical navigation systems used worldwide.",
        roles: [
            {
                position: "Firmware Developer Intern",
                timeframe: "Sep 2026 – Present",
                bullets: [
                    "Debugged GStreamer camera pipelines and fixed synchronization issues by analyzing Precision Time Protocol (PTP), Linux kernel clocks and the media pipeline architecture",
                    "Integrated buzzers and LEDs into the driver-level firmware stack through application-level IOCTLs, so they show customers the state of surgical navigation systems",
                    "Developed boot time and power cycle tests in pytest for a regression suite validating firmware changes across optical and electromagnetic navigation systems",
                    "Configured a network switch and updated application-level firmware and the native software suite to support upcoming products in testing and validation",
                    "Documented the firmware development tools used to build upcoming systems, and reported on device startup behaviour and feature availability across configurations",
                ],
            },
            {
                position: "Software Developer Intern",
                timeframe: "Jan 2026 – Apr 2026",
                bullets: [
                    "Built and maintained Java Swing GUI tools for calibrating optical surgical navigation systems used in orthopedics, neurosurgery and biomechanics by OEMs, hospitals and research institutions worldwide",
                    "Used OpenCV to build R&D tools analyzing colour camera performance in target detection, tuning ring-detection and image processing parameters across lighting conditions",
                    "Added 3D rendering features to customer applications, fixed bugs in the team's software, and documented findings for other developers",
                ],
            },
        ],
    },
    {
        name: "KidsAbility Centre for Child Development",
        timeframe: "Oct 2023 – Present",
        position: "Assistive Technology Developer",
        picture: "/work/butterfly-removebg-preview.png",
        external: "https://www.kidsability.ca",
        tagline: "Creating assistive devices that help disabled youth play, communicate and participate independently.",
        bullets: [
            "Building wired and wireless EMG switches and automation projects with custom PCBs, gearboxes, 3D-printed parts and C-based embedded programming for neurodivergent and disabled youth",
            <>
                Developing <ExternalLink href="https://github.com/Aabjosh/Myomap">Myomap</ExternalLink>, an EMG switch that triggers devices when a
                muscle contracts: a multi-stage amplified, band-pass filtered surface EMG front end with envelope detection
                (rectification and an exponential moving average with hysteresis thresholds) to avoid false triggers
            </>,
            "Built a 10x cost-reduced automated batting arm for adaptive t-ball, in service for multiple years",
            "Designed 3D-printed tools in SOLIDWORKS for braille literacy, nonverbal communication and sensory engagement",
            "50–100+ youth impacted so far; this work inspired the launch of Project Astraeus",
        ],
    },
    {
        name: "WATonomous Humanoid Team",
        timeframe: "Jan 2026 – Dec 2026",
        picture: "/work/wato-logo.png",
        external: "https://watonomous.github.io/humanoid-docs/index.html",
        tagline: "Developed firmware, perception and mechanical design for a walking humanoid robot.",
        roles: [
            {
                position: "Firmware Core Member",
                timeframe: "Sep 2026 – Dec 2026",
                bullets: [
                    "Worked with the CAN, I2C and UART protocols used in robot communication",
                    "Helped calibrate and plan the interfacing of the humanoid's legs",
                    "Studied and guided others on the ROS 2 architecture for limb interfacing, and how the perception stack communicates with firmware-level responses",
                ],
            },
            {
                position: "Perception + Mechanical Core Member",
                timeframe: "May 2026 – Aug 2026",
                bullets: [
                    "Prototyped 3D SLAM for a walking humanoid using an Intel RealSense camera",
                    "Designed an interim torso structure holding the battery and microcontrollers and mounting the arms and hips, minimizing bending moments with sheet metal manufacturing in mind",
                ],
            },
            {
                position: "Firmware Core Member",
                timeframe: "Jan 2026 – May 2026",
                bullets: [
                    "Learned the basics of RTOS-based embedded development, focusing on CAN and UART communication",
                    "Built robotic arms from scratch, using an RTOS in firmware to control motors over CAN with PID control",
                    "Learned ROS and NVIDIA Isaac Lab to train arm movements with reinforcement learning",
                ],
            },
        ],
    },
    {
        name: "FIRST Robotics Team 2702",
        timeframe: "Sep 2021 – Apr 2025",
        position: "Team Lead, Software Developer, Robot Operator",
        picture: "/work/Untitled drawing.png",
        external: "https://2702rebels.com/",
        tagline: "Led robot software and vision; named a 2024 FIRST Dean’s List Finalist.",
        bullets: [
            "Recognized in the top 0.5% of students globally as a 2024 FIRST Dean’s List Finalist for technical capability and STEM leadership",
            "Oversaw autonomous game piece detection using OpenCV and PyTorch on a Pi 4 and Jetson, achieving 90% real-time accuracy",
            "Led the software team building command-based robot code with PIDs and sensor integration",
            "Managed subsystem teams of 10+ designing scoring mechanisms with SOLIDWORKS, 3D printers, lathes and mills",
        ],
    },
    {
        name: "Project Astraeus",
        timeframe: "Feb 2024 – Jun 2026",
        position: "Co-Chair & Founder",
        picture: "/work/Project Astraeus Logo CLEAR-03 (1).png",
        external: "https://projectastraeus.org",
        tagline: "Founded a nonprofit that helped youth solve local problems through engineering.",
        bullets: [
            "Empowered youth to tackle local challenges across Canada through engineering, reaching 2,000+ people",
            "Led an engineering team running workshops on computer vision and system integration applied to real problems",
            "Was accelerated by GreenHouse, the University of Waterloo's social innovation incubator",
            "Raised $8,655 in seed funding after pitching at the Smart Waterloo Region Youth Impact Project competition",
        ],
    },
    {
        name: "Edge Engineering Inc.",
        timeframe: "2022 – 2025",
        position: "CAD Developer",
        picture: "/work/setting-icon-purple-gear-icon-for-settings-or-tools-6XzXXtLQ_t-removebg-preview.png",
        external: "https://edge-eng.com",
        tagline: "Designed injection-molded and sheet metal products in Autodesk Inventor.",
        bullets: [
            "Designed mechanical systems and products for injection molding and sheet bending in Autodesk Inventor",
            "Created detailed 3D renderings and technical documents covering dimensions and construction",
            "Iterated on prototypes to optimize performance and manufacturability against production and quality standards",
        ],
    },
    {
        name: "UWaterloo Engineering Outreach",
        timeframe: "2023 – 2025",
        position: "High School Outreach Instructor",
        picture: "/work/University_of_Waterloo_seal.png",
        external: "https://uwaterloo.ca/engineering-outreach",
        tagline: "Taught hands-on engineering and problem-solving to youth across the region.",
        bullets: [
            "Led youth across the region through hands-on engineering challenges and projects",
            "Taught elementary students engineering fundamentals and problem-solving at summer camps as a High School Leader",
            "Started as a volunteer Leader in Training before moving into a contract role",
        ],
    },
]

export const experienceId = (exp) => "exp-" + slugify(exp.name + " " + (exp.position || ""))

// Anchor for one role on the Experience page, e.g. "exp-ndi-northern-digital-inc-firmware-developer-intern-sep-2026-present"
export const roleId = (exp, role) => experienceId(exp) + "-" + slugify(role.position + " " + role.timeframe)

// Every entry as a list of roles (single-role entries become a list of one)
export const rolesOf = (exp) => exp.roles ?? [{ position: exp.position, timeframe: exp.timeframe, bullets: exp.bullets }]
