import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
    {
        title: "Programming Languages",
        skills: ["C++", "JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
        color: "from-blue-500/20 to-blue-600/5",
        borderColor: "group-hover:border-blue-500/50"
    },
    {
        title: "Frameworks & Tools",
        skills: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Firebase", "AWS", "REST APIs"],
        color: "from-purple-500/20 to-purple-600/5",
        borderColor: "group-hover:border-purple-500/50"
    },
    {
        title: "Core Concepts",
        skills: ["Data Structures", "Algorithms", "Object-Oriented Programming", "System Design", "Agile Development"],
        color: "from-emerald-500/20 to-emerald-600/5",
        borderColor: "group-hover:border-emerald-500/50"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 100 }
    }
};

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative bg-[#050508]">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Arsenal</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Mastering the right tools to build elegant, scalable, and high-performance applications.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2, duration: 0.6 }}
                            className={`glass-card p-8 group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 border-white/5 ${category.borderColor}`}
                        >
                            {/* Category Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <h3 className="text-2xl font-bold mb-6 relative z-10 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                {category.title}
                            </h3>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex flex-wrap gap-3 relative z-10"
                            >
                                {category.skills.map((skill, i) => (
                                    <motion.span
                                        key={i}
                                        variants={itemVariants}
                                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
