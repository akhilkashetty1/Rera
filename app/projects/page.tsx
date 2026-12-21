"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PROJECTS } from "@/lib/projects-data";
import { ArrowRight, MapPin, LayoutGrid, List, Search } from "lucide-react";
import { motion } from "framer-motion";
import PDFViewerModal from "@/components/PDFViewerModal";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

function ProjectsContent() {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
    const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const searchParams = useSearchParams();

    useEffect(() => {
        const q = searchParams.get('q');
        setSearchQuery(q || "");
    }, [searchParams]);

    const filteredProjects = PROJECTS.filter(p => {
        const query = searchQuery.toLowerCase();
        return p.title.toLowerCase().includes(query) || 
               p.promoter.toLowerCase().includes(query) ||
               p.type.toLowerCase().includes(query) ||
               p.location.toLowerCase().includes(query);
    });

    const openModal = (pdfUrl: string, title: string) => {
        setSelectedPdf(pdfUrl);
        setSelectedTitle(title);
        setIsModalOpen(true);
    };

    return (
        <main className="min-h-screen bg-emerald-950 text-white overflow-x-hidden">
            {/* Background Texture */}
            <div className="fixed inset-0 opacity-5 pointer-events-none z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-400 via-transparent to-transparent opacity-20" />
            </div>

            <div className="container mx-auto px-6 relative z-10 pt-40 pb-24 min-h-[80vh]">
                {/* Header & Controls */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
                    <div className="max-w-2xl">
                        <motion.h4
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-gold-400 font-bold tracking-[0.3em] uppercase text-[10px] mb-4"
                        >
                            Our Portfolio
                        </motion.h4>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-serif font-bold leading-tight"
                        >
                            Approved <span className="text-gold-400">Projects</span>
                        </motion.h1>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full md:w-auto">
                        {/* Search Bar */}
                        <div className="relative w-full sm:w-72">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-400/50 focus:bg-white/10 transition-all"
                            />
                        </div>

                        {/* View Toggles (Hidden on Mobile as List isn't as distinct) */}
                        <div className="hidden md:flex bg-white/5 rounded-lg p-1 border border-white/10">
                            <button
                                onClick={() => setViewMode("grid")}
                                className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-white/10 text-gold-400" : "text-gray-400 hover:text-white"}`}
                            >
                                <LayoutGrid size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode("list")}
                                className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-white/10 text-gold-400" : "text-gray-400 hover:text-white"}`}
                            >
                                <List size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Projects Display */}
                <div className={`grid gap-8 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 lg:grid-cols-2"}`}>
                    {filteredProjects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`group relative overflow-hidden rounded-[40px] border border-white/10 bg-emerald-900/20 ${viewMode === "grid" ? "h-[500px]" : "h-[450px] sm:h-[350px]"}`}
                        >
                            {/* Image */}
                            <img
                                src={project.image}
                                alt={project.title}
                                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 grayscale-[30%] group-hover:grayscale-0 group-hover:opacity-100"
                            />

                            {/* Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-emerald-950/95"></div>
                            <div className="absolute inset-0 border-[10px] border-emerald-950/20 pointer-events-none rounded-[40px] group-hover:border-gold-400/10 transition-colors duration-500"></div>

                            {/* Approval Badge */}
                            <div className="absolute top-6 right-6 z-20">
                                <div className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gold-400 rounded-full shadow-2xl transform group-hover:rotate-[15deg] transition-transform duration-500">
                                    <span className="text-[8px] sm:text-[10px] text-emerald-950 font-bold uppercase tracking-tighter opacity-60">Approved</span>
                                    <span className="text-base sm:text-lg text-emerald-950 font-serif font-bold leading-none">{project.approvalDays.split(' ')[0]}</span>
                                    <span className="text-[8px] sm:text-[10px] text-emerald-950 font-bold uppercase tracking-tighter opacity-60">Days</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                                <motion.div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-6 h-px bg-gold-400" />
                                        <span className="text-gold-400 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest line-clamp-1">
                                            {project.promoter}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
                                        {project.title}
                                    </h3>

                                    <div className="flex items-center text-gray-400 text-[10px] sm:text-xs mb-4 font-light uppercase tracking-widest">
                                        <MapPin className="w-3 h-3 mr-2 text-gold-400" />
                                        {project.location}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-6 pt-4 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden sm:grid">
                                        <div>
                                            <p className="text-[8px] text-gold-400/60 uppercase font-bold mb-1">Applied</p>
                                            <p className="text-xs text-white/80 font-serif">{project.applied}</p>
                                        </div>
                                        <div>
                                            <p className="text-[8px] text-gold-400/60 uppercase font-bold mb-1">Approved</p>
                                            <p className="text-xs text-white/80 font-serif">{project.approved}</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => openModal(project.certificateUrl, project.title)}
                                        className="w-full flex items-center justify-center py-3 sm:py-4 rounded-xl border border-gold-400/40 text-gold-400 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] gap-3 bg-white/5 hover:bg-gold-400 hover:text-emerald-950 transition-all duration-300 opacity-0 group-hover:opacity-100"
                                    >
                                        View RERA Certificate <ArrowRight className="w-3 h-3" />
                                    </button>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-24 text-gray-400 font-sans tracking-widest uppercase">
                        No projects found matching your search.
                    </div>
                )}
            </div>

            <PDFViewerModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                pdfUrl={selectedPdf}
                title={selectedTitle}
            />

            <Footer />
            <FloatingContact />
        </main>
    );
}

export default function ProjectsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-emerald-950"></div>}>
            <ProjectsContent />
        </Suspense>
    );
}
