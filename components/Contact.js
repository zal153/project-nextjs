"use client";
import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');
    const [alertVisible, setAlertVisible] = useState(false);
    const [countdown, setCountdown] = useState(5);

    // Auto-hide alert setelah 5 detik dengan countdown
    useEffect(() => {
        if (submitStatus) {
            setAlertVisible(true);
            setCountdown(5);

            const countdownInterval = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(countdownInterval);
                        setAlertVisible(false);
                        setTimeout(() => setSubmitStatus(''), 300); // Delay untuk animasi fade out
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(countdownInterval);
        }
    }, [submitStatus]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('');

        try {
            // Ganti dengan Service ID, Template ID, dan Public Key EmailJS Anda
            const serviceId = 'service_3hgb4eu';
            const templateId = 'template_0eo66e7';
            const publicKey = 'b9jgdE1m57r8eP_DM';

            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                subject: formData.subject,
                message: formData.message,
                to_name: 'Rizal', // Nama penerima
            };

            // Uncomment baris di bawah setelah setup EmailJS
            await emailjs.send(serviceId, templateId, templateParams, publicKey);

            // Sementara pakai simulasi
            await new Promise(resolve => setTimeout(resolve, 2000));

            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            console.error('Error sending email:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const closeAlert = () => {
        setAlertVisible(false);
        setTimeout(() => setSubmitStatus(''), 300);
    };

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
                                <p className="text-gray-400">rizalvanderoz12154@gmail.com</p>
                            </div>
                        </div>

                        <div className="contact-item flex items-center space-x-6 glass-effect p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-phone text-2xl text-white"></i>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-white">Telepon</h3>
                                <p className="text-gray-400">+62 852-3128-6306</p>
                            </div>
                        </div>

                        <div className="contact-item flex items-center space-x-6 glass-effect p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-map-marker-alt text-2xl text-white"></i>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-white">Lokasi</h3>
                                <p className="text-gray-400">Sumenep, Jawa Timur</p>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="pt-8">
                            <h3 className="text-xl font-semibold mb-6 text-white">Ikuti Saya</h3>
                            <div className="flex space-x-4">
                                <a href="https://www.linkedin.com/in/rizal-ali-baba-05b288223" className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1" target='_blank'>
                                    <i className="fab fa-linkedin-in text-white"></i>
                                </a>
                                <a href="https://github.com/zal153" className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-gray-700/30 transition-all duration-300 transform hover:-translate-y-1" target='_blank'>
                                    <i className="fab fa-github text-white"></i>
                                </a>
                                <a href="https://web.facebook.com/rizal.a.baba.5" className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1" target='_blank'>
                                    <i className="fab fa-facebook-f text-white"></i>
                                </a>
                                <a href="https://www.instagram.com/rizalba12/" className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:-translate-y-1" target='_blank'>
                                    <i className="fab fa-instagram text-white"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="glass-effect p-8 rounded-2xl">
                        {submitStatus === 'success' && (
                            <div className={`mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 relative transition-all duration-300 ${alertVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-2'
                                }`}>
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <div className="flex items-center mb-2">
                                            <i className="fas fa-check-circle mr-2"></i>
                                            <span className="font-semibold">Pesan berhasil dikirim!</span>
                                        </div>
                                        <p className="text-sm">Terima kasih atas pesan Anda. Saya akan segera merespons.</p>
                                    </div>
                                    <button
                                        onClick={closeAlert}
                                        className="ml-4 text-green-400 hover:text-green-300 transition-colors"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                                {/* Progress bar countdown */}
                                <div className="mt-3 bg-green-600/30 rounded-full h-1">
                                    <div
                                        className="bg-green-400 h-1 rounded-full transition-all duration-1000 ease-linear"
                                        style={{ width: `${(countdown / 5) * 100}%` }}
                                    ></div>
                                </div>
                                <div className="text-xs mt-1 opacity-70">
                                    Akan hilang dalam {countdown} detik
                                </div>
                            </div>
                        )}
                        {submitStatus === 'error' && (
                            <div className={`mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 relative transition-all duration-300 ${alertVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-2'
                                }`}>
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <div className="flex items-center mb-2">
                                            <i className="fas fa-exclamation-triangle mr-2"></i>
                                            <span className="font-semibold">Terjadi kesalahan!</span>
                                        </div>
                                        <p className="text-sm">Silakan coba lagi atau hubungi langsung melalui email.</p>
                                    </div>
                                    <button
                                        onClick={closeAlert}
                                        className="ml-4 text-red-400 hover:text-red-300 transition-colors"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                                {/* Progress bar countdown */}
                                <div className="mt-3 bg-red-600/30 rounded-full h-1">
                                    <div
                                        className="bg-red-400 h-1 rounded-full transition-all duration-1000 ease-linear"
                                        style={{ width: `${(countdown / 5) * 100}%` }}
                                    ></div>
                                </div>
                                <div className="text-xs mt-1 opacity-70">
                                    Akan hilang dalam {countdown} detik
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-3 text-gray-300">Nama Lengkap</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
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
                                    value={formData.email}
                                    onChange={handleChange}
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
                                    value={formData.subject}
                                    onChange={handleChange}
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
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                                    placeholder="Tuliskan pesan Anda disini..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 transform hover:-translate-y-1 ${isSubmitting
                                    ? 'bg-gray-600 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-slate-800 to-blue-600 hover:shadow-xl hover:shadow-blue-500/25'
                                    }`}
                            >
                                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}