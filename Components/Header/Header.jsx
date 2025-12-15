import HeaderTop from "./HeaderTop";
import Navbar from "./Navbar";

export default function Header() {
    return (
        <header className="fixed top-0 w-full bg-gray-300 lg:bg-white disable-select shadow z-40">
            <div className="max-w-7xl mx-auto px-4 lg:mt-6">
                <HeaderTop />
                <Navbar />
            </div>
        </header>
    );
}
