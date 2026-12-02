
import type { SwiperOptions } from "swiper/types";

export const projectSliderConfig: SwiperOptions = {
    slidesPerView: "auto",
    centeredSlides: true,
    slidesPerGroup: 1,
    spaceBetween: 8,

    speed: 600,
    threshold: 8,
    grabCursor: true,

    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    pagination: {
        clickable: true,
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 0,
        },

        440: {
            slidesPerView: "auto",
            spaceBetween: 12,
        },

        768: {
            slidesPerView: "auto",
            spaceBetween: 16,
        },

        1024: {
            slidesPerView: "auto",
            spaceBetween: 24,
        },
    },
};
