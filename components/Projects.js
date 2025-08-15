export default function Projects() {
    return (
        <section id="projects" className="py-20 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-4 gradient-text font-display">Proyek Terbaru</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-slate-700 to-blue-500 mx-auto mb-8"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Berikut adalah beberapa proyek yang telah saya kerjakan dengan berbagai teknologi modern
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Project 1 */}
                    <div className="project-card glass-effect rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <i className="fas fa-shopping-cart text-6xl text-white/50"></i>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-mono">Laravel</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-3 font-display">E-Commerce Platform</h3>
                            <p className="text-gray-400 mb-4">Platform e-commerce lengkap dengan sistem pembayaran, manajemen produk, dan dashboard admin.</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Laravel</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Vue.js</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">MySQL</span>
                            </div>
                            <div className="flex space-x-4">
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fab fa-github mr-2"></i> Github
                                </a>
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fas fa-external-link-alt mr-2"></i>Live Demo
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 2 */}
                    <div className="project-card glass-effect rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-slate-600/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 bg-gradient-to-br from-secondary to-accent relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <i className="fas fa-tasks text-6xl text-white/50"></i>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-mono">React</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-3 font-display">Task Management App</h3>
                            <p className="text-gray-400 mb-4">Aplikasi manajemen tugas dengan fitur kolaborasi tim, deadline tracking, dan notifikasi real-time.</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">React</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Node.js</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">MongoDB</span>
                            </div>
                            <div className="flex space-x-4">
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fab fa-github mr-2"></i> Github
                                </a>
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fas fa-external-link-alt mr-2"></i>Live Demo
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 3 */}
                    <div className="project-card glass-effect rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-400/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 bg-gradient-to-br from-accent to-primary relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <i className="fas fa-chart-line text-6xl text-white/50"></i>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-mono">Vue.js</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-3 font-display">Analytics Dashboard</h3>
                            <p className="text-gray-400 mb-4">Dashboard analytics dengan visualisasi data interaktif, laporan real-time, dan export data.</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Vue.js</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Laravel</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Chart.js</span>
                            </div>
                            <div className="flex space-x-4">
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fab fa-github mr-2"></i> Github
                                </a>
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fas fa-external-link-alt mr-2"></i> Live Demo
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 4 */}
                    <div className="project-card glass-effect rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 bg-gradient-to-br from-green-600 to-primary relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <i className="fas fa-mobile-alt text-6xl text-white/50"></i>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-mono">Mobile</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-3 font-display">Mobile API Backend</h3>
                            <p className="text-gray-400 mb-4">RESTful API untuk aplikasi mobile dengan autentikasi JWT, rate limiting, dan dokumentasi lengkap.</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Laravel</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">JWT</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Swagger</span>
                            </div>
                            <div className="flex space-x-4">
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fab fa-github mr-2"></i> Github
                                </a>
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fas fa-external-link-alt mr-2"></i> API Docs
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 5 */}
                    <div className="project-card glass-effect rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 bg-gradient-to-br from-purple-600 to-secondary relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <i className="fas fa-graduation-cap text-6xl text-white/50"></i>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-mono">Education</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-3 font-display">Learning Management System</h3>
                            <p className="text-gray-400 mb-4">Platform pembelajaran online dengan video streaming, quiz interaktif, dan tracking progress siswa.</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Laravel</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Vue.js</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Video.js</span>
                            </div>
                            <div className="flex space-x-4">
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fab fa-github mr-2"></i> Github
                                </a>
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fas fa-external-link-alt mr-2"></i> Live Demo
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 6 */}
                    <div className="project-card glass-effect rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 bg-gradient-to-br from-red-600 to-accent relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <i className="fas fa-blog text-6xl text-white/50"></i>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-mono">CMS</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-3 font-display">Content Management System</h3>
                            <p className="text-gray-400 mb-4">CMS kustom dengan editor WYSIWYG, media management, dan sistem role-based permissions.</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Laravel</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">TinyMCE</span>
                                <span className="bg-slate-800 text-blue-400 px-3 py-1 rounded-full text-sm font-mono">Redis</span>
                            </div>
                            <div className="flex space-x-4">
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fab fa-github mr-2"></i> Github
                                </a>
                                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                                    <i className="fas fa-external-link-alt mr-2"></i> Live Demo
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <a href="#" className="bg-gradient-to-r from-slate-800 to-blue-600 px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1">
                        Lihat Semua Proyek
                    </a>
                </div>
            </div>
        </section>
    )
}