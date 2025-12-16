'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Code2, Palette, Smartphone, Zap } from "lucide-react";

// Lazy loading image component
const LazyImage = ({ src, alt, ...props }: any) => {
    return (
        <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            {...props}
        />
    );
};export default function Portfolio() {
    const [activeNav, setActiveNav] = useState('home');
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const services = [
        { icon: Code2, title: "Web Development", desc: "Custom websites & scalable web applications", color: "from-blue-400 to-cyan-400" },
        { icon: Smartphone, title: "Mobile Apps", desc: "iOS & Android app support & development", color: "from-purple-400 to-pink-400" },
        { icon: Palette, title: "Design & Assets", desc: "Logo, UI/UX, templates & digital content", color: "from-orange-400 to-red-400" },
        { icon: Zap, title: "Digital Solutions", desc: "Custom solutions & content delivery", color: "from-green-400 to-emerald-400" },
    ];

    const projects = [
        { name: "AI Child Companion System", tech: ["Python", "AI/ML", "React"], desc: "Intelligent companion using advanced AI algorithms" },
        { name: "Multi-Profile WhatsApp Dashboard", tech: ["React", "Node.js", "WebSocket"], desc: "Enterprise dashboard for multiple profiles" },
        { name: "IPTV Platform", tech: ["JavaScript", "Streaming", "Backend"], desc: "Scalable IPTV with live streaming" },
        { name: "Network Monitoring Tools", tech: ["C++", "Systems", "Real-time"], desc: "Real-time network diagnostics platform" },
        { name: "AI Video Platform", tech: ["Python", "AI", "Video API"], desc: "AI-powered video processing system" },
        { name: "Green Computing Research", tech: ["Systems", "Research", "Optimization"], desc: "Sustainable computing architecture" },
    ];

    const skills = [
        { category: "Languages", items: ["JavaScript", "Python", "C++", "Java"], color: "from-blue-400 to-blue-600" },
        { category: "Web Tech", items: ["React", "Node.js", "Express", "Next.js"], color: "from-purple-400 to-purple-600" },
        { category: "Specializations", items: ["Web Engineering", "Machine Learning", "IPTV", "Cloud"], color: "from-pink-400 to-pink-600" },
        { category: "Design & Tools", items: ["UI/UX", "APIs", "Security", "Networking"], color: "from-orange-400 to-orange-600" },
    ];

    const handleScroll = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveNav(sectionId);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    const floatingVariants = {
        float: {
            y: [-8, 8, -8],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
            },
        },
    };

    const rotateVariants = {
        rotate: {
            rotate: 360,
            transition: {
                duration: 20,
                repeat: Infinity,
                ease: "linear",
            },
        },
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
            {/* Loading Animation */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-white flex items-center justify-center z-[100]"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Animated Cursor */}
            <motion.div
                className="fixed w-8 h-8 border-2 border-blue-600 rounded-full pointer-events-none z-40 hidden lg:block"
                animate={{
                    x: mousePosition.x - 16,
                    y: mousePosition.y - 16,
                }}
                transition={{ type: "tween", ease: "linear", duration: 0.1 }}
            />

            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-xl border-b border-gray-100 z-50 shadow-sm">
                <motion.div
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center"
                >
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
                    >
                        MB
                    </motion.h1>
                    <div className="flex gap-8 text-sm font-medium">
                        {[
                            { id: 'home', label: 'Home' },
                            { id: 'services', label: 'Services' },
                            { id: 'projects', label: 'Projects' },
                            { id: 'contact', label: 'Contact' }
                        ].map((link, i) => (
                            <motion.button
                                key={link.id}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                                onClick={() => handleScroll(link.id)}
                                className={`relative transition-colors duration-300 ${activeNav === link.id ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                {link.label}
                                {activeNav === link.id && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
                {/* Animated background elements */}
                <motion.div
                    variants={rotateVariants}
                    animate="rotate"
                    className="absolute top-10 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                />
                <motion.div
                    variants={rotateVariants}
                    animate="rotate"
                    transition={{ delay: 1 }}
                    className="absolute bottom-10 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                />

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="inline-block mb-6"
                            >
                                <motion.span
                                    animate={{ y: [-2, 2, -2] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="inline-block px-4 py-2 rounded-full border border-blue-300 bg-blue-100 text-blue-700 text-xs font-semibold tracking-wider shadow-lg"
                                >
                                    🚀 FULL-STACK SOFTWARE ENGINEER
                                </motion.span>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                                className="mb-6"
                            >
                                <motion.h1
                                    className="text-6xl md:text-7xl font-black leading-tight mb-2 text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4, duration: 0.8 }}
                                >
                                    Muhammad Bilal
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5, duration: 0.8 }}
                                    className="text-2xl md:text-3xl font-bold text-gray-900"
                                >
                                    Full-Stack Software Engineer
                                </motion.p>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.45, duration: 0.8 }}
                                className="text-3xl md:text-4xl font-bold leading-tight mb-6 text-gray-800"
                            >
                                Building Digital Solutions
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.65 }}
                                    className="block text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text"
                                >
                                    That Make Impact
                                </motion.span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.55, duration: 0.8 }}
                                className="text-gray-600 text-lg leading-relaxed mb-10 max-w-lg"
                            >
                                I craft scalable web applications, stunning UI/UX designs, and innovative digital solutions using modern technologies like React, Next.js, and Node.js. Let's build something extraordinary.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="flex flex-wrap gap-4"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.08, boxShadow: "0 20px 30px rgba(37, 99, 235, 0.3)" }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleScroll('projects')}
                                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
                                >
                                    View My Work <ArrowRight className="w-4 h-4" />
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.08, backgroundColor: "rgba(229, 231, 235, 0.5)" }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleScroll('contact')}
                                    className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-gray-400 transition-all"
                                >
                                    Contact Me
                                </motion.button>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                className="flex gap-12 mt-16"
                            >
                                {[
                                    { num: "50+", label: "Projects" },
                                    { num: "30+", label: "Clients" },
                                    { num: "5+", label: "Years" }
                                ].map((stat, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ y: -5 }}
                                        className="group cursor-pointer"
                                    >
                                        <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all">
                                            {stat.num}
                                        </p>
                                        <p className="text-gray-600 text-sm">{stat.label}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                            className="hidden md:flex flex-col items-center gap-8"
                        >
                            {/* Avatar with animated border */}
                            <motion.div variants={floatingVariants} animate="float">
                                <div className="relative">
                                    {/* Animated border ring */}
                                    <motion.div
                                        className="absolute -inset-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full blur-lg opacity-40"
                                        variants={rotateVariants}
                                        animate="rotate"
                                    />

                                    {/* Avatar container */}
                                    <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
                                        <LazyImage
                                            src="/avatar.png"
                                            alt="Muhammad Bilal"
                                        />
                                    </div>

                                    {/* Animated orbit dots */}
                                    <motion.div
                                        className="absolute inset-0 w-full h-full"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    >
                                        <div className="absolute w-3 h-3 bg-blue-400 rounded-full top-0 left-1/2 transform -translate-x-1/2 -translate-y-3" />
                                        <div className="absolute w-3 h-3 bg-purple-400 rounded-full bottom-1/2 right-0 transform translate-x-3" />
                                        <div className="absolute w-3 h-3 bg-pink-400 rounded-full bottom-0 left-1/2 transform -translate-x-1/2 translate-y-3" />
                                    </motion.div>
                                </div>
                            </motion.div>

                            {/* Tech stack badges */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="flex flex-wrap gap-3 justify-center"
                            >
                                {[
                                    { name: "React", color: "from-blue-400 to-cyan-400" },
                                    { name: "Framer Motion", color: "from-purple-400 to-pink-400" },
                                    { name: "Tailwind", color: "from-cyan-400 to-blue-400" },
                                    { name: "Next.js", color: "from-gray-900 to-gray-700" },
                                    { name: "Node.js", color: "from-green-400 to-emerald-400" },
                                    { name: "Python", color: "from-blue-500 to-yellow-400" }
                                ].map((tech, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.9 + i * 0.05 }}
                                        whileHover={{ scale: 1.1, y: -5 }}
                                        className={`px-4 py-2 rounded-full bg-gradient-to-r ${tech.color} text-white text-xs font-bold shadow-lg hover:shadow-xl transition-all backdrop-blur-sm`}
                                    >
                                        {tech.name}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 px-6 bg-white relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.1 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 bg-gradient-to-b from-blue-100 to-transparent"
                />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">Services I Offer</h2>
                        <p className="text-gray-600 text-lg max-w-2xl">Comprehensive solutions tailored to your business needs</p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {services.map((service, idx) => {
                            const Icon = service.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    whileHover={{ y: -12, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)" }}
                                    className="p-8 bg-white/70 backdrop-blur-xl border-2 border-white/30 rounded-2xl hover:border-blue-300 transition-all group cursor-pointer relative overflow-hidden shadow-lg"
                                >
                                    <motion.div
                                        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10`}
                                        transition={{ duration: 0.4 }}
                                    />
                                    <div className="relative z-10">
                                        <motion.div
                                            whileHover={{ scale: 1.15, rotate: 15 }}
                                            transition={{ type: "spring", stiffness: 200 }}
                                            className={`p-4 w-fit rounded-xl bg-gradient-to-r ${service.color} mb-5 shadow-lg`}
                                        >
                                            <Icon className="w-7 h-7 text-white" />
                                        </motion.div>
                                        <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">{service.title}</h3>
                                        <p className="text-gray-700 text-sm leading-relaxed">{service.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="py-24 px-6 bg-gray-50 relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.1 }}
                    className="absolute inset-0 bg-gradient-to-b from-purple-100 to-transparent"
                />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold mb-16 text-gray-900"
                    >
                        Technical Expertise
                    </motion.h2>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {skills.map((skill, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)" }}
                                className="p-8 rounded-2xl border-2 border-gray-200 bg-white/70 backdrop-blur-xl hover:border-blue-400 transition-all group shadow-md"
                            >
                                <motion.h3
                                    className={`text-xs font-black bg-gradient-to-r ${skill.color} bg-clip-text text-transparent mb-6 uppercase tracking-wider`}
                                >
                                    {skill.category}
                                </motion.h3>
                                <ul className="space-y-4">
                                    {skill.items.map((item, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            viewport={{ once: true }}
                                            className="flex items-center gap-3 group/item cursor-pointer"
                                        >
                                            <motion.span
                                                className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${skill.color} shadow-md`}
                                                whileHover={{ scale: 2, boxShadow: "0 0 15px rgba(0,0,0,0.2)" }}
                                            />
                                            <span className="font-semibold text-gray-900 group-hover/item:text-transparent group-hover/item:bg-gradient-to-r group-hover/item:from-blue-600 group-hover/item:to-purple-600 group-hover/item:bg-clip-text transition-all">{item}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-24 px-6 bg-white relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.1 }}
                    className="absolute inset-0 bg-gradient-to-b from-pink-100 to-transparent"
                />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">Featured Projects</h2>
                        <p className="text-gray-600 text-lg">Diverse projects showcasing scalability and excellence</p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {projects.map((project, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: -12, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)" }}
                                className="p-8 bg-white/70 backdrop-blur-xl border-2 border-white/30 rounded-2xl hover:border-purple-300 transition-all group cursor-pointer overflow-hidden relative shadow-lg"
                            >
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 opacity-0 group-hover:opacity-10"
                                    transition={{ duration: 0.4 }}
                                />
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all">{project.name}</h3>
                                    <p className="text-gray-700 text-sm mb-6 leading-relaxed">{project.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t, i) => (
                                            <motion.span
                                                key={i}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: i * 0.05 }}
                                                viewport={{ once: true }}
                                                className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-xs font-bold hover:scale-110 transition-transform shadow-sm"
                                            >
                                                {t}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="contact" className="py-24 px-6 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.2 }}
                    className="absolute inset-0 bg-black"
                />
                <motion.div
                    className="absolute top-10 right-10 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10"
                    variants={rotateVariants}
                    animate="rotate"
                />

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto text-center relative z-10"
                >
                    <h2 className="text-5xl font-bold mb-6 text-white">Ready to Start?</h2>
                    <p className="text-blue-100 text-lg mb-12">
                        Let's collaborate to bring your ideas to life. Contact me today!
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center items-center">
                        <motion.a
                            href="https://wa.me/923493394517?text=Hi%20Bilal,%20I'd%20like%20to%20start%20a%20project%20with%20you"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.08, boxShadow: "0 20px 30px rgba(255, 255, 255, 0.3)" }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                            Start a Project <ArrowRight className="w-4 h-4" />
                        </motion.a>
                        <motion.a
                            href="mailto:chbilal.se@gmail.com?subject=Let's Schedule a Meeting"
                            whileHover={{ scale: 1.08, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg transition-all"
                        >
                            Schedule a Meeting
                        </motion.a>
                    </div>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-200 py-16 px-6 bg-gradient-to-b from-white to-gray-50">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="grid md:grid-cols-3 gap-12 mb-12">
                        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-3">
                            <h3 className="font-black text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Muhammad Bilal</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">Full-Stack Software Engineer crafting innovative digital solutions</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="space-y-4">
                            <h3 className="font-bold text-gray-900 text-lg">Quick Links</h3>
                            <ul className="space-y-3 text-gray-600 text-sm">
                                {[
                                    { label: 'Services', id: 'services' },
                                    { label: 'Projects', id: 'projects' },
                                    { label: 'Contact', id: 'contact' }
                                ].map((link) => (
                                    <li key={link.id}>
                                        <motion.button
                                            whileHover={{ x: 5, color: "#2563eb" }}
                                            onClick={() => handleScroll(link.id)}
                                            className="font-semibold transition text-left"
                                        >
                                            {link.label}
                                        </motion.button>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="space-y-4">
                            <h3 className="font-bold text-gray-900 text-lg">Connect</h3>
                            <div className="flex gap-4">
                                {[
                                    { Icon: Github, href: "https://github.com/bilal-ryaz", label: "GitHub" },
                                    { Icon: Linkedin, href: "https://www.linkedin.com/in/muhammad-bilal-565203223", label: "LinkedIn" },
                                    { Icon: Mail, href: "mailto:chbilal.se@gmail.com", label: "Email" }
                                ].map(({ Icon, href, label }, i) => (
                                    <motion.a
                                        key={i}
                                        whileHover={{ scale: 1.2, rotate: 10, y: -3 }}
                                        whileTap={{ scale: 0.9 }}
                                        href={href}
                                        title={label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 hover:from-blue-600 hover:to-purple-600 text-blue-600 hover:text-white transition-all shadow-md hover:shadow-lg"
                                    >
                                        <Icon className="w-5 h-5" />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="border-t border-gray-300 pt-8"
                    >
                        <p className="text-center text-gray-600 text-sm font-medium">© {new Date().getFullYear()} Muhammad Bilal. All rights reserved. Built with React, Framer Motion & Tailwind CSS</p>
                    </motion.div>
                </motion.div>
            </footer>
        </div>
    );
}
