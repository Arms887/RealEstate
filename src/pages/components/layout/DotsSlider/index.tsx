import React from "react";
import Slider from "react-slick";
import styles from "./dotsSlider.module.scss"

interface CustomSliderProps {
  children: React.ReactNode;
  dotsCount?: number;
}

const CustomSlider: React.FC<CustomSliderProps> = ({ children, dotsCount }) => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: false,
    dots: true,
    appendDots: (dots: React.ReactNode) => (
      <div className={styles.dotsWrapper}>
        <ul>{dots}</ul>
      </div>
    ),
    customPaging: (i: number) => (
      <button className={styles.dotBtn}>{i + 1}</button>
    ),
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 4 } },
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className={styles.sliderWrapper}>
      <Slider {...settings}>{children}</Slider>
    </div>
  );
};

export default CustomSlider;
