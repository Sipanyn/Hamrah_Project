
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, Pagination } from "swiper/modules";
import type { ProjectSliderProps } from "./project-slider.types";
import { projectSliderConfig } from "./project-slider.config";
import ProjectCard from "@/components/project-card/project-card";
import SliderArrowButton from "./slider-arrow-button";
import styles from "./project-slider.module.css";
import "swiper/css";
import "swiper/css/pagination";

export default function ProjectSlider({
  projects,
  direction,
  previousLabel,
  nextLabel,
}: ProjectSliderProps): React.ReactElement {
  const swiperRef = useRef<SwiperInstance | null>(null);

  const handlePrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={styles.wrapper}>
      <SliderArrowButton
        label={previousLabel}
        pointing={direction === "rtl" ? "right" : "left"}
        onClick={handlePrevious}
        className={styles.arrow}
      />

      <div className={styles.slider}>
        <Swiper
          key={direction}
          dir={direction}
          modules={[Pagination, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onBeforeDestroy={() => {
            swiperRef.current = null;
          }}
          loop={projects.length > 1}
          className={styles.swiper}
          {...projectSliderConfig}
        >
          {projects.map((project) => (
            <SwiperSlide key={project.to}>
              <ProjectCard {...project} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <SliderArrowButton
        label={nextLabel}
        pointing={direction === "rtl" ? "left" : "right"}
        onClick={handleNext}
        className={styles.arrow}
      />
    </div>
  );
}
