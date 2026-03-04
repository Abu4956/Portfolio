import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, integrate EmailJS or similar service here
        window.location.href = `mailto:abuobaidakopaganj@gmail.com?subject=Contact from ${formData.name}&body=${formData.message} (%0A%0A From: ${formData.email})`;
    };

    return (
        <section id="contact" className="py-24 relative bg-[#030305]">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Let's Connect</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Have a project in mind or just want to say hi? I'd love to hear from you.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="glass-card p-8">
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

                            <div className="space-y-6">
                                <a href="mailto:abuobaidakopaganj@gmail.com" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                        <FiMail size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm text-gray-400 font-medium">Email Address</h4>
                                        <p className="text-white group-hover:text-accent transition-colors">abuobaidakopaganj@gmail.com</p>
                                    </div>
                                </a>

                                <a href="https://wa.me/917800260625" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
                                        <FaWhatsapp size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm text-gray-400 font-medium">WhatsApp</h4>
                                        <p className="text-white group-hover:text-green-400 transition-colors">+91 7800260625</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-purple-500">
                                        <FiMapPin size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm text-gray-400 font-medium">Location</h4>
                                        <p className="text-white">New Delhi, India</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10 pt-10 border-t border-white/10">
                                <h4 className="text-sm text-gray-400 font-medium mb-4 uppercase tracking-wider">Social Profiles</h4>
                                <div className="flex gap-4">
                                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-white hover:text-black transition-colors border border-white/10">
                                        <FiGithub size={20} />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:bg-[#0077b5] hover:text-white transition-colors border border-white/10">
                                        <FiLinkedin size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 h-full flex flex-col justify-between space-y-6">
                            <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>

                            <div className="space-y-4 flex-grow">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1.5">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1.5">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1.5">Message</label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                                        placeholder="How can I help you?"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-accent hover:bg-accent-hover text-white font-medium py-4 px-6 rounded-lg transition-all flex items-center justify-center gap-2 mt-4"
                            >
                                Send Message <FiSend size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
