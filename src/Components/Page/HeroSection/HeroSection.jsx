import React, { useRef, useEffect } from "react";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";
import { gsap } from "gsap";

const HeroSection = () => {
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonsRef = useRef([]);

  useEffect(() => {
    // Title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.8 }
    );

    // Paragraph animation
    gsap.fromTo(
      paragraphRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.3 }
    );

    // Buttons animation (staggered)
    gsap.fromTo(
      buttonsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.6, stagger: 0.2 }
    );
  }, []);

  return (
    <section className="relative bg-gradient-to-r from-blue-100 to-blue-50 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Title */}
          <h1
            ref={titleRef}
            className="text-4xl md:text-6xl font-bold mb-6 text-gray-800"
          >
            Discover Amazing Products at Great Prices
          </h1>

          {/* Paragraph */}
          <p
            ref={paragraphRef}
            className="text-xl text-gray-500 mb-8"
          >
            Shop from our curated collection of high-quality products across electronics, fashion, home & garden, and sports & fitness.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Primary Button */}
            <Link to="/products" className="w-full sm:w-auto">
              <button
                ref={(el) => (buttonsRef.current[0] = el)}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
                onMouseEnter={() => gsap.to(buttonsRef.current[0], { scale: 1.05, duration: 0.2 })}
                onMouseLeave={() => gsap.to(buttonsRef.current[0], { scale: 1, duration: 0.2 })}
                onMouseDown={() => gsap.to(buttonsRef.current[0], { scale: 0.95, duration: 0.1 })}
                onMouseUp={() => gsap.to(buttonsRef.current[0], { scale: 1, duration: 0.1 })}
              >
                Shop Now <FaArrowRight className="h-4 w-4" />
              </button>
            </Link>

            {/* Outline Button */}
            <Link to="/products?category=Electronics" className="w-full sm:w-auto">
              <button
                ref={(el) => (buttonsRef.current[1] = el)}
                className="w-full sm:w-auto px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 hover:text-blue-700 transition"
                onMouseEnter={() => gsap.to(buttonsRef.current[1], { scale: 1.05, duration: 0.2 })}
                onMouseLeave={() => gsap.to(buttonsRef.current[1], { scale: 1, duration: 0.2 })}
                onMouseDown={() => gsap.to(buttonsRef.current[1], { scale: 0.95, duration: 0.1 })}
                onMouseUp={() => gsap.to(buttonsRef.current[1], { scale: 1, duration: 0.1 })}
              >
                Browse Electronics
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
