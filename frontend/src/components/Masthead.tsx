import React from 'react';

const Masthead: React.FC = () => {
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <header className="text-center mb-12 relative z-20">
            <div className="border-b-4 border-black border-double mb-2" />

            <div className="flex justify-between items-end mb-1 px-2 font-mono text-xs sm:text-sm text-ink-light uppercase">
                <span>Vol. CV, No. 1</span>
                <span>New York, NY</span>
                <span>${currentDate}</span>
            </div>

            <div className="border-b border-black mb-6" />

            <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none mb-6">
                OM BHAMARE
            </h1>

            <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px bg-black w-full max-w-[100px]" />
                <h2 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-widest italic text-ink-light">
                    Software Engineer I
                </h2>
                <div className="h-px bg-black w-full max-w-[100px]" />
            </div>

            <div className="border-b border-black mb-1" />
            <div className="flex justify-between items-center py-2 px-4 font-mono text-xs sm:text-sm text-ink-light border-b-4 border-black border-double">
                <span>Full Stack Development</span>
                <span className="font-bold text-ink">LATEST EDITION</span>
                <span>System Architecture</span>
            </div>
        </header>
    );
};

export default Masthead;
