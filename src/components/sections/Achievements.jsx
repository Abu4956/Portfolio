import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiAward, FiActivity } from 'react-icons/fi';

const stats = [
    {
        id: 1,
        icon: <FiCode className="text-blue-500" size={32} />,
        value: "300+",
        label: "DSA Problems Solved",
        platform: "LeetCode, GFG, HackerRank"
    },
    {
        id: 2,
        icon: <FiAward className="text-purple-500" size={32} />,
        value: "Head",
        label: "Web Development",
        platform: "Maashiyaat Econetwork"
    },
    {
        id: 3,
        icon: <FiUsers className="text-green-500" size={32} />,
        value: "5+",
        label: "Developers Led",
        platform: "Team Management"
    },
    {
        id: 4,
        icon: <FiActivity className="text-rose-500" size={32} />,
        value: "15%",
        label: "Performance Boost",
        platform: "Platform Optimization"
    }
];

export default function Achievements() {
    return (
        <section id="achievements" className="py-24 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-600/5 rotate-[-45deg] blur-[120px]" />

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Milestones & Impact</h2>
                    <p className="text-gray-400">Numbers and roles that define my journey.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5, type: "spring" }}
                            className="glass-card p-8 flex flex-col items-center text-center group hover:bg-white/[0.08] transition-all"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                {stat.icon}
                            </div>

                            <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
                            <p className="text-lg font-medium text-gray-300 mb-1">{stat.label}</p>
                            <p className="text-sm text-gray-500">{stat.platform}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
