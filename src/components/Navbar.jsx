import logo from "../assets/logo.png";

export default function Navbar() {
    return (
        <div className="flex justify-between items-center px-6 md:px-12 py-4 bg-white">

            <div className="flex items-center gap-2">
                <img src={logo} className="h-12" />
            </div>

            <div className="hidden md:flex gap-10 text-sm">
                <a href="#" >Home</a>
                <a href="#products">Products</a>
                <a href="#services">Services</a>
                <a href="#contact">Contact</a>
            </div>
        </div>
    );
}