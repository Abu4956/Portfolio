import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
    return (
        <section id="about" className="py-24 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="glass-card p-10 md:p-14 relative overflow-hidden"
                >
                    {/* Decorative background glow */}
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />

                    <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
                        <span className="w-12 h-1 bg-accent rounded-full inline-block"></span>
                        About Me
                    </h2>

                    <div className="space-y-6 text-gray-300 text-lg leading-relaxed relative z-10">
                        <p>
                            I’m a software developer passionate about building high-performance web applications and intelligent systems. By combining modern frontend technologies like React with powerful backend solutions such as Node.js and Python, I strive to create seamless, scalable digital experiences.
                        </p>
                        <p>
                            My expertise lies in solving complex problems using efficient algorithms and scalable architecture. I believe in writing clean, maintainable code and continuously learning to keep up with the ever-evolving tech landscape.
                        </p>
                        <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 mt-8">
                            <div>
                                <h4 className="text-white font-bold text-xl">300+</h4>
                                <p className="text-sm text-gray-500">DSA Problems Solved</p>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-xl">15%</h4>
                                <p className="text-sm text-gray-500">Performance Boost</p>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-xl">5</h4>
                                <p className="text-sm text-gray-500">Developers Led</p>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-xl">New Delhi</h4>
                                <p className="text-sm text-gray-500">Location</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
