export default function Skills() {
    return (
        <section id="skills" className="py-20 bg-black/30">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-4 gradient-text font-display">Keahlian Teknis</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-slate-700 to-blue-500 mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Frontend Skills */}
                    <div className="glass-effect p-8 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="text-center mb-6">
                            <i className="fas fa-laptop-code text-4xl text-blue-500 mb-4"></i>
                            <h3 className="text-2xl font-bold font-display">Frontend</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="skill-item" data-skill="90">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">HTML/CSS</span>
                                    <span className="font-mono text-blue-400">90%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '90%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item" data-skill="85">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">JavaScript</span>
                                    <span className="font-mono text-blue-400">85%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item" data-skill="80">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">React/Vue</span>
                                    <span className="font-mono text-blue-400">80%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '80%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Backend Skills */}
                    <div className="glass-effect p-8 rounded-2xl hover:shadow-2xl hover:shadow-slate-600/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="text-center mb-6">
                            <i className="fas fa-server text-4xl text-slate-400 mb-4"></i>
                            <h3 className="text-2xl font-bold font-display">Backend</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="skill-item" data-skill="95">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">Laravel</span>
                                    <span className="font-mono text-slate-400">95%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-slate-600 to-slate-400 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '95%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item" data-skill="88">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">PHP</span>
                                    <span className="font-mono text-slate-400">88%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-slate-600 to-slate-400 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '88%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item" data-skill="85">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">MySQL</span>
                                    <span className="font-mono text-slate-400">85%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-slate-600 to-slate-400 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tools Skills */}
                    <div className="glass-effect p-8 rounded-2xl hover:shadow-2xl hover:shadow-blue-400/20 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="text-center mb-6">
                            <i className="fas fa-tools text-4xl text-blue-400 mb-4"></i>
                            <h3 className="text-2xl font-bold font-display">Tools & Lainnya</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="skill-item" data-skill="90">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">Git</span>
                                    <span className="font-mono text-blue-400">90%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-blue-500 to-blue-300 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '90%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item" data-skill="85">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">Docker</span>
                                    <span className="font-mono text-blue-400">85%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-blue-500 to-blue-300 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item" data-skill="80">
                                <div className="flex justify-between mb-2">
                                    <span className="font-mono text-gray-300">AWS</span>
                                    <span className="font-mono text-blue-400">80%</span>
                                </div>
                                <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div className="bg-gradient-to-r from-blue-500 to-blue-300 h-3 rounded-full skill-bar transition-all duration-1000 ease-out" style={{ width: '80%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}