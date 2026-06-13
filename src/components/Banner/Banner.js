import React, { useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import {
  bannerImgOne,
  bannerImgTwo,
  bannerImgThree,
} from "../../assets/images";
import Image from "../designLayouts/Image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const Banner = () => {
  const [dotActive, setDocActive] = useState(0);

  const slidesData = [
    {
      img: bannerImgOne,
      tagline: "NEW ARRIVALS",
      title: "Elevate Your Living Space",
      desc: "Discover our new curated furniture and minimalist decor collection.",
      btnText: "Shop Collection",
      link: "/shop"
    },
    {
      img: bannerImgTwo,
      tagline: "LIMITED EDITION",
      title: "Smart Tech & Gadgets",
      desc: "Premium tech accessories designed for modern workflows.",
      btnText: "Explore Tech",
      link: "/shop"
    },
    {
      img: bannerImgThree,
      tagline: "SEASONAL SALE",
      title: "Fashion & Streetwear",
      desc: "Up to 40% off on premium apparel, bags, and urban accessories.",
      btnText: "View Offers",
      link: "/offer"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 6000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (prev, next) => {
      setDocActive(next);
    },
    appendDots: (dots) => (
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-20 md:translate-x-0 md:bottom-12 z-20"
      >
        <ul className="flex items-center gap-3"> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
          i === dotActive ? "bg-black w-8" : "bg-black/20 hover:bg-black/40"
        }`}
      />
    ),
  };

  return (
    <div className="w-full bg-neutral-50 relative overflow-hidden">
      <Slider {...settings}>
        {slidesData.map((slide, index) => (
          <div key={index} className="relative w-full outline-none">
            {/* Slide Image Wrapper */}
            <div className="relative w-full h-[320px] sm:h-[450px] md:h-[600px] lg:h-[700px] overflow-hidden">
              <img
                className="w-full h-full object-cover select-none"
                src={slide.img}
                alt={slide.title}
              />
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-container mx-auto px-6 md:px-20 w-full">
                <AnimatePresence mode="wait">
                  {dotActive === index && (
                    <div className="max-w-xl flex flex-col items-start text-white">
                      <motion.span
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-xs md:text-sm font-semibold tracking-widest text-neutral-200 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 mb-4"
                      >
                        {slide.tagline}
                      </motion.span>
                      <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-titleFont leading-tight mb-4 drop-shadow-sm"
                      >
                        {slide.title}
                      </motion.h1>
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-sm md:text-lg text-neutral-100 font-normal mb-8 leading-relaxed max-w-md drop-shadow-sm"
                      >
                        {slide.desc}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                      >
                        <Link to={slide.link}>
                          <button className="flex items-center gap-2 bg-white hover:bg-neutral-900 text-black hover:text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-medium text-sm md:text-base transition-all duration-300 ease-out active:scale-95 shadow-lg shadow-black/10 group">
                            <span>{slide.btnText}</span>
                            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
                          </button>
                        </Link>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;
