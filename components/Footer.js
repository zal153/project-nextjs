export default function Footer() {
    return (
        <footer className="py-12 bg-black/50 border-t border-gray-800">
            <div className="container mx-auto px-6">
                <div className="text-center">
                    <div className="text-2xl font-bold gradient-text mb-4 font-display">Portfolio</div>
                    <p className="text-gray-400 mb-6">
                        Dibuat dengan ❤️ menggunakan HTML, Tailwind CSS, dan JavaScript
                    </p>
                    <div className="flex justify-center space-x-6 text-gray-400">
                        <a href="#home" className="hover:text-blue-400 transition-colors">Beranda</a>
                        <a href="#about" className="hover:text-blue-400 transition-colors">Tentang</a>
                        <a href="#projects" className="hover:text-blue-400 transition-colors">Proyek</a>
                        <a href="#contact" className="hover:text-blue-400 transition-colors">Kontak</a>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-800">
                        <p className="text-gray-500 text-sm">
                            © 2025 Nama Anda. Semua hak dilindungi.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}