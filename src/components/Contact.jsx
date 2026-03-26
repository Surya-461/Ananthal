export default function Contact() {
    return (
        <section className="bg-white px-6 md:px-20 py-20 flex flex-col lg:flex-row gap-16 items-start">

            {/* LEFT SIDE */}
            <div className="lg:w-1/3">
                <h2
                    style={{ fontFamily: "'Libre Caslon Text', serif" }}
                    className="text-4xl mb-10"
                >
                    Let’s work together !
                </h2>

                <p
                    style={{ fontFamily: "'Libre Caslon Text', serif" }}
                    className="italic font-bold text-2xl leading-relaxed"
                ><br /><br />
                    No degrees. <br />
                    No DSA. <br />
                    Just passion 🔥
                </p>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="lg:w-2/3 w-full bg-[#cfcfcf] p-8 md:p-10">

                <form className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* NAME */}
                    <div>
                        <input className="w-full p-3 bg-white text-sm outline-none" placeholder="Name" />
                        <p className="text-xs mt-1 text-gray-700">
                            What we should call you? *
                        </p>
                    </div>

                    {/* PHONE */}
                    <div>
                        <input className="w-full p-3 bg-white text-sm outline-none" placeholder="Phone number" />
                        <p className="text-xs mt-1 text-gray-700">
                            How can we call you? *
                        </p>
                    </div>

                    {/* EMAIL */}
                    <div>
                        <input className="w-full p-3 bg-white text-sm outline-none" placeholder="Email" />
                        <p className="text-xs mt-1 text-gray-700">
                            How can we mail you? *
                        </p>
                    </div>

                    {/* QUALIFICATION */}
                    <div>
                        <input className="w-full p-3 bg-white text-sm outline-none" placeholder="Highest Qualification" />
                        <p className="text-xs mt-1 text-gray-700">
                            How many years you wasted? *
                        </p>
                    </div>

                    {/* PASSION */}
                    <div>
                        <input className="w-full p-3 bg-white text-sm outline-none" placeholder="Passion Levels" />
                        <p className="text-xs mt-1 text-gray-700">
                            Rate yourself out of 10! *
                        </p>
                    </div>

                    {/* RADIO */}
                    <div className="flex flex-col justify-between">
                        <div className="flex items-center gap-4 mt-2">
                            <label className="flex items-center gap-2 text-sm">
                                <input type="radio" name="ai" />
                                Yes
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="radio" name="ai" />
                                No
                            </label>
                        </div>

                        <p className="text-xs text-gray-700 mt-2">
                            Do you believe AI replace humans? *
                        </p>
                    </div>

                    {/* TEXTAREA */}
                    <div className="md:col-span-2">
                        <textarea
                            className="w-full p-3 bg-white text-sm outline-none h-32"
                            placeholder="Why?"
                        />
                        <p className="text-xs mt-1 text-gray-700">
                            Why we should hire you? *
                        </p>
                    </div>

                    {/* BUTTON */}
                    <div className="flex items-end justify-center md:justify-end">
                        <button className="bg-[#c40000] text-white px-8 py-2 rounded-full tracking-[3px]">
                            SUBMIT
                        </button>
                    </div>

                </form>
            </div>
        </section>
    );
}