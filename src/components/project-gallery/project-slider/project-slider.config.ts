
import type { SwiperOptions } from "swiper/types";

export const projectSliderConfig: SwiperOptions = {
  centeredSlides: true,

  slidesPerView: 1,
  slidesPerGroup: 1,
  spaceBetween: 12,

  speed: 700,
  threshold: 8,

  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },

  pagination: {
    clickable: true,
  },

  breakpoints: {
    480: {
      slidesPerView: 1.15,
      spaceBetween: 12,
    },

    768: {
      slidesPerView: 1.3,
      spaceBetween: 16,
    },

    1024: {
      slidesPerView: 1.5,
      spaceBetween: 20,
    },
  },
};
