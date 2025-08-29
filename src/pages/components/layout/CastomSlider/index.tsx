"use client";

import React from "react";
import Slider from "react-slick";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import styles from "./castomSlider.module.scss"

interface CustomSliderProps {
  children: React.ReactNode;
}

const CustomSlider: React.FC<CustomSliderProps> = ({ children }) => {
  const sliderRef = React.useRef<Slider | null>(null);

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className={styles.sliderWrapper}>
      <Slider ref={sliderRef} {...settings}>
        {children}
      </Slider>

      <button
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={() => sliderRef.current?.slickPrev()}
      >
<svg width="14" height="29" viewBox="0 0 14 29" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 25.5925L5.34683 14.5L14 3.4075L11.336 0L0 14.5L11.336 29L14 25.5925Z" fill="white"/>
</svg>

      </button>

      <button
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={() => sliderRef.current?.slickNext()}
      >
        <svg width="14" height="29" viewBox="0 0 14 29" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 25.5925L8.65317 14.5L0 3.4075L2.66397 0L14 14.5L2.66397 29L0 25.5925Z" fill="white"/>
</svg>

      </button>
    </div>
  );
};

export default CustomSlider;
