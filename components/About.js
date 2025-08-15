export default function About() {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-4 gradient-text font-display">Tentang Saya</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-slate-700 to-blue-500 mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="animate-slide-up">
                        <div className="relative">
                            <div className="w-80 h-80 mx-auto relative overflow-hidden rounded-2xl shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-blue-600/50"></div>
                                <div className="absolute inset-4 bg-gray-800 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-user text-6xl text-gray-400"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <h3 className="text-3xl font-bold mb-6 text-white font-display">Pengembang Web Berpengalaman</h3>
                        <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                            Dengan pengalaman lebih dari 3 tahun dalam pengembangan web, saya fokus pada pembuatan aplikasi yang tidak hanya fungsional tetapi juga memberikan pengalaman pengguna yang luar biasa.
                        </p>
                        <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                            Spesialisasi saya meliputi Laravel untuk backend, JavaScript modern untuk frontend, dan pengoptimalan performa aplikasi web.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="text-center bg-slate-800/30 p-6 rounded-xl border border-slate-700/50">
                                <div className="text-4xl font-bold text-blue-400 mb-2 font-mono">3+</div>
                                <div className="text-gray-300 font-medium">Tahun Pengalaman</div>
                            </div>
                            <div className="text-center bg-slate-800/30 p-6 rounded-xl border border-slate-700/50">
                                <div className="text-4xl font-bold text-blue-400 mb-2 font-mono">25+</div>
                                <div className="text-gray-300 font-medium">Proyek Selesai</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}