
export type Project = {
    mission: string;
    title: string;
    owner: string;
    to: string;
    image?: string;
    imageFit?: "cover" | "contain";
};

export type ProjectSliderProps = {
    projects: Project[];
    direction: "rtl" | "ltr";
    previousLabel: string;
    nextLabel: string;
};

export type SliderArrowButtonProps = {
    label: string;
    pointing: "left" | "right";
    onClick: () => void;
    className?: string | undefined;
};
