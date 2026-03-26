import Navbar from "./components/Navbar";
import HiringStrip from "./components/HiringStrip";
import WhatsNew from "./components/WhatsNew";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import HeroSlider from "./components/HeroSlider";
import Banner from "./components/Banner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Navbar />
            <HiringStrip />
            <HeroSlider />
            <WhatsNew />
            <Features />
            <Testimonials />
            <Banner />
            <Contact />
            <Footer />
        </>
    );
}

export default App;