export default function HiringStrip() {
    return (
        <div className="bg-[#eeeeee] py-2 overflow-hidden whitespace-nowrap">
            <div className="animate-marquee text-sm text-gray-700">
                {Array(12)
                    .fill("We’re Hiring, Apply Now!!")
                    .map((t, i) => (
                        <span key={i} className="mx-8">{t}</span>
                    ))}
            </div>
        </div>
    );
}