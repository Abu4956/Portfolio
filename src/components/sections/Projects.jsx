import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const projects = [
    {
        title: "Pothole & Speedbump Detection",
        description: "Real-time object detection system detecting potholes and speed bumps. Awarded Best Technical Project among 15 teams.",
        images: ["/images/pothole.png", "/images/pothole_analytics.png"],
        tech: ["Python", "OpenCV", "YOLOv8"],
        features: ["85%+ Accuracy", "Real-time Processing", "Alert System"],
        color: "from-blue-600/20 to-purple-600/20",
        gradientHover: "group-hover:from-blue-600/30 group-hover:to-purple-600/30",
        links: { github: "#", live: "#" }
    },
    {
        title: "Weather Now",
        description: "Responsive weather dashboard displaying real-time weather information and forecasts using external API integration.",
        images: ["/images/weather.png"],
        tech: ["React.js", "OpenWeather API", "Tailwind CSS"],
        features: ["Location Based", "5-Day Forecast", "Dynamic Backgrounds"],
        color: "from-amber-500/20 to-orange-600/20",
        gradientHover: "group-hover:from-amber-500/30 group-hover:to-orange-600/30",
        links: { github: "#", live: "#" }
    },
    {
        title: "GTG Perfumes",
        description: "A premium e-commerce platform for fragrances featuring a sleek modern UI, product subscriptions, and interactive scent galleries.",
        images: ["/images/gtg.png", "/images/gtg_checkout.png"],
        tech: ["React.js", "Tailwind CSS", "UI/UX"],
        features: ["Subscription Model", "Interactive Gallery", "Premium Design"],
        color: "from-emerald-600/20 to-green-600/20",
        gradientHover: "group-hover:from-emerald-600/30 group-hover:to-green-600/30",
        links: { github: "#", live: "#" }
    },
    {
        title: "Magical Dent'z",
        description: "A comprehensive dental clinic website featuring appointment booking, service details, patient reviews, and clinic information with a clean, trustworthy design.",
        images: ["/images/dentz1.png", "/images/dentz2.png"],
        tech: ["React.js", "Tailwind CSS", "UI/UX"],
        features: ["Appointment Booking", "Review System", "Responsive Design"],
        color: "from-teal-500/20 to-cyan-600/20",
        gradientHover: "group-hover:from-teal-500/30 group-hover:to-cyan-600/30",
        links: { github: "#", live: "#" }
    }
];

const ProjectCard = ({ project, idx }) => {
    const [currentImage, setCurrentImage] = useState(0);

    const nextImage = (e) => {
        e.preventDefault();
        setCurrentImage((prev) => (prev + 1) % project.images.length);
    };

    const prevImage = (e) => {
        e.preventDefault();
        setCurrentImage((prev) => (prev - 1 + project.images.length) % project.images.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="glass-card group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 flex flex-col h-full bg-[#0a0a0f]"
        >
            <div className="h-56 lg:h-64 relative w-full overflow-hidden border-b border-white/10 shrink-0 group/slider">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={currentImage}
                        src={project.images[currentImage]}
                        alt={`${project.title} screenshot ${currentImage + 1}`}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-full object-cover transition-transform duration-700 opacity-80 group-hover:opacity-100 absolute inset-0"
                    />
                </AnimatePresence>

                <div className={`absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-90`} />

                {/* Slider Controls */}
                {project.images.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300">
                        <button
                            onClick={prevImage}
                            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:bg-black/80 transition-all z-20"
                        >
                            <FiChevronLeft />
                        </button>
                        <button
                            onClick={nextImage}
                            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:bg-black/80 transition-all z-20"
                        >
                            <FiChevronRight />
                        </button>
                    </div>
                )}

                {/* Dots indicator */}
                {project.images.length > 1 && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-20">
                        {project.images.map((_, i) => (
                            <div
                                key={i}
                                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentImage ? 'w-4 bg-white' : 'w-1.5 bg-white/40'}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Project Abstract Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} ${project.gradientHover} opacity-30 transition-all duration-500 pointer-events-none`} />

            <div className="p-8 pb-6 relative z-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors leading-tight">
                        {project.title}
                    </h3>
                    <div className="flex gap-4">
                        <a href={project.links.github} className="text-gray-400 hover:text-white transition-colors">
                            <FiGithub size={22} />
                        </a>
                        <a href={project.links.live} className="text-gray-400 hover:text-white transition-colors">
                            <FiExternalLink size={22} />
                        </a>
                    </div>
                </div>

                <p className="text-gray-300 mb-8 leading-relaxed flex-grow">
                    {project.description}
                </p>

                <div className="space-y-6">
                    <div>
                        <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">Key Features</h4>
                        <ul className="flex justify-start gap-2 flex-wrap">
                            {project.features.map((feature, i) => (
                                <li key={i} className="text-sm text-gray-300 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-accent/70 rounded-full"></span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                        {project.tech.map((tech, i) => (
                            <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-gray-400">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative bg-[#050508]">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">A showcase of complex problems I've solved through engineering.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <ProjectCard key={idx} project={project} idx={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
