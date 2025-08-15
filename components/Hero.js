export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0">
                <div className="w-72 h-72 bg-slate-700/20 rounded-full blur-3xl animate-float absolute top-20 left-20"></div>
                <div className="w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-float absolute bottom-20 right-20" style={{ animationDelay: '-3s' }}></div>
            </div>

            <div className="container mx-auto px-6 text-center relative z-10">
                <div className="animate-fade-in">
                    <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text font-display">Halo!</h1>
                    <h2 className="text-2xl md:text-4xl mb-8 text-gray-300 font-display">Saya <span className="text-blue-400 font-semibold">Developer Full Stack</span></h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        Berpengalaman dalam mengembangkan aplikasi web modern dengan Laravel, JavaScript, dan teknologi terdepan lainnya.
                    </p>
                    <div className="flex justify-center space-x-6">
                        <a href="#projects" className="bg-gradient-to-r from-slate-800 to-blue-600 px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1">
                            Lihat Proyek
                        </a>
                        <a href="#contact" className="border-2 border-blue-500 px-8 py-4 rounded-full hover:bg-blue-500/10 transition-all duration-300 transform hover:-translate-y-1">
                            Hubungi Saya
                        </a>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                <i className="fas fa-chevron-down text-2xl text-gray-400"></i>
            </div>
        </section>
    )
}