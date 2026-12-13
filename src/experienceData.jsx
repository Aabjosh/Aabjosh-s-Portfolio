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
        timeframe: "Jan 2026 – Dec 2026",
        picture: "/work/ndi-logo (1).png",
        external: "https://www.ndigital.com/",
        tagline: "Building firmware and software for surgical navigation systems used worldwide.",
        roles: [
            {
                position: "Firmware Developer Intern",
                timeframe: "Sep 2026 – Dec 2026",
                bullets: [
                    "Resolved 4K camera sync issues between teed KLV and RTSP streams in embedded Linux GStreamer pipelines, aligning tracking and video frame timestamp queues using Precision Time Protocol (PTP) and kernel clocks",
                    "Integrated 4 hardware peripherals, including a positioning laser, buzzers and LEDs, into the driver-level firmware stack controlled through IOCTLs, using AMD technical reference manuals to troubleshoot the implementation",
                    "Validated changes to the firmware regression test rig and updated automated builds to support new devices",
                    "Built boot time behaviour tests independently in pytest and analyzed 50 days of data with box plots, scatter plots and outlier analysis, presenting a technical report to the team",
                    "Coordinated architecture changes and functionality through group discussions, code reviews and company documentation",
                    "Developed across 3 integrated firmware packages on 3 major products",
                ],
            },
            {
                position: "Software Developer Intern",
                timeframe: "Jan 2026 – Apr 2026",
                bullets: [
                    "Maintained and added 3D rendering to Java Swing GUIs for surgical navigation devices used in neurosurgery, orthopedics and biomechanics by OEM customers, hospitals and researchers worldwide",
                    "Developed an interactive R&D tool using OpenCV to tune ring detection on a colour camera calibration bar across varied lighting, improving AR landmark detection accuracy, and authored a technical report with recommendations",
                    "Identified root causes of reported bugs and new feature issues by developing unit tests and tracing faulty command outputs, improving application stability for end users",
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
            "Tackling accessibility issues children face, as identified by staff, by creating electromechanical devices from scratch",
            "Building wired and wireless EMG switches and automation projects with dot solder boards, custom PCBs, in-house gearboxes, 3D-printed parts and C-based embedded programming, enabling 50+ disabled youth to participate in activities despite underlying conditions",
            <>
                Developing <ExternalLink href="https://github.com/Aabjosh/Myomap">Myomap</ExternalLink>, a surface EMG switch that triggers devices when a
                muscle contracts: a custom EMG circuit board with an INA333 amplifier and band-pass filtering, and Zephyr RTOS firmware in C
                for an nRF54L15 with custom callbacks, an RMS envelope and hysteresis thresholds to avoid false triggers
            </>,
            "Built a 10x cost-reduced automated batting arm for adaptive t-ball, in service for multiple years",
            "Designed 3D-printed tools in SOLIDWORKS for braille literacy, nonverbal communication and sensory engagement",
            "This work inspired the launch of Project Astraeus",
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
        initials: "EE", // no licensed logo, so show initials in a circle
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
