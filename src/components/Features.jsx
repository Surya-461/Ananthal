import {
    FaCog,
    FaExchangeAlt,
    FaGlobe,
    FaRegFolder,
    FaStar,
    FaUpload,
    FaUser,
} from "react-icons/fa";

export default function Features() {
    const items = [
        { icon: <FaRegFolder />, label: "Requirements\nEngineering" },
        { icon: <FaCog />, label: "Solution\nDevelopment" },
        { icon: <FaExchangeAlt />, label: "API & System\nIntegration" },
        { icon: <FaStar />, label: "Quality\nAssurance" },
        { icon: <FaUpload />, label: "Data\nMigration" },
        { icon: <FaGlobe />, label: "Go-Live\nDeployment" },
        { icon: <FaUser />, label: "Operational\nSupport" },
    ];

    return (
        <section className="bg-white py-16 md:py-24 px-6 md:px-16 text-center">

            {/* HEADING */}
            <h2
                style={{ fontFamily: "'Libre Caslon Text', serif" }}
                className="text-2xl md:text-3xl font-semibold"
            >
                Where Innovation Meets Technology.
            </h2>

            {/* DESCRIPTION WITH UNDERLINE EFFECT */}
            <p className="text-gray-700 mt-6 max-w-3xl mx-auto leading-relaxed text-sm md:text-base relative inline-block">
                <span className="relative z-10">
                    Aananthal Technologies — Your trusted partner in leveraging AI,
                    machine learning, and scalable technologies to build intelligent
                    solutions for the next generation of businesses.
                </span>

            </p>

            {/* STEPS */}
            <div className="mt-14 flex flex-wrap md:flex-nowrap justify-center items-center gap-6 md:gap-10">

                {items.map((item, i) => (
                    <div key={i} className="flex items-center">

                        {/* ITEM */}
                        <div className="flex flex-col items-center text-center max-w-[100px]">
                            <div className="text-2xl mb-2 text-gray-800">
                                {item.icon}
                            </div>

                            <p
                                style={{ fontFamily: "'Libre Caslon Text', serif" }}
                                className="text-[12px] md:text-[13px] leading-tight whitespace-pre-line"
                            >
                                {item.label}
                            </p>
                        </div>

                        {/* ARROW (skip last) */}
                        {i !== items.length - 1 && (
                            <div className="hidden md:block mx-4 text-gray-400">
                                →
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}