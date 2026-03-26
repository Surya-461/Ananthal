import flag from "../assets/flag.png";
import lion from "../assets/lion.png";

export default function Banner() {
    return (
        <section
            className="relative w-full h-[280px] md:h-[360px] flex items-center overflow-hidden"
            style={{
                backgroundImage: `url(${flag})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* SOFT OVERLAY (lighter so lion visible) */}
            <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] z-0"></div>

            {/* LION IMAGE */}
            <img
                src={lion}
                alt="Make in India"
                className="
                    absolute 
                    right-2 md:right-6 
                    bottom-0 
                    w-[140px] sm:w-[180px] md:w-[280px] lg:w-[360px] 
                    object-contain 
                    z-10
                    transition-transform duration-500 hover:scale-105
                "
            />

            {/* CONTENT */}
            <div className="relative z-20 px-6 md:px-16 max-w-2xl">
                <h2
                    style={{ fontFamily: "'Libre Caslon Text', serif" }}
                    className="text-2xl md:text-3xl mb-4 text-black"
                >
                    Our Motto, “Make in India”
                </h2>

                <p className="text-sm md:text-base leading-relaxed text-black">
                    Supporting the <b>Make in India</b> initiative by building innovative
                    technologies and intelligent solutions locally. Empowering Indian
                    talent to create world-class digital products and drive technological
                    growth. Committed to strengthening India’s future through innovation,
                    collaboration, and self-reliant development.
                </p>
            </div>
        </section>
    );
}