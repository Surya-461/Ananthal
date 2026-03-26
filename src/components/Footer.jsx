import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-black text-white pt-12 pb-6 px-6 sm:px-10 md:px-20">

            {/* TOP TEXT */}
            <p className="text-sm text-gray-300 mb-10 sm:mb-12">
                Escape the reality!
            </p>

            {/* MAIN CONTENT */}
            <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20 mb-16 lg:mb-20">

                {/* LEFT SIDE */}
                <div className="flex flex-col sm:flex-row gap-10 sm:gap-20">

                    {/* Stalk us */}
                    <div>
                        <h3 className="underline mb-3 text-white text-sm sm:text-base">
                            Stalk us
                        </h3>

                        <ul className="space-y-2 text-gray-300 text-sm sm:text-[15px]">
                            <li>
                                <a href="/about" className="hover:text-white cursor-pointer">
                                    About
                                </a>
                            </li>
                            <li>
                                <a href="/services" className="hover:text-white cursor-pointer">
                                    Service
                                </a>
                            </li>
                            <li>
                                <a href="/contact" className="hover:text-white cursor-pointer">
                                    Contact us
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="underline mb-3 text-white text-sm sm:text-base">
                            Products
                        </h3>
                        <ul className="space-y-2 text-gray-300 text-sm sm:text-[15px]">
                            <li>Thanu</li>
                            <li>Petcura</li>
                            <li>RaoPool</li>
                            <li>SolarScan</li>
                            <li>VFD</li>
                        </ul>
                    </div>

                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-5 text-gray-300 text-sm sm:text-[15px] max-w-md">

                    {/* Address */}
                    <div className="flex items-start gap-3">
                        <FaMapMarkerAlt className="text-base mt-[2px] shrink-0" />
                        <p className="leading-relaxed">
                            Aananthal Technologies Pvt. Ltd.,<br />
                            Horamavu Agara Main Road,<br />
                            Bangalore, Karnataka, 560043.
                        </p>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-3">
                        <FaPhoneAlt className="text-base shrink-0" />
                        <p>+91 7386990245</p>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-3">
                        <FaEnvelope className="text-base shrink-0" />
                        <p className="break-all">
                            aananthaltechnologies@gmail.com
                        </p>
                    </div>

                </div>
            </div>

            {/* HUMANS × AI */}
            <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10 sm:mb-12">
                <div className="flex-1 h-[1px] bg-gray-600"></div>

                <h2
                    style={{ fontFamily: "'Moon Dance', cursive" }}
                    className="text-3xl sm:text-4xl md:text-5xl tracking-[2px] leading-none whitespace-nowrap"
                >
                    Humans × AI
                </h2>

                <div className="flex-1 h-[1px] bg-gray-600"></div>
            </div>

            {/* BOTTOM */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-gray-400 gap-3">
                <p>
                    © 2026 Aananthal Technologies Pvt. Ltd., all rights reserved
                </p>

                <p className="hover:text-white cursor-pointer">
                    Privacy Policy
                </p>
            </div>
        </footer>
    );
}