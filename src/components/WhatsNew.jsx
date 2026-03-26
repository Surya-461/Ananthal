import logo from "../assets/logo.png";
const Card = () => (
    <div className="group">

        {/* IMAGE */}
        <img src={logo} className="h-10" />

        {/* TITLE */}
        <h3
            style={{ fontFamily: "'Libre Caslon Text', serif" }}
            className="text-xl md:text-2xl leading-snug mb-3 text-black"
        >
            Lorem ipsum dolor sit amet, consectetur
        </h3>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-700 leading-relaxed max-w-[320px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* READ MORE */}
        <div className="mt-6 flex items-center justify-between border-b border-gray-300 pb-2 group-hover:border-black transition">
            <span className="text-sm tracking-wide">Read more</span>

            <span className="text-lg transform group-hover:translate-x-2 transition">
                →
            </span>
        </div>
    </div>
);

export default function WhatsNew() {
    return (
        <section className="px-6 md:px-16 py-16 md:py-24 bg-white">

            {/* HEADING */}
            <h2
                style={{ fontFamily: "'Libre Caslon Text', serif" }}
                className="text-3xl md:text-4xl mb-12"
            >
                What’s New!
            </h2>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
                <Card />
                <Card />
                <Card />
            </div>
        </section>
    );
}