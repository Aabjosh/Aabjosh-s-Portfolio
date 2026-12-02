// My user icon: circular photo. With `active`, a green ring shows I'm "active" (open to opportunities).
export const UserAvatar = ({ size = "h-10 w-10", active = false }) => (
    <span className="relative inline-flex shrink-0" title={active ? "Active" : undefined}>
        <img
            src="/IMG_6072.png"
            alt="Aabjosh Singh"
            className={`${size} rounded-full object-cover ${active ? "ring-2 ring-[#22c55e] ring-offset-2 ring-offset-background" : "border"}`}
        />
        {active && <span className="sr-only">Active</span>}
    </span>
);
