import React from 'react';
import SectionChapter from './SectionChapter';
import pine from '../assets/pine.png';

const EXPERIENCES = [
    {
        company: "Tech Corp Inc.",
        role: "Software Engineer I",
        duration: "2023 - Present",
        points: [
            "Optimized backend latency by 30% using Redis caching strategies.",
            "Led the migration of legacy frontend modules to React/Tailwind.",
            "Collaborated with cross-functional teams to deliver 5+ key features."
        ]
    },
    {
        company: "Startup Solutions",
        role: "Junior Developer Intern",
        duration: "2022 - 2023",
        points: [
            "Built responsive landing pages for high-traffic marketing campaigns.",
            "Assisted in database schema design for a new microservice.",
            "Maintained 95% unit test coverage across all assigned modules."
        ]
    }
];

const Experience: React.FC = () => {
    return (
        <SectionChapter number="02" title="The Path" watermark={pine}>
            <div className="flex flex-col gap-12 relative pl-4 md:pl-0">

                {/* Vertical Line for Timeline */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-manga-black/20 -translate-x-1/2 z-0"></div>

                {EXPERIENCES.map((exp, index) => (
                    <div key={index} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full ${index % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse md:text-left'}`}>

                        {/* Timeline Dot */}
                        <div className="hidden md:block absolute left-1/2 top-1/2 w-4 h-4 bg-manga-white border-2 border-manga-red rounded-full -translate-x-1/2 -translate-y-1/2 z-10"></div>

                        {/* Content Panel - Left/Right alternating on desktop */}
                        <div className={`w-full md:w-[45%] ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                            <div className="border border-manga-black p-6 bg-manga-white shadow-lg card-hover transition-transform hover:-translate-y-1 duration-300">
                                <div className="flex flex-col mb-4 border-b border-gray-200 pb-2">
                                    <h3 className="font-heading text-2xl font-bold">{exp.role}</h3>
                                    <div className="flex justify-between items-center mt-1">
                                        <span className="font-mono text-sm font-bold text-manga-red">{exp.company}</span>
                                        <span className="font-mono text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{exp.duration}</span>
                                    </div>
                                </div>
                                <ul className="space-y-2">
                                    {exp.points.map((point, i) => (
                                        <li key={i} className="text-sm font-sans text-gray-700 leading-snug flex items-start gap-2">
                                            <span className="text-xs mt-1 text-manga-red">▸</span> {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Empty space for the other side of timeline */}
                        <div className="hidden md:block w-[45%]"></div>
                    </div>
                ))}

                {/* Continuation Indicator */}
                <div className="flex justify-center mt-8">
                    <span className="font-mono text-xs text-gray-400 tracking-widest uppercase">To Be Continued...</span>
                </div>
            </div>
        </SectionChapter>
    );
};

export default Experience;
