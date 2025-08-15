export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-black/30 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-4 gradient-text font-display">Mari Berkolaborasi</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-slate-700 to-blue-500 mx-auto mb-8"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Tertarik untuk bekerja sama? Saya siap membantu mewujudkan proyek digital Anda
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="contact-item flex items-center space-x-6 glass-effect p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-envelope text-2xl text-white"></i>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-white">Email</h3>
                                <p className="text-gray-400">your.email@example.com</p>
                            </div>
                        </div>

                        <div className="contact-item flex items-center space-x-6 glass-effect p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-phone text-2xl text-white"></i>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-white">Telepon</h3>
                                <p className="text-gray-400">+62 812-3456-7890</p>
                            </div>
                        </div>

                        <div className="contact-item flex items-center space-x-6 glass-effect p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-map-marker-alt text-2xl text-white"></i>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-white">Lokasi</h3>
                                <p className="text-gray-400">Sidoarjo, Jawa Timur</p>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="pt-8">
                            <h3 className="text-xl font-semibold mb-6 text-white">Ikuti Saya</h3>
                            <div className="flex space-x-4">
                                <a href="#" className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1">
                                    <i className="fab fa-linkedin-in text-white"></i>
                                </a>
                                <a href="#" className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-gray-700/30 transition-all duration-300 transform hover:-translate-y-1">
                                    <i className="fab fa-github text-white"></i>
                                </a>
                                <a href="#" className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1">
                                    <i className="fab fa-twitter text-white"></i>
                                </a>
                                <a href="#" className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:-translate-y-1">
                                    <i className="fab fa-instagram text-white"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="glass-effect p-8 rounded-2xl">
                        <form id="contact-form" className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-3 text-gray-300">Nama Lengkap</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                    placeholder="Masukkan nama lengkap Anda"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-3 text-gray-300">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                    placeholder="nama@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-3 text-gray-300">Subjek</label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                    placeholder="Subjek pesan"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-3 text-gray-300">Pesan</label>
                                <textarea
                                    name="message"
                                    rows="5"
                                    required
                                    className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                                    placeholder="Tuliskan pesan Anda disini..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                id="submit-button"
                                className="w-full bg-gradient-to-r from-slate-800 to-blue-600 py-3 rounded-lg font-semibold text-white hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1"
                            >
                                Kirim Pesan
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}