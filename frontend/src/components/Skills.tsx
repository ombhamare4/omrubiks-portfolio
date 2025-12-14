import React, { useState } from 'react';
import SectionChapter from './SectionChapter';
import pine from '../assets/pine.png'; // Reuse pine for consistency or logic

const CORE_SKILLS = {
    Frontend: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    Backend: ["Node.js", "Python", "PostgreSQL", "Redis"],
    Tools: ["Docker", "Git", "Figma", "Linux"]
};

const EXTRA_SKILLS = {
    Frontend: ["Three.js", "Framer Motion", "Vue.js", "WebSockets"],
    Backend: ["Go", "GraphQL", "AWS Lambda", "MongoDB"],
    Tools: ["Vim", "CI/CD", "Jest", "Terraform"]
};

const Skills: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <SectionChapter number="03" title="The Tools" watermark={pine}>
            <div className="flex flex-col gap-12">
                {/* Core Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {Object.entries(CORE_SKILLS).map(([category, skills]) => (
                        <div key={category} className="border-t-2 border-manga-black pt-4">
                            <h3 className="font-heading text-xl font-bold mb-4 uppercase">{category}</h3>
                            <ul className="space-y-2 font-mono text-sm">
                                {skills.map(skill => (
                                    <li key={skill} className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-manga-red rounded-full"></div>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Expansion Trigger */}
                <div className="flex justify-center my-4">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="group relative px-8 py-3 bg-manga-black text-white font-heading uppercase tracking-widest hover:bg-manga-red transition-colors"
                    >
                        {isExpanded ? 'Fold Page' : 'View More'}
                        {/* Decorative corners for button */}
                        <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-manga-black group-hover:border-manga-red transition-colors"></span>
                        <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-manga-black group-hover:border-manga-red transition-colors"></span>
                    </button>
                </div>

                {/* Expanded Content - Foldout Effect */}
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 overflow-hidden transition-all duration-700 ease-in-out border-b border-manga-black ${isExpanded ? 'max-h-[500px] opacity-100 pb-12' : 'max-h-0 opacity-0 pb-0'}`}>
                    {Object.entries(EXTRA_SKILLS).map(([category, skills]) => (
                        <div key={category} className="pt-4 opacity-70">
                            <ul className="space-y-2 font-mono text-sm">
                                {skills.map(skill => (
                                    <li key={skill} className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 border border-manga-black rounded-full"></div>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

            </div>
        </SectionChapter>
    );
};

export default Skills;
