
import { ArrowIcon } from "@/components/project-gallery/arrow-icon";
import type { SliderArrowButtonProps } from "./project-slider.types";

export default function SliderArrowButton({
  label,
  pointing,
  onClick,
  className,
}: SliderArrowButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      aria-label={label}
    >
      <ArrowIcon pointing={pointing} />
    </button>
  );
}
