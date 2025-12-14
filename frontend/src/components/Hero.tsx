import React from 'react';
import mountFuji from '../assets/mount-fuji.png';

const Hero: React.FC = () => {
    return (
        <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center p-8 overflow-hidden">
            {/* Background Watermark */}
            <div
                className="watermark opacity-[0.08]"
                style={{ backgroundImage: `url(${mountFuji})` }}
            />

            {/* Content */}
            <div className="z-10 flex flex-col items-center gap-6 animate-fade-in">
                {/* Title Block */}
                <div className="border-4 border-manga-black p-8 md:p-12 bg-manga-white/80 backdrop-blur-sm">
                    <h1 className="text-6xl md:text-8xl font-heading font-bold tracking-tighter mb-2">
                        OM BHAMARE
                    </h1>
                    <div className="w-full h-1 bg-manga-red mb-4"></div>
                    <h2 className="text-xl md:text-2xl font-mono uppercase tracking-widest">
                        Software Engineer I
                    </h2>
                </div>

                {/* Subtitle */}
                <p className="font-serif italic text-lg md:text-xl max-w-md text-gray-600 mt-8">
                    "A story of code, discipline, and growth."
                </p>

                {/* Start Button / Ink Stamp */}
                <div className="mt-16">
                    <div className="w-16 h-16 rounded-full border-2 border-manga-red flex items-center justify-center text-manga-red font-bold font-heading uppercase text-xs hover:bg-manga-red hover:text-white transition-all cursor-pointer rotate-12">
                        Start
                    </div>
                </div>
            </div>

            {/* Decorative Corners */}
            <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-manga-black"></div>
            <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-manga-black"></div>
            <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-manga-black"></div>
            <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-manga-black"></div>
        </section>
    );
};

export default Hero;
