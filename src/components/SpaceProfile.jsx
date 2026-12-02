import { ProfilePopover } from "./ProfilePopover.jsx";
import { Labels } from "./ProjectBits.jsx";

// Profile chunk: my user icon (with the green "active" ring) and four labels summarizing what I work in.
// Shown at the top of the sidebar (1024px and up).
export const SpaceProfile = ({ className = "" }) => (
    <div className={`flex items-center gap-3 ${className}`}>
        <ProfilePopover active />
        <Labels tags={["Firmware", "Robotics", "Computer Vision", "MedTech"]} />
    </div>
);
