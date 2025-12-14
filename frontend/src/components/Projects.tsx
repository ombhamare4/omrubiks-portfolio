import React from 'react';
import SectionChapter from './SectionChapter';
import mountFuji from '../assets/mount-fuji.png'; // Reuse fuji for chapter transitions

const PROJECTS = [
    {
        name: "Project: E-Commerce Velocity",
        stack: "React, Node.js, Redis",
        problem: "Legacy platform suffered from 3s+ load times causing 40% bounce rate.",
        built: "Re-platformed to a headless architecture. Implemented aggressive edge caching.",
        impact: "Reduced Load Time to 0.8s. Increased conversion by 15%.",
        isPublic: true
    },
    {
        name: "Project: Sentinel Dashboard",
        stack: "Vue.js, WebSockets, Python",
        problem: "Ops team lacked real-time visibility into server metrics.",
        built: "Built a persistent WebSocket connection dashboard with D3.js visualizations.",
        impact: "Cut incident response time by 50%. Used daily by 20+ engineers.",
        isPublic: false
    }
];

const Projects: React.FC = () => {
    return (
        <SectionChapter number="04" title="Case Files" watermark={mountFuji}>
            <div className="flex flex-col gap-16">
                {PROJECTS.map((project, index) => (
                    <div key={index} className="border-2 border-manga-black p-0 relative">
                        {/* File Tab */}
                        <div className="absolute -top-8 left-0 bg-manga-black text-white px-4 py-1 font-mono text-xs uppercase tracking-widest">
                            CASE #{100 + index}
                        </div>

                        <div className="p-6 md:p-8 flex flex-col gap-6">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-4">
                                <h3 className="font-heading text-3xl font-bold uppercase">{project.name}</h3>
                                <span className="font-mono text-xs bg-gray-100 px-2 py-1 mt-2 md:mt-0">{project.stack}</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="font-bold text-sm uppercase text-gray-400 mb-2">Problem Statement</h4>
                                    <p className="font-serif leading-relaxed text-lg">{project.problem}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm uppercase text-gray-400 mb-2">Execution</h4>
                                    <p className="font-sans text-gray-700">{project.built}</p>
                                </div>
                            </div>

                            <div className="bg-gray-50 border-l-4 border-manga-red p-4 mt-2">
                                <h4 className="font-bold text-xs uppercase text-manga-red mb-1">Impact Analysis</h4>
                                <p className="font-medium text-manga-black">{project.impact}</p>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="text-center">
                    <a href="https://github.com/ombhamare" target="_blank" rel="noopener noreferrer" className="inline-block border-b-2 border-manga-black hover:bg-manga-black hover:text-white transition-colors pb-1">
                        View Full Archive on GitHub
                    </a>
                </div>
            </div>
        </SectionChapter>
    );
};

export default Projects;
