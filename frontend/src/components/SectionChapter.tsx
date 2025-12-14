import React, { type ReactNode } from 'react';

interface SectionChapterProps {
    number: string;
    title: string;
    watermark?: string;
    children: ReactNode;
}

const SectionChapter: React.FC<SectionChapterProps> = ({
    number,
    title,
    watermark,
    children
}) => {
    return (
        <section className="relative w-full min-h-screen flex flex-col p-8 md:p-16 border-t border-gray-200">
            {/* Background Watermark */}
            {watermark && (
                <div
                    className="watermark opacity-[0.04]"
                    style={{ backgroundImage: `url(${watermark})` }}
                />
            )}

            {/* Chapter Header */}
            <div className="flex items-baseline justify-between mb-16 select-none opacity-80">
                <div className="flex flex-col">
                    <span className="font-mono text-sm tracking-widest text-gray-500 mb-1">CHAPTER</span>
                    <span className="font-heading text-6xl font-bold">{number}</span>
                </div>
                <h2 className="font-heading text-3xl uppercase tracking-tighter border-b-2 border-manga-red pb-1">
                    {title}
                </h2>
            </div>

            {/* Content Content - Panel Flow */}
            <div className="flex-1 w-full max-w-4xl mx-auto">
                {children}
            </div>

            {/* Page Number Footer Style */}
            <div className="absolute bottom-4 left-0 right-0 text-center text-xs font-mono text-gray-400">
                - {number} -
            </div>
        </section>
    );
};

export default SectionChapter;
