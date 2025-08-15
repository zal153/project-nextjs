export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full glass-effect z-50 transition-all duration-300" id="navbar">
            <div className="container mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    <div className="text-2xl font-bold gradient-text font-display">Portfolio</div>
                    <div className="hidden md:flex space-x-8">
                        <a href="#home" className="nav-link hover:text-blue-400 transition-colors duration-300">Beranda</a>
                        <a href="#about" className="nav-link hover:text-blue-400 transition-colors duration-300">Tentang</a>
                        <a href="#skills" className="nav-link hover:text-blue-400 transition-colors duration-300">Keahlian</a>
                        <a href="#projects" className="nav-link hover:text-blue-400 transition-colors duration-300">Proyek</a>
                        <a href="#contact" className="nav-link hover:text-blue-400 transition-colors duration-300">Kontak</a>
                    </div>
                    <button className="md:hidden text-white" id="mobile-menu-btn">
                        <i className="fas fa-bars text-xl"></i>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden hidden" id="mobile-menu">
                <div className="px-6 py-4 space-y-4 bg-black/50">
                    <a href="#home" className="block hover:text-blue-400 transition-colors">Beranda</a>
                    <a href="#about" className="block hover:text-blue-400 transition-colors">Tentang</a>
                    <a href="#skills" className="block hover:text-blue-400 transition-colors">Keahlian</a>
                    <a href="#projects" className="block hover:text-blue-400 transition-colors">Proyek</a>
                    <a href="#contact" className="block hover:text-blue-400 transition-colors">Kontak</a>
                </div>
            </div>
        </nav>
    )
}