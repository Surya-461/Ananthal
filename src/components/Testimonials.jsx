export default function Testimonials() {
    const data = [
        {
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
            name: "Test user",
            role: "Founder & CEO",
        },
        {
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
            name: "Test user",
            role: "Robotics Technical Head",
        },
        {
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
            name: "Test user",
            role: "Development Head",
        },
        {
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
            name: "Test user",
            role: "Development Head",
        },
    ];

    return (
        <section className="px-6 md:px-16 py-16 md:py-24 bg-white">

            {/* HEADING */}
            <h2
                style={{ fontFamily: "'Libre Caslon Text', serif" }}
                className="text-2xl md:text-3xl mb-12"
            >
                Voices from the team
            </h2>

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

                {data.map((item, i) => (
                    <div key={i} className="flex flex-col">

                        {/* IMAGE PLACEHOLDER */}
                        <div className="bg-gray-300 h-[110px] rounded-xl mb-5"></div>

                        {/* QUOTE */}
                        <p
                            style={{ fontFamily: "'Libre Caslon Text', serif" }}
                            className="text-sm text-gray-800 leading-relaxed mb-5"
                        >
                            “{item.text}”
                        </p>

                        {/* USER INFO */}
                        <div className="mt-auto">
                            <p className="text-sm font-semibold flex items-center gap-1">
                                <span className="text-xs">⚓</span> {item.name}
                            </p>

                            <p className="text-xs text-gray-500 mt-1">
                                {item.role}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}