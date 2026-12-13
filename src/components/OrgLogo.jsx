// An organization's logo in a circle, or its initials when there's no logo to use (`initials` in experienceData)
const SIZES = {
    sm: "h-8 w-8 text-[11px]",
    lg: "h-12 w-12 text-base",
};

export const OrgLogo = ({ exp, size = "sm" }) =>
    exp.initials ? (
        <div
            aria-hidden="true"
            className={`flex shrink-0 items-center justify-center rounded-full border bg-info font-semibold tracking-tight text-accent ${SIZES[size]}`}
        >
            {exp.initials}
        </div>
    ) : (
        <img src={exp.picture} alt="" className={`shrink-0 rounded-full border bg-white object-contain p-1 ${SIZES[size]}`} />
    );
