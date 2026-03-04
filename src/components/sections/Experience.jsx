import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';

const experiences = [
    {
        role: "Freelancer",
        company: "RMS Internationals",
        period: "September 2025",
        description: [
            "Built and deployed rmsinternationals.com",
            "Implemented responsive premium design",
            "Integrated SEO optimization",
            "Managed full deployment and performance improvements"
        ]
    },
    {
        role: "Frontend Intern",
        company: "IBM (Remote)",
        period: "June 2024 – July 2024",
        description: [
            "Developed cross-platform application using React and Firebase",
            "Implemented real-time data synchronization",
            "Improved UI performance",
            "Collaborated using Git and version control"
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience</h2>
                    <p className="text-gray-400">My professional journey in building software systems.</p>
                </motion.div>

                <div className="relative border-l border-white/10 ml-4 md:ml-0 space-y-12">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2, duration: 0.6 }}
                            className="relative pl-8 md:pl-10"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute w-4 h-4 bg-accent rounded-full -left-[8.5px] top-6 shadow-[0_0_15px_rgba(59,130,246,0.5)] ring-4 ring-[#030305]" />

                            <div className="glass-card p-8 group hover:-translate-y-1 transition-all duration-300">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">
                                            {exp.role}
                                        </h3>
                                        <div className="flex items-center gap-2 text-lg text-gray-300 mt-1">
                                            <FiBriefcase className="text-accent/70" />
                                            <span>{exp.company}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 shrink-0 mdSelf-start md:mt-2">
                                        <FiCalendar />
                                        <span>{exp.period}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3 text-gray-400">
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="flex gap-3">
                                            <span className="text-accent mt-1.5">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
