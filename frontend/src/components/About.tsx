import React from 'react';
import SectionChapter from './SectionChapter';
import sakura from '../assets/sakura.png';

const About: React.FC = () => {
    return (
        <SectionChapter number="01" title="The Author" watermark={sakura}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                {/* Left Column: Intro Text */}
                <div className="md:col-span-7 flex flex-col gap-6 text-lg leading-relaxed">
                    <p>
                        <span className="font-bold text-xl">I am Om Bhamare</span>, a Software Engineer focused on clarity, structure, and precision. Just as a well-drawn manga panel directs the eye without confusion, I believe code should be clean, readable, and intentful.
                    </p>
                    <p>
                        My journey began not with a flash of inspiration, but with a curiosity for how things work. Over time, that curiosity hardened into discipline. I build systems that last, interfaces that respect the user, and codebases that respect the developer.
                    </p>
                </div>

                {/* Right Column: Focus Areas (Margin Note Style) */}
                <div className="md:col-span-4 md:col-start-9 md:border-l md:border-gray-300 md:pl-6 pl-0 relative">
                    {/* "Note" styling */}
                    <div className="absolute top-0 -left-1 hidden md:block text-manga-red text-xl">•</div>

                    <h3 className="font-mono font-bold uppercase text-sm mb-4 text-gray-500 tracking-wider">Current Focus</h3>
                    <ul className="space-y-4">
                        <li className="flex flex-col">
                            <span className="font-heading font-bold text-xl">Full Stack Dev</span>
                            <span className="text-sm text-gray-500 font-serif italic">Mastering the complete lifecycle.</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="font-heading font-bold text-xl">System Design</span>
                            <span className="text-sm text-gray-500 font-serif italic">Scalability from day one.</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="font-heading font-bold text-xl">UX / UI</span>
                            <span className="text-sm text-gray-500 font-serif italic">Bridging logic and emotion.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </SectionChapter>
    );
};

export default About;
