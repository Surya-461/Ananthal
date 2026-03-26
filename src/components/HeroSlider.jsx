import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import aivision from "../assets/aivision.png";
import robot from "../assets/robot.png";
import Robotics from "../assets/Robotics.png";

const slides = [
    {
        title: "THANU:",
        heading: "THE HUMANOID ROBOT",
        desc: "Design & Development of Humanoid Robot with AI Based Human interaction",
        image: robot,
    },
    {
        title: "AI VISION:",
        heading: "SMART SURVEILLANCE",
        desc: "Advanced AI-powered monitoring system with real-time analytics",
        image: aivision,
    },
    {
        title: "ROBOTICS:",
        heading: "AUTOMATION SYSTEM",
        desc: "Industrial automation solutions with precision and efficiency",
        image: Robotics,
    },
];

export default function HeroSlider() {
    const [index, setIndex] = useState(0);

    const nextSlide = () => {
        setIndex((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [index]);

    return (
        <section
            className="relative w-full overflow-hidden h-[520px] md:h-[640px]"
            style={{
                background: "linear-gradient(90deg, #f7f7f7 0%, #eeeeee 50%, #d9d9d9 100%)"
            }}
        >
            {/* SUBTLE DEPTH OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>

            {/* CONTAINER */}
            <div className="max-w-[1200px] mx-auto px-6 md:px-16 h-full flex items-center justify-between">

                {/* LEFT CONTENT */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -60 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-xl z-20"
                        style={{ fontFamily: "'Libre Caslon Text', serif" }}
                    >
                        <h2 className="text-2xl md:text-3xl tracking-wide text-gray-800">
                            {slides[index].title}
                        </h2>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mt-3 text-black">
                            {slides[index].heading}
                        </h1>

                        <p className="text-gray-600 mt-5 text-sm md:text-base leading-relaxed max-w-md">
                            {slides[index].desc}
                        </p>

                        <button className="mt-8 bg-[#c40000] text-white px-8 py-3 tracking-[3px] hover:opacity-90 transition shadow-md">
                            KNOW MORE
                        </button>
                    </motion.div>
                </AnimatePresence>

                {/* RIGHT IMAGE CONTAINER */}
                <div className="absolute right-0 bottom-0 h-full w-1/2 flex items-end justify-end pr-4 md:pr-10">

                    <motion.img
                        key={slides[index].image}
                        src={slides[index].image}
                        alt="slide"
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        transition={{ duration: 0.6 }}
                        className="h-[80%] md:h-[90%] lg:h-[95%] object-contain drop-shadow-xl"
                    />
                </div>

            </div>

            {/* ARROWS */}
            <button
                onClick={prevSlide}
                className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 text-2xl text-gray-600 hover:text-black z-30"
            >
                ❮
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-2xl text-gray-600 hover:text-black z-30"
            >
                ❯
            </button>

            {/* DOTS */}
            <div className="absolute bottom-6 w-full flex justify-center gap-3 z-30">
                {slides.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full cursor-pointer transition ${i === index ? "bg-black scale-110" : "bg-gray-400"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}